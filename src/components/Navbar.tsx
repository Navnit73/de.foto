"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronDown, Menu, X } from "lucide-react";
import BrandLogo from "@/components/BrandLogo";
import { SITE_NAME } from "@/lib/site";
import { PRICING } from "@/lib/pricing";

export interface NavbarProps {
  ctaHref?: string;
  ctaText?: string;
  priceText?: string;
  swissSpelling?: boolean;
}

const DOC_LINKS = [
  { href: "/fuehrerschein-foto", label: "Führerschein-Foto (DE)" },
  { href: "/internationaler-fuehrerschein-foto", label: "Internationaler Führerschein" },
  { href: "/gesundheitskarte-foto", label: "Gesundheitskarte (TK, AOK …)" },
  { href: "/baby-passfoto", label: "Baby- & Kinderfoto" },
  { href: "/schwerbehindertenausweis-foto", label: "Schwerbehindertenausweis" },
  { href: "/bewerbungsfoto-online", label: "Bewerbungsfoto (45×60 mm)" },
];

const VISA_LINKS = [
  { href: "/visum-foto/usa", label: "USA Visum & DV-Lottery" },
  { href: "/visum-foto/grossbritannien", label: "UK ETA & Großbritannien" },
  { href: "/visum-foto/indien", label: "Indien e-Visum" },
  { href: "/visum-foto/china", label: "China Visum (COVA)" },
  { href: "/visum-foto/russland", label: "Russland e-Visum" },
  { href: "/visum-foto/saudi-arabien", label: "Saudi-Arabien (200×200 px)" },
  { href: "/visum-foto/neuseeland", label: "Neuseeland NZeTA" },
  { href: "/visum-foto", label: "Alle 12 Visum-Länder →" },
];

const DACH_LINKS = [
  { href: "/oesterreich/passfoto", label: "Österreich: Reisepass & ID" },
  { href: "/schweiz/fuehrerausweis-foto", label: "Schweiz: Führerausweis" },
  { href: "/schweiz/swisspass-foto", label: "Schweiz: SBB SwissPass" },
  { href: "/digitales-passfoto", label: "Digitales Passfoto (DE/AT/CH)" },
  { href: "/biometrisches-passbild", label: "Biometrisches Passbild 35×45" },
];

export default function Navbar({
  ctaHref = "#foto-studio",
  ctaText = "Foto prüfen",
  priceText,
  swissSpelling = false,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [livePrice, setLivePrice] = useState<string>(
    priceText || (swissSpelling ? "CHF 8.99" : PRICING.amountFormatted)
  );

  useEffect(() => {
    if (priceText) return;
    let active = true;
    fetch("/api/geo")
      .then((r) => (r.ok ? r.json() : null))
      .then((d: { amountFormatted?: string } | null) => {
        if (active && d?.amountFormatted) setLivePrice(d.amountFormatted);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [priceText]);

  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-canvas/95 backdrop-blur-md">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Marke im Stil des Templates */}
        <Link href="/" className="flex items-center gap-2.5 font-extrabold tracking-tight text-ink">
          <BrandLogo className="size-9 shrink-0" />
          <span className="flex flex-col leading-none">
            <span className="text-base font-extrabold tracking-wide uppercase">{SITE_NAME}</span>
            <span className="mt-0.5 font-mono text-[10px] font-medium tracking-wider text-slate uppercase">
              DE · AT · CH
            </span>
          </span>
        </Link>

        {/* Zentrierte Desktop-Navigation */}
        <nav aria-label="Hauptnavigation" className="hidden items-center gap-1 lg:flex">
          <div className="group relative">
            <button
              type="button"
              className="inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-sm font-medium text-ink transition-colors hover:bg-surface"
            >
              Dokumente <ChevronDown className="size-3.5 text-slate" aria-hidden="true" />
            </button>
            <div className="invisible absolute top-full left-0 w-64 pt-2 opacity-0 transition-all duration-150 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
              <ul className="rounded-2xl border border-line bg-surface p-2 shadow-xl">
                {DOC_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="block rounded-xl px-3 py-2 text-sm font-medium text-ink transition-colors hover:bg-lavender/60"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="group relative">
            <button
              type="button"
              className="inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-sm font-medium text-ink transition-colors hover:bg-surface"
            >
              Visum-Fotos <ChevronDown className="size-3.5 text-slate" aria-hidden="true" />
            </button>
            <div className="invisible absolute top-full left-0 w-64 pt-2 opacity-0 transition-all duration-150 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
              <ul className="rounded-2xl border border-line bg-surface p-2 shadow-xl">
                {VISA_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="block rounded-xl px-3 py-2 text-sm font-medium text-ink transition-colors hover:bg-lavender/60"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="group relative">
            <button
              type="button"
              className="inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-sm font-medium text-ink transition-colors hover:bg-surface"
            >
              Österreich &amp; Schweiz <ChevronDown className="size-3.5 text-slate" aria-hidden="true" />
            </button>
            <div className="invisible absolute top-full left-0 w-64 pt-2 opacity-0 transition-all duration-150 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
              <ul className="rounded-2xl border border-line bg-surface p-2 shadow-xl">
                {DACH_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="block rounded-xl px-3 py-2 text-sm font-medium text-ink transition-colors hover:bg-lavender/60"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <Link
            href="/ratgeber/passfoto-qr-code"
            className="rounded-full px-3.5 py-2 text-sm font-medium text-ink transition-colors hover:bg-surface"
          >
            QR-Code
          </Link>
          <Link
            href="/ratgeber/passbild-groesse"
            className="rounded-full px-3.5 py-2 text-sm font-medium text-ink transition-colors hover:bg-surface"
          >
            {swissSpelling ? "Masse" : "Maße"}
          </Link>
        </nav>

        {/* Rechte CTA-Leiste (Deep Amber Pill) */}
        <div className="hidden items-center gap-2.5 lg:flex">
          <span className="rounded-full border border-line bg-surface px-3 py-1.5 font-mono text-xs font-semibold text-slate">
            Vorschau 0 € · {livePrice}
          </span>
          <a
            href={ctaHref}
            className="inline-flex items-center justify-center rounded-full bg-cta px-5 py-2.5 text-sm font-bold text-cta-ink shadow-xs transition-colors hover:bg-cta-hover"
          >
            {ctaText}
          </a>
        </div>

        {/* Mobile Menü-Button */}
        <div className="flex items-center gap-2 lg:hidden">
          <a
            href={ctaHref}
            className="inline-flex items-center justify-center rounded-full bg-cta px-3.5 py-2 text-xs font-bold text-cta-ink"
          >
            Foto prüfen
          </a>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Menü schließen" : "Menü öffnen"}
            className="inline-flex size-10 items-center justify-center rounded-full border border-line bg-surface text-ink"
          >
            {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="max-h-[82vh] overflow-y-auto border-t border-line bg-surface px-4 pt-4 pb-6 shadow-lg lg:hidden">
          <div className="space-y-4">
            <div>
              <p className="font-mono text-[11px] font-bold tracking-wider text-slate uppercase">
                Ausweise &amp; Dokumente
              </p>
              <ul className="mt-2 grid grid-cols-1 gap-1 sm:grid-cols-2">
                {[...DOC_LINKS, ...DACH_LINKS.slice(0, 3)].map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      onClick={() => setMobileOpen(false)}
                      className="block rounded-xl px-3 py-2.5 text-sm font-medium text-ink hover:bg-lavender/50"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-line pt-3">
              <p className="font-mono text-[11px] font-bold tracking-wider text-slate uppercase">
                Beliebte Visum-Fotos
              </p>
              <ul className="mt-2 grid grid-cols-2 gap-1">
                {VISA_LINKS.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      onClick={() => setMobileOpen(false)}
                      className="block rounded-xl px-3 py-2 text-sm text-ink hover:bg-lavender/50"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-line pt-3">
              <p className="font-mono text-[11px] font-bold tracking-wider text-slate uppercase">
                Ratgeber
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                <Link
                  href="/ratgeber/passfoto-qr-code"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-full border border-line bg-canvas px-3 py-1.5 text-xs font-semibold text-ink"
                >
                  QR-Code Gesetz
                </Link>
                <Link
                  href="/ratgeber/passbild-groesse"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-full border border-line bg-canvas px-3 py-1.5 text-xs font-semibold text-ink"
                >
                  {swissSpelling ? "Masse & Pixel" : "Maße & Pixel"}
                </Link>
                <Link
                  href="/ratgeber/passfoto-drucken"
                  onClick={() => setMobileOpen(false)}
                  className="rounded-full border border-line bg-canvas px-3 py-1.5 text-xs font-semibold text-ink"
                >
                  10×15 cm Druck
                </Link>
              </div>
            </div>

            <a
              href={ctaHref}
              onClick={() => setMobileOpen(false)}
              className="flex w-full items-center justify-center rounded-full bg-cta px-5 py-3.5 text-sm font-bold text-cta-ink"
            >
              {ctaText} ({livePrice} nach Gratis-Vorschau)
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
