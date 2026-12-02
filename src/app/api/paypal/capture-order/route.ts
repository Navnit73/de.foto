import { NextResponse, type NextRequest } from "next/server";
import crypto from "crypto";
import { z } from "zod";
import { isSupportedCurrency, resolveCurrencyFromHeaders } from "@/lib/currency";
import { MAIL_TO, sendMail } from "@/lib/mail";
import { deliverOrder } from "@/lib/order-delivery";
import { getStandardPricing } from "@/lib/pricing";
import { capturePayPalOrder, getPayPalOrder, isPayPalConfigured } from "@/lib/paypal-server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Bestelldaten werden VOR der Abbuchung geprüft – ungültige Daten dürfen nie Geld kosten. */
const Schema = z.object({
  orderID: z.string().trim().min(5).max(64).regex(/^[A-Za-z0-9-]+$/),
  resultId: z.string().trim().min(1).max(127),
  email: z.string().trim().toLowerCase().email().max(254),
  documentId: z.string().trim().min(1).max(80),
  documentLabel: z.string().trim().min(1).max(120),
  countryCode: z.string().trim().min(2).max(3),
  documentType: z.string().trim().min(1).max(40),
  dimensions: z.string().trim().max(30),
  imageUrl: z.string().url().max(1000),
  withdrawalWaiverAccepted: z.literal(true),
});

function isAllowedImageUrl(raw: string): boolean {
  try {
    const url = new URL(raw);
    if (url.protocol !== "https:") return false;
    const allowed = new Set(["res.cloudinary.com"]);
    const apiUrl =
      process.env.ID_PHOTO_MAKER_API_URL ||
      process.env.PIXPASSPORT_API_URL ||
      process.env.PIX_PASSPORT_API_URL;
    if (apiUrl) allowed.add(new URL(apiUrl).host);
    return (
      allowed.has(url.host) ||
      url.host.endsWith(".id-photo-maker.com") ||
      url.host.endsWith(".pixpassport.com")
    );
  } catch {
    return false;
  }
}

/** Abgebucht, aber nicht zuordenbar: Admin sofort informieren (Kunde muss erstattet/beliefert werden). */
async function alertAdmin(orderID: string, detail: unknown) {
  console.error("[paypal] capture mismatch", orderID, detail);
  if (!MAIL_TO()) return;
  await sendMail({
    to: MAIL_TO(),
    subject: `[ACHTUNG] Zahlung erfasst, aber nicht bestätigt — ${orderID}`,
    text: `PayPal-Order ${orderID} wurde erfasst, aber die Prüfung schlug fehl. Kunde hat ggf. bezahlt und nichts erhalten – bitte prüfen und ggf. erstatten.\n\n${JSON.stringify(detail, null, 2)}`,
    html: `<p>PayPal-Order <b>${orderID}</b> wurde erfasst, aber die Prüfung schlug fehl. Bitte prüfen und ggf. erstatten.</p><pre>${JSON.stringify(detail, null, 2).replace(/</g, "&lt;")}</pre>`,
  }).catch((err) => console.error("[paypal] admin alert failed:", err instanceof Error ? err.message : err));
}

export async function POST(req: NextRequest) {
  if (!isPayPalConfigured()) {
    return NextResponse.json({ ok: false, error: "Zahlung nicht konfiguriert." }, { status: 503 });
  }
  const parsed = Schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    console.error("[paypal] capture invalid body:", parsed.error.issues[0]?.path, parsed.error.issues[0]?.message);
    return NextResponse.json({ ok: false, code: "INVALID", error: "Ungültige Anfrage." }, { status: 422 });
  }
  const d = parsed.data;
  if (!isAllowedImageUrl(d.imageUrl)) {
    console.error("[paypal] image host not allowed:", d.orderID, new URL(d.imageUrl).host);
    return NextResponse.json({ ok: false, code: "INVALID", error: "Ungültiger Bild-Link." }, { status: 422 });
  }

  let cap;
  try {
    cap = await capturePayPalOrder(d.orderID);
    // Wiederholter Aufruf (Antwort ging verloren): bereits erfasste Bestellung lesen statt Fehler melden.
    if (!cap.ok && cap.code === "ORDER_ALREADY_CAPTURED") cap = await getPayPalOrder(d.orderID);
  } catch (err) {
    console.error("[paypal] capture-order:", err instanceof Error ? err.message : err);
    return NextResponse.json({ ok: false, error: "PayPal nicht erreichbar." }, { status: 502 });
  }
  if (!cap.ok) {
    return NextResponse.json({ ok: false, code: cap.code, error: "Zahlung nicht abgeschlossen." }, { status: 422 });
  }

  const expected =
    cap.currency && isSupportedCurrency(cap.currency) ? getStandardPricing(cap.currency).amountInSubunits : null;
  const good =
    cap.orderStatus === "COMPLETED" &&
    (cap.captureStatus === "COMPLETED" || cap.captureStatus === "PENDING") &&
    expected !== null &&
    Number(cap.amount) === expected / 100 &&
    cap.customId === d.resultId.slice(0, 127);
  if (!good) {
    await alertAdmin(d.orderID, { ...cap, payerEmail: undefined, expectedResultId: d.resultId });
    return NextResponse.json(
      { ok: false, code: "MISMATCH", error: "Zahlung konnte nicht bestätigt werden." },
      { status: 409 }
    );
  }

  const pending = cap.captureStatus === "PENDING";
  const ip =
    req.headers.get("cf-connecting-ip") || req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const delivery = await deliverOrder({
    orderId: d.orderID,
    status: pending ? "pending" : "paid",
    verification: pending ? "pending" : "verified",
    plan: "standard",
    amount: expected,
    currency: cap.currency!,
    expectedAmount: expected,
    priceMatches: true,
    customerEmail: d.email,
    payerEmail: cap.payerEmail || undefined,
    payerName: cap.payerName || undefined,
    payerId: cap.payerId || undefined,
    resultId: d.resultId,
    documentId: d.documentId,
    documentLabel: d.documentLabel,
    documentCountryCode: d.countryCode.toUpperCase(),
    documentType: d.documentType,
    dimensions: d.dimensions,
    imageUrl: d.imageUrl,
    visitorCountry: resolveCurrencyFromHeaders(req.headers).country,
    withdrawalWaiverAccepted: true,
    ipHash: crypto
      .createHash("sha256")
      .update(`${process.env.IP_HASH_SALT || "defoto"}:${ip}`)
      .digest("hex")
      .slice(0, 20),
    userAgent: req.headers.get("user-agent")?.slice(0, 300) || undefined,
  });

  return NextResponse.json({
    ok: true,
    pending: delivery.pending,
    emailed: delivery.emailed,
    orderID: d.orderID,
    payerID: cap.payerId || "",
    name: cap.payerName || "",
    email: cap.payerEmail || "",
  });
}
