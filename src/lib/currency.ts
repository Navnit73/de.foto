/**
 * DACH Währungs- & Geo-Pricing-Modul.
 *
 * Deutschland (DE), Österreich (AT) und Standard-Fallback: 7,99 € (EUR, 799 Cent)
 * Schweiz (CH) und Liechtenstein (LI):                     CHF 8.99 (CHF, 899 Rappen)
 *
 * Kein Expert-Edit-Tarif — ein transparenter Einmalpreis inkl. MwSt.
 * Isomorph (keine Node-APIs), damit Server & Client identisch formatieren.
 */

export interface CurrencyDefinition {
  code: "EUR" | "CHF";
  symbol: string;
  exponent: number;
  priceMinor: number;
}

export const CURRENCIES = {
  EUR: { code: "EUR", symbol: "€", exponent: 2, priceMinor: 799 },
  CHF: { code: "CHF", symbol: "CHF", exponent: 2, priceMinor: 899 },
} as const satisfies Record<string, CurrencyDefinition>;

export type CurrencyCode = keyof typeof CURRENCIES;

export function isSupportedCurrency(code: string | null | undefined): code is CurrencyCode {
  return !!code && Object.prototype.hasOwnProperty.call(CURRENCIES, code);
}

/** Standardwährung (Fallback: EUR 7,99 €). */
export const BASE_CURRENCY: CurrencyCode = (() => {
  const env = (process.env.NEXT_PUBLIC_PAYMENT_CURRENCY || "EUR").toUpperCase();
  return isSupportedCurrency(env) ? env : "EUR";
})();

const CHF_COUNTRIES = new Set(["CH", "LI"]);
const NON_COUNTRY_CODES = new Set(["XX", "T1", "A1", "A2", "O1", "EU", "AP", "ZZ"]);

interface HeaderSource {
  get(name: string): string | null;
}

export function normalizeCountryCode(value: string | null | undefined): string | null {
  if (!value) return null;
  const code = value.trim().toUpperCase();
  if (!/^[A-Z]{2}$/.test(code) || NON_COUNTRY_CODES.has(code)) return null;
  return code;
}

const CLOUDFLARE_IPV4_RANGES = [
  "173.245.48.0/20", "103.21.244.0/22", "103.22.200.0/22", "103.31.4.0/22",
  "141.101.64.0/18", "108.162.192.0/18", "190.93.240.0/20", "188.114.96.0/20",
  "197.234.240.0/22", "198.41.128.0/17", "162.158.0.0/15", "104.16.0.0/13",
  "104.24.0.0/14", "172.64.0.0/13", "131.0.72.0/22",
];
const CLOUDFLARE_IPV6_RANGES = [
  "2400:cb00::/32", "2606:4700::/32", "2803:f800::/32", "2405:b500::/32",
  "2405:8100::/32", "2a06:98c0::/29", "2c0f:f248::/32",
];

function parseIPv4(ip: string): number | null {
  const parts = ip.split(".");
  if (parts.length !== 4) return null;
  let value = 0;
  for (const part of parts) {
    if (!/^\d{1,3}$/.test(part)) return null;
    const n = Number(part);
    if (n > 255) return null;
    value = value * 256 + n;
  }
  return value;
}

function parseIPv6(ip: string): bigint | null {
  if (!/^[0-9a-f:]+$/i.test(ip)) return null;
  const halves = ip.split("::");
  if (halves.length > 2) return null;
  const head = halves[0] ? halves[0].split(":") : [];
  const tail = halves.length === 2 && halves[1] ? halves[1].split(":") : [];
  const missing = 8 - head.length - tail.length;
  if (halves.length === 1 ? missing !== 0 : missing < 1) return null;
  const groups = [...head, ...Array(Math.max(missing, 0)).fill("0"), ...tail];
  let value = BigInt(0);
  for (const g of groups) {
    if (!/^[0-9a-f]{1,4}$/i.test(g)) return null;
    value = (value << BigInt(16)) + BigInt(parseInt(g, 16));
  }
  return value;
}

function isInRanges(ip: string, v4Ranges: string[], v6Ranges: string[]): boolean {
  let addr = ip.trim().replace(/^\[|\]$/g, "");
  const mapped = /^::ffff:(\d+\.\d+\.\d+\.\d+)$/i.exec(addr);
  if (mapped) addr = mapped[1];

  const v4 = parseIPv4(addr);
  if (v4 !== null) {
    return v4Ranges.some((cidr) => {
      const [base, bits] = cidr.split("/");
      const baseValue = parseIPv4(base)!;
      const size = 2 ** (32 - Number(bits));
      return Math.floor(v4 / size) === Math.floor(baseValue / size);
    });
  }

  const v6 = parseIPv6(addr);
  if (v6 === null) return false;
  return v6Ranges.some((cidr) => {
    const [base, bits] = cidr.split("/");
    const shift = BigInt(128 - Number(bits));
    return v6 >> shift === parseIPv6(base)! >> shift;
  });
}

function isCloudflareIp(ip: string | null | undefined): boolean {
  return !!ip && isInRanges(ip, CLOUDFLARE_IPV4_RANGES, CLOUDFLARE_IPV6_RANGES);
}

function isGeoPricingEnabled(): boolean {
  return process.env.GEO_PRICING_ENABLED !== "false";
}

export function detectCountry(headers: HeaderSource): string | null {
  if (process.env.NODE_ENV !== "production") {
    const override = normalizeCountryCode(process.env.GEO_COUNTRY_OVERRIDE);
    if (override) return override;
  }

  if (process.env.VERCEL) {
    const connectingIp = headers.get("x-real-ip");
    if (isCloudflareIp(connectingIp)) {
      const cfCountry = headers.get("cf-ipcountry");
      if (cfCountry !== null) return normalizeCountryCode(cfCountry);
    }
    return normalizeCountryCode(headers.get("x-vercel-ip-country"));
  }

  const header = process.env.GEO_IP_HEADER?.trim().toLowerCase() || "cf-ipcountry";
  return normalizeCountryCode(headers.get(header));
}

export function getCurrencyForCountry(country: string | null): CurrencyCode {
  if (!isGeoPricingEnabled() || !country) return BASE_CURRENCY;
  if (CHF_COUNTRIES.has(country.toUpperCase())) return "CHF";
  return "EUR";
}

export function resolveCurrencyFromHeaders(headers: HeaderSource): {
  country: string | null;
  currency: CurrencyCode;
} {
  const country = detectCountry(headers);
  return { country, currency: getCurrencyForCountry(country) };
}

export function getPriceInMinorUnits(currency: CurrencyCode = BASE_CURRENCY): number {
  const def = CURRENCIES[currency];
  if (currency === BASE_CURRENCY) {
    const raw = process.env.NEXT_PUBLIC_PAYMENT_AMOUNT;
    const parsed = raw ? parseFloat(raw) : NaN;
    if (!Number.isNaN(parsed) && parsed > 0) {
      return Math.round(parsed * 10 ** def.exponent);
    }
  }
  return def.priceMinor;
}

/**
 * Formatiert Beträge DACH-gerecht:
 * - EUR: "7,99 €"
 * - CHF: "CHF 8.99"
 */
export function formatMoney(minorUnits: number, currency: string = BASE_CURRENCY): string {
  const code = (currency || BASE_CURRENCY).toUpperCase();
  const major = minorUnits / 100;

  if (code === "CHF") {
    const num = new Intl.NumberFormat("de-CH", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(major);
    return `CHF ${num}`;
  }

  const num = new Intl.NumberFormat("de-DE", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(major);
  return `${num} €`;
}

export function countryDisplayNameDE(code: string | null | undefined): string | null {
  if (!code) return null;
  const map: Record<string, string> = {
    DE: "Deutschland",
    AT: "Österreich",
    CH: "Schweiz",
    LI: "Liechtenstein",
  };
  if (map[code.toUpperCase()]) return map[code.toUpperCase()];
  try {
    return new Intl.DisplayNames(["de"], { type: "region" }).of(code) ?? null;
  } catch {
    return null;
  }
}
