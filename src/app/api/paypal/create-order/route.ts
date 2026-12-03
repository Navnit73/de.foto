import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { isSupportedCurrency } from "@/lib/currency";
import { getStandardPricing } from "@/lib/pricing";
import { createPayPalOrder, isPayPalConfigured } from "@/lib/paypal-server";
import { getSiteUrl } from "@/lib/site";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Beschreibung + Download-Link (max. 127 Zeichen) – steht im PayPal-Beleg des Kunden. */
function describeOrder(description: string, resultId: string): string {
  if (!/^[A-Za-z0-9_-]{8,127}$/.test(resultId)) return description.slice(0, 127);
  const link = ` | Download: ${getSiteUrl()}/d/${resultId}`;
  if (link.length > 100) return description.slice(0, 127);
  return description.slice(0, 127 - link.length) + link;
}

const Schema = z.object({
  currency: z.string().trim().toUpperCase().length(3),
  resultId: z.string().trim().min(1).max(127),
  description: z.string().trim().max(127).default("Biometrisches Foto"),
});

/** Legt die PayPal-Bestellung serverseitig an — der Betrag kommt NIE vom Client. */
export async function POST(req: NextRequest) {
  if (!isPayPalConfigured()) {
    return NextResponse.json({ ok: false, error: "Zahlung nicht konfiguriert." }, { status: 503 });
  }
  const parsed = Schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success || !isSupportedCurrency(parsed.data.currency)) {
    return NextResponse.json({ ok: false, error: "Ungültige Anfrage." }, { status: 422 });
  }
  const { currency, resultId, description } = parsed.data;
  const pricing = getStandardPricing(currency);
  try {
    const id = await createPayPalOrder({
      value: (pricing.amountInSubunits / 100).toFixed(2),
      currency,
      description: describeOrder(description, resultId),
      customId: resultId,
    });
    return NextResponse.json({ ok: true, id });
  } catch (err) {
    console.error("[paypal] create-order:", err instanceof Error ? err.message : err);
    return NextResponse.json({ ok: false, error: "PayPal nicht erreichbar." }, { status: 502 });
  }
}
