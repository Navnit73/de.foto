/**
 * Zentrale Marken- & Domain-Konfiguration.
 * Sobald die finale Domain feststeht, reicht eine Änderung in .env.local
 * (NEXT_PUBLIC_SITE_URL, NEXT_PUBLIC_SITE_NAME, NEXT_PUBLIC_CONTACT_EMAIL).
 */

export const SITE_NAME = process.env.NEXT_PUBLIC_SITE_NAME?.trim() || "fotonorm.de";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || "https://fotonorm.de"
).replace(/\/+$/, "");

export function getSiteUrl(): string {
  return SITE_URL;
}

export const SUPPORT_EMAIL =
  process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() ||
  process.env.SUPPORT_EMAIL?.trim() ||
  "support@fotonorm.de";

export const LAST_REVIEWED = {
  iso: "2026-11-29",
  label: "29. November 2026",
} as const;
