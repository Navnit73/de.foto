import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { isSupportedCurrency } from "@/lib/currency";
import { getStandardPricing } from "@/lib/pricing";
import { capturePayPalOrder, isPayPalConfigured } from "@/lib/paypal-server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const Schema = z.object({
  orderID: z.string().trim().min(5).max(64).regex(/^[A-Za-z0-9-]+$/),
  resultId: z.string().trim().min(1).max(127),
});

/** Erfasst die Zahlung serverseitig und prüft Betrag, Währung und Zuordnung. */
export async function POST(req: NextRequest) {
  if (!isPayPalConfigured()) {
    return NextResponse.json({ ok: false, error: "Zahlung nicht konfiguriert." }, { status: 503 });
  }
  const parsed = Schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ ok: false, error: "Ungültige Anfrage." }, { status: 422 });
  }
  const { orderID, resultId } = parsed.data;

  let cap;
  try {
    cap = await capturePayPalOrder(orderID);
  } catch (err) {
    console.error("[paypal] capture-order:", err instanceof Error ? err.message : err);
    return NextResponse.json({ ok: false, error: "PayPal nicht erreichbar." }, { status: 502 });
  }
  if (!cap.ok) {
    return NextResponse.json({ ok: false, code: cap.code, error: "Zahlung nicht abgeschlossen." }, { status: 422 });
  }

  const expected =
    cap.currency && isSupportedCurrency(cap.currency)
      ? (getStandardPricing(cap.currency).amountInSubunits / 100).toFixed(2)
      : null;
  const good =
    cap.orderStatus === "COMPLETED" &&
    (cap.captureStatus === "COMPLETED" || cap.captureStatus === "PENDING") &&
    expected !== null &&
    Number(cap.amount) === Number(expected) &&
    cap.customId === resultId.slice(0, 127);
  if (!good) {
    console.error("[paypal] capture mismatch", orderID, cap);
    return NextResponse.json(
      { ok: false, code: "MISMATCH", error: "Zahlung konnte nicht bestätigt werden." },
      { status: 409 }
    );
  }

  return NextResponse.json({
    ok: true,
    pending: cap.captureStatus === "PENDING",
    orderID,
    payerID: cap.payerId || "",
    name: cap.payerName || "",
    email: cap.payerEmail || "",
  });
}
