import { NextResponse, type NextRequest } from "next/server";
import { getPaidOrderByResultId, isDbConfigured } from "@/lib/orders";
import { SUPPORT_EMAIL } from "@/lib/site";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Kurzer Download-Link aus der PayPal-Bestellbeschreibung (fotonorm.de/d/<resultId>).
 * Leitet NUR nach bezahlter Bestellung auf das Foto weiter – vorher gibt es nichts.
 */
export async function GET(_req: NextRequest, { params }: { params: Promise<{ resultId: string }> }) {
  const { resultId } = await params;
  const notFound = () =>
    new NextResponse(
      `Download nicht verfügbar. Die Zahlung ist noch nicht bestätigt oder der Link ist ungültig.\nHilfe: ${SUPPORT_EMAIL}\n`,
      { status: 404, headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" } }
    );
  if (!/^[A-Za-z0-9_-]{8,127}$/.test(resultId) || !isDbConfigured()) return notFound();
  try {
    const order = await getPaidOrderByResultId(resultId);
    if (!order?.imageUrl) return notFound();
    return NextResponse.redirect(order.imageUrl, { status: 302, headers: { "Cache-Control": "no-store" } });
  } catch (err) {
    console.error("[download]", err instanceof Error ? err.message : err);
    return notFound();
  }
}
