/**
 * Flag emoji utilities for DachDocumentPreset entries.
 * Converts ISO 3166-1 alpha-2 codes → regional indicator emoji pairs.
 * Handles non-standard codes (3-letter, compound, special presets) via overrides.
 */

import type { DachDocumentPreset } from "@/config/dach-documents";

/** Non-standard apiCountryCodes → flag emoji */
const FLAG_OVERRIDES: Record<string, string> = {
  // 3-letter ISO codes
  "CHE": "🇨🇭",
  "PER": "🇵🇪",
  // Special compound codes
  "BR-3*4": "🇧🇷",
  // Pseudo-codes
  "EU": "🇪🇺",
  "DACH": "🇩🇪",
};

/** Preset id → flag emoji for DACH-specific documents that share apiCountryCodes */
const DACH_ID_FLAGS: Record<string, string> = {
  "fuehrerschein-de": "🇩🇪",
  "internationaler-fuehrerschein-de": "🌍",
  "gesundheitskarte-de": "🇩🇪",
  "oesterreich-pass": "🇦🇹",
  "schweiz-fuehrerausweis": "🇨🇭",
  "schweiz-swisspass": "🇨🇭",
  "visum-usa": "🇺🇸",
  "visum-uk-eta": "🇬🇧",
  "visum-indien-evisa": "🇮🇳",
  "visum-indien-botschaft": "🇮🇳",
  "visum-china": "🇨🇳",
  "visum-russland": "🇷🇺",
  "visum-saudi": "🇸🇦",
  "visum-neuseeland": "🇳🇿",
  "visum-kanada": "🇨🇦",
  "visum-australien": "🇦🇺",
  "visum-japan": "🇯🇵",
  "visum-tuerkei": "🇹🇷",
  "visum-schengen": "🇪🇺",
  "baby-passfoto": "👶",
  "schwerbehindertenausweis-de": "🇩🇪",
  "bewerbungsfoto-de": "💼",
  "biometrisch-35x45": "🌐",
};

/**
 * Converts a 2-letter ISO 3166-1 alpha-2 code to a flag emoji.
 * e.g. "DE" → "🇩🇪", "US" → "🇺🇸"
 */
function iso2ToFlag(code: string): string {
  if (code.length !== 2) return "🌐";
  return code
    .toUpperCase()
    .split("")
    .map((c) => String.fromCodePoint(c.charCodeAt(0) - 65 + 0x1f1e6))
    .join("");
}

/**
 * Returns the best flag emoji for a DachDocumentPreset.
 * Priority: id-based override → apiCountryCode override → iso2 conversion → 🌐
 */
export function getPresetFlag(d: DachDocumentPreset): string {
  if (DACH_ID_FLAGS[d.id]) return DACH_ID_FLAGS[d.id];
  if (FLAG_OVERRIDES[d.apiCountryCode]) return FLAG_OVERRIDES[d.apiCountryCode];
  if (d.apiCountryCode.length === 2) return iso2ToFlag(d.apiCountryCode);
  return "🌐";
}
