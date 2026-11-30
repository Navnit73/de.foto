import { NextResponse, type NextRequest } from "next/server";
import { detectCountry, getCurrencyForCountry } from "@/lib/currency";
import { getStandardPricing } from "@/lib/pricing";

export function GET(request: NextRequest) {
  const country = detectCountry(request.headers);
  const currency = getCurrencyForCountry(country);
  const pricing = getStandardPricing(currency);
  return NextResponse.json(
    { country, currency, amountFormatted: pricing.amountFormatted },
    { headers: { "Cache-Control": "private, no-store" } }
  );
}
