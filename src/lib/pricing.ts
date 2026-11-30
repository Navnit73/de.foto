/**
 * Zentrale Preiskonfiguration (ein einziger, transparenter Einmalpreis — kein Expert-Edit).
 * DE / AT / Standard: 7,99 € (EUR)
 * CH / LI:            CHF 8.99 (CHF)
 */

import {
  BASE_CURRENCY,
  CURRENCIES,
  formatMoney,
  getPriceInMinorUnits,
  type CurrencyCode,
} from "@/lib/currency";
import { SITE_NAME, SITE_URL, SUPPORT_EMAIL } from "@/lib/site";

const baseAmountInSubunits = getPriceInMinorUnits(BASE_CURRENCY);

export const PRICING = {
  amount: baseAmountInSubunits / 100,
  amountInSubunits: baseAmountInSubunits,
  amountFormatted: formatMoney(baseAmountInSubunits, BASE_CURRENCY),
  currency: BASE_CURRENCY,
  currencySymbol: CURRENCIES[BASE_CURRENCY].symbol,
  productType: "digital_passport_photo",
  productName: "Biometrisches Digital- & Druck-Paket",
  productDescription:
    "Wasserzeichenfreie Digitaldatei im exakten Behörden-/Visum-Format inkl. druckfertigem 10×15 cm Bogen (dm, Rossmann, BIPA, Migros) und DIN A4 Vorlage.",
  businessName: SITE_NAME,
  supportEmail: SUPPORT_EMAIL,
  siteUrl: SITE_URL,
} as const;

export interface SinglePlanPricing {
  title: string;
  amount: number;
  amountFormatted: string;
  amountInSubunits: number;
  currency: CurrencyCode;
  currencySymbol: string;
  description: string;
}

export function getStandardPricing(currency: CurrencyCode = BASE_CURRENCY): SinglePlanPricing {
  const def = CURRENCIES[currency];
  const subunits = getPriceInMinorUnits(currency);

  return {
    title: PRICING.productName,
    amount: subunits / 10 ** def.exponent,
    amountFormatted: formatMoney(subunits, currency),
    amountInSubunits: subunits,
    currency,
    currencySymbol: def.symbol,
    description: PRICING.productDescription,
  };
}
