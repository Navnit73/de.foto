import { NextResponse, type NextRequest } from "next/server";
import crypto from "crypto";
import { z } from "zod";
import { getStandardPricing } from "@/lib/pricing";
import { isSupportedCurrency, resolveCurrencyFromHeaders } from "@/lib/currency";
import { completePendingOrder, sendOrderMails } from "@/lib/order-delivery";
import {
  applyLatestPayPalStatus,
  insertOrderOnce,
  isDbConfigured,
  updateOrderMail,
  type OrderRecord,
} from "@/lib/orders";
import { verifyPayPalOrder } from "@/lib/paypal-verify";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const OrderSchema = z.object({
  orderID: z.string().trim().min(5).max(64).regex(/^[A-Za-z0-9-]+$/),
  email: z.string().trim().toLowerCase().email().max(254),
  amount: z.number().int().positive().max(1_000_000),
  currency: z.string().trim().toUpperCase().length(3),
  resultId: z.string().trim().min(1).max(200),
  documentId: z.string().trim().min(1).max(80),
  documentLabel: z.string().trim().min(1).max(120),
  countryCode: z.string().trim().min(2).max(3),
  documentType: z.string().trim().min(1).max(40),
  dimensions: z.string().trim().max(30),
  imageUrl: z.string().url().max(1000),
  withdrawalWaiverAccepted: z.boolean().default(true),
  payerEmail: z.string().trim().max(254).optional(),
  payerName: z.string().trim().max(120).optional(),
  payerID: z.string().trim().max(40).optional(),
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

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 30; // zahlende Kunden hinter gemeinsamer IP (CGNAT/Büro) nicht aussperren
const hits = new Map<string, number[]>();
function rateLimited(key: string): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > MAX_PER_WINDOW;
}

export async function POST(req: NextRequest) {
  const ip =
    req.headers.get("cf-connecting-ip") ||
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    "unknown";
  const ipHash = crypto
    .createHash("sha256")
    .update(`${process.env.IP_HASH_SALT || "defoto"}:${ip}`)
    .digest("hex")
    .slice(0, 20);

  if (rateLimited(ipHash)) {
    return NextResponse.json(
      { ok: false, error: "Zu viele Anfragen. Bitte versuchen Sie es später erneut." },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Ungültiges JSON." }, { status: 400 });
  }

  const parsed = OrderSchema.safeParse(body);
  if (!parsed.success) {
    console.error("[orders] invalid body:", parsed.error.issues[0]?.path, parsed.error.issues[0]?.message);
    return NextResponse.json(
      {
        ok: false,
        error: parsed.error.issues[0]?.message || "Ungültige Bestelldaten.",
        field: parsed.error.issues[0]?.path?.[0],
      },
      { status: 422 }
    );
  }

  const d = parsed.data;
  if (!isAllowedImageUrl(d.imageUrl)) {
    console.error("[orders] image host not allowed:", d.orderID, new URL(d.imageUrl).host);
    return NextResponse.json({ ok: false, error: "Ungültiger Bild-Link." }, { status: 422 });
  }

  const { country: visitorCountry } = resolveCurrencyFromHeaders(req.headers);
  const expected = isSupportedCurrency(d.currency)
    ? getStandardPricing(d.currency).amountInSubunits
    : -1;
  const priceMatches = expected === d.amount;
  if (expected < 0) {
    return NextResponse.json({ ok: false, error: "Nicht unterstützte Währung." }, { status: 422 });
  }

  // Serverseitig gegen den echten Preis prüfen — niemals gegen den vom Client gesendeten Betrag.
  const verification = await verifyPayPalOrder(d.orderID, {
    value: (expected / 100).toFixed(2),
    currency: d.currency,
    customId: d.resultId,
  });

  const base: Omit<OrderRecord, "createdAt" | "updatedAt" | "mail"> = {
    orderId: d.orderID,
    status: verification.status === "pending" ? "pending" : "paid",
    verification: verification.status,
    ...(verification.note ? { verificationNote: verification.note } : {}),
    plan: "standard",
    amount: d.amount,
    currency: d.currency,
    expectedAmount: expected,
    priceMatches,
    customerEmail: d.email,
    payerEmail: d.payerEmail || undefined,
    payerName: d.payerName || undefined,
    payerId: d.payerID || undefined,
    resultId: d.resultId,
    documentId: d.documentId,
    documentLabel: d.documentLabel,
    documentCountryCode: d.countryCode.toUpperCase(),
    documentType: d.documentType,
    dimensions: d.dimensions,
    imageUrl: d.imageUrl,
    visitorCountry,
    withdrawalWaiverAccepted: d.withdrawalWaiverAccepted,
    ipHash,
    userAgent: req.headers.get("user-agent")?.slice(0, 300) || undefined,
  };

  const now = new Date();
  const record: OrderRecord = {
    ...base,
    mail: { customer: "skipped", admin: "skipped" },
    createdAt: now,
    updatedAt: now,
  };

  const isPending = verification.status === "pending";
  const deliverable = verification.status !== "verification_failed" && !isPending;
  let firstTime = true;
  let dbSaved = false;
  if (isDbConfigured()) {
    try {
      const res = await insertOrderOnce(base);
      firstTime = res.inserted;
      dbSaved = true;
      if (!res.inserted && res.existing) {
        if (res.existing.status === "pending") {
          const done = await completePendingOrder(d.orderID).catch(() => null);
          return NextResponse.json({
            ok: true,
            duplicate: true,
            pending: done ? done.status === "pending" : true,
            emailed: done?.mail?.customer === "sent",
          });
        }
        const alreadySent = res.existing.mail?.customer === "sent";
        // Nur nach abgeschlossenem Fehlversuch erneut senden – "skipped" kann heißen, dass Anfrage 1 noch läuft.
        const previousFailed = res.existing.mail?.customer === "failed";
        // E-Mail-Zustellung nur erneut versuchen, wenn sie zuvor scheiterte und die Adresse identisch ist.
        const retryMail = previousFailed && deliverable && res.existing.customerEmail === d.email;
        if (!retryMail) {
          return NextResponse.json({ ok: true, duplicate: true, emailed: alreadySent });
        }
        firstTime = true;
      }
    } catch (err) {
      console.error("[orders] DB save failed:", err instanceof Error ? err.message : err);
    }
  } else {
    console.error("[orders] MONGODB_URI not set — order not saved:", d.orderID);
  }

  const mail: OrderRecord["mail"] =
    firstTime && deliverable
      ? await sendOrderMails(record)
      : { customer: "skipped", admin: "skipped" };

  if (dbSaved) {
    try {
      await updateOrderMail(d.orderID, mail);
    } catch (err) {
      console.error("[orders] mail update failed:", err instanceof Error ? err.message : err);
    }
  }

  if (isPending) {
    if (dbSaved) await applyLatestPayPalStatus(d.orderID).catch(() => null);
    return NextResponse.json({ ok: true, pending: true, emailed: false, saved: dbSaved });
  }

  if (!deliverable) {
    console.error("[orders] verification failed:", d.orderID, verification.note);
    return NextResponse.json(
      { ok: false, error: "Zahlung konnte nicht verifiziert werden.", saved: dbSaved },
      { status: 402 }
    );
  }

  if (dbSaved) await applyLatestPayPalStatus(d.orderID).catch(() => null);
  return NextResponse.json({ ok: true, emailed: mail.customer === "sent", saved: dbSaved });
}
