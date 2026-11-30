import { NextResponse, type NextRequest } from "next/server";
import { completePendingOrder } from "@/lib/order-delivery";
import { getOrderByOrderId, isDbConfigured } from "@/lib/orders";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Status einer Bestellung (für wartende SEPA-/E-Check-Zahlungen). Gibt nur Status-Flags zurück. */
export async function GET(req: NextRequest) {
  const orderId = req.nextUrl.searchParams.get("orderID") || "";
  if (!/^[A-Za-z0-9-]{5,64}$/.test(orderId) || !isDbConfigured()) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
  try {
    const order = (await completePendingOrder(orderId)) ?? (await getOrderByOrderId(orderId));
    if (!order) return NextResponse.json({ ok: false }, { status: 404 });
    return NextResponse.json({
      ok: true,
      status: order.status,
      paypalStatus: order.paypalStatus ?? null,
      emailed: order.mail?.customer === "sent",
    });
  } catch (err) {
    console.error("[orders] status:", err instanceof Error ? err.message : err);
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
