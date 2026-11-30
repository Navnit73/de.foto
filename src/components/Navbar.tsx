"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Menu, X } from "lucide-react";
import BrandLogo from "@/components/BrandLogo";
import { SITE_NAME } from "@/lib/site";

export interface NavLink {
  href: string;
  label: string;
}

export interface NavbarProps {
  links?: NavLink[];
  ctaHref?: string;
  ctaText?: string;
  priceText?: string;
  swissSpelling?: boolean;
}

export const DEFAULT_NAV_LINKS: NavLink[] = [
  { href: "/#anforderungen", label: "Anforderungen" },
  { href: "/#beispiele", label: "Beispiele" },
  { href: "/visum-foto", label: "Visum-Fotos" },
  { href: "/fuehrerschein-foto", label: "Führerschein" },
  { href: "/#faq", label: "FAQ" },
];

const SCROLL_DELTA_PX = 6;

/** Floating Header identisch zum Referenzprojekt: oben transparent, beim Scrollen gefrostet. */
export default function Navbar({
  links = DEFAULT_NAV_LINKS,
  ctaHref = "/#foto-studio",
  ctaText = "Foto hochladen",
  priceText,
  swissSpelling = false,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [scrollingDown, setScrollingDown] = useState(false);
  const [open, setOpen] = useState(false);
  const menuBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    let lastY = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 8);
      if (Math.abs(y - lastY) < SCROLL_DELTA_PX) return;
      setScrollingDown(y > lastY);
      lastY = y;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        menuBtnRef.current?.focus();
      }
    };
    const wide = window.matchMedia("(min-width: 1024px)");
    const onWide = () => wide.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  const solid = scrolled || open;
  const hidden = scrollingDown && scrolled && !open;
  const resolvedLinks = swissSpelling
    ? links.map((l) => (l.href === "/fuehrerschein-foto" ? { href: "/schweiz/fuehrerausweis-foto", label: "Führerausweis" } : l))
    : links;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 px-3 pt-[max(0.75rem,env(safe-area-inset-top))] transition-transform duration-300 sm:px-6 sm:pt-5 ${
        hidden ? "-translate-y-[120%]" : "translate-y-0"
      }`}
    >
      <div
        className={`mx-auto max-w-5xl rounded-2xl border transition-[background-color,border-color] duration-300 ${
          solid ? "border-gray-200/80 bg-white/85 backdrop-blur-xl backdrop-saturate-150" : "border-transparent"
        }`}
      >
        <div className="flex h-14 items-center justify-between gap-2 pr-2 pl-3 sm:h-16 sm:pr-3 sm:pl-5">
          <Link
            href="/"
            className="flex min-w-0 items-center gap-2.5 font-semibold tracking-tight text-black"
            onClick={() => setOpen(false)}
          >
            <BrandLogo className="size-8 shrink-0 rounded-lg" />
            <span className="truncate">{SITE_NAME}</span>
          </Link>

          <nav aria-label="Hauptnavigation" className="flex shrink-0 items-center gap-1.5 text-sm lg:gap-1">
            {resolvedLinks.map(({ href, label }) => (
              <Link
                key={href}
                href={href}
                className="hidden rounded-lg px-3 py-2.5 text-gray-600 transition-colors hover:bg-gray-100 hover:text-black lg:block"
              >
                {label}
              </Link>
            ))}
            <a
              href={ctaHref}
              className="ml-1 inline-flex min-h-11 max-w-[190px] items-center gap-1.5 rounded-xl bg-amber-400 px-3.5 py-2 font-semibold whitespace-nowrap text-black transition-colors hover:bg-amber-500 active:bg-amber-500 sm:max-w-none sm:px-4"
            >
              <span className="truncate">{ctaText}</span>
              {priceText && <span className="max-[379px]:hidden">· {priceText}</span>}
            </a>
            <button
              ref={menuBtnRef}
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? (swissSpelling ? "Menü schliessen" : "Menü schließen") : "Menü öffnen"}
              className="flex size-11 items-center justify-center rounded-lg text-black transition-colors hover:bg-gray-100 active:bg-gray-100 lg:hidden"
            >
              {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
            </button>
          </nav>
        </div>

        <div
          id="mobile-menu"
          className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out lg:hidden ${
            open ? "grid-rows-[1fr] opacity-100" : "pointer-events-none grid-rows-[0fr] opacity-0"
          }`}
          inert={!open}
        >
          <div className="overflow-hidden">
            <nav aria-label="Mobile Navigation" className="mx-3 border-t border-gray-100 pt-1">
              {resolvedLinks.map(({ href, label }) => (
                <Link
                  key={href}
                  href={href}
                  onClick={() => setOpen(false)}
                  className="flex min-h-11 items-center justify-between border-b border-gray-100 px-1 py-3.5 text-base font-medium text-black last:border-0 active:text-amber-700"
                >
                  {label}
                  <ArrowRight className="size-4 text-gray-500" aria-hidden="true" />
                </Link>
              ))}
            </nav>
            <div className="p-3 pt-2">
              <a
                href={ctaHref}
                onClick={() => setOpen(false)}
                className="flex min-h-11 items-center justify-center gap-2 rounded-xl bg-amber-400 px-6 py-3.5 font-semibold text-black active:bg-amber-500"
              >
                {ctaText}
                {priceText && <> · {priceText}</>}
              </a>
              <p className="mt-2 text-center text-xs text-gray-600">
                Kostenlose Vorschau · Zahlung erst beim Download
              </p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
