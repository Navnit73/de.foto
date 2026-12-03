import { NextResponse, type NextRequest } from "next/server";
import crypto from "crypto";
import { completePendingOrder } from "@/lib/order-delivery";
import { isDbConfigured, listPendingOrderIds } from "@/lib/orders";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const LOOKBACK_MS = 14 * 24 * 60 * 60 * 1000;

function authorized(req: NextRequest): boolean {
  const secret = process.env.CRON_SECRET?.trim();
  if (!secret) return false;
  const hash = (s: string) => crypto.createHash("sha256").update(s).digest();
  return crypto.timingSafeEqual(hash(req.headers.get("authorization") || ""), hash(`Bearer ${secret}`));
}

/**
 * Cron (VPS, alle 15 Min.): schließt wartende SEPA-/E-Check-Zahlungen ab und versendet die Mail –
 * auch wenn der Kunde die Seite geschlossen hat und kein PayPal-Webhook ankommt.
 */
export async function POST(req: NextRequest) {
  if (!authorized(req)) return NextResponse.json({ ok: false }, { status: 401 });
  if (!isDbConfigured()) return NextResponse.json({ ok: false, error: "no db" }, { status: 503 });

  const ids = await listPendingOrderIds(new Date(Date.now() - LOOKBACK_MS));
  let completed = 0;
  let failed = 0;
  for (const id of ids) {
    try {
      const order = await completePendingOrder(id);
      if (order?.status === "paid") completed++;
    } catch (err) {
      failed++;
      console.error("[sweep]", id, err instanceof Error ? err.message : err);
    }
  }
  if (ids.length) console.log(`[sweep] pending=${ids.length} completed=${completed} failed=${failed}`);
  return NextResponse.json({ ok: true, pending: ids.length, completed, failed });
}
