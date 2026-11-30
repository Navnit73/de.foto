import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowDown, Lock, Printer, ShieldCheck } from "lucide-react";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface LandingHeroProps {
  breadcrumbs: BreadcrumbItem[];
  badgeText: string;
  h1: ReactNode;
  intro: string;
  primaryCtaHref?: string;
  primaryCtaLabel: string;
  secondaryCtaHref: string;
  secondaryCtaLabel: string;
  priceText?: string;
  swissSpelling?: boolean;
  features?: [string, string, string];
  imageSrc?: string;
  imageAlt: string;
  captionLeft: string;
  captionRight?: string;
}

const CTA_PRIMARY =
  "group inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-amber-400 px-6 py-3.5 font-semibold text-black transition-colors hover:bg-amber-500 active:bg-amber-500 sm:py-3";
const CTA_SECONDARY =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 font-medium text-black ring-1 ring-gray-200 transition-colors ring-inset hover:bg-gray-50 active:bg-gray-50 sm:py-3";

/** Hero im exakten Startseiten-Layout (große gray-100 Karte + Dot-Pattern + 2-Spalten-Grid mit Biometrie-Vorschaukarte). */
export default function LandingHero({
  breadcrumbs,
  badgeText,
  h1,
  intro,
  primaryCtaHref = "#foto-studio",
  primaryCtaLabel,
  secondaryCtaHref,
  secondaryCtaLabel,
  priceText,
  swissSpelling = false,
  features,
  imageSrc = "/images/user-portrait-2.jpg",
  imageAlt,
  captionLeft,
  captionRight = "Normgeprüft",
}: LandingHeroProps) {
  const defaultFeatures: [string, string, string] = [
    "Geprüft nach ICAO Doc 9303",
    "DSGVO- & nDSG-konform",
    "Inkl. 10×15-cm- & DIN-A4-Bogen",
  ];
  const featureItems = features || defaultFeatures;
  const featureIcons = [ShieldCheck, Lock, Printer] as const;

  const displayPrice =
    priceText || (swissSpelling ? "CHF 8.99" : "7,99 € (CH: CHF 8.99)");

  return (
    <section className="relative isolate px-4 pt-24 pb-4 sm:px-6 sm:pt-32">
      <div className="absolute inset-x-2 top-2 bottom-0 -z-10 mx-auto max-w-7xl overflow-hidden rounded-3xl bg-gray-100 sm:inset-x-6 sm:top-4 sm:rounded-[32px] lg:inset-x-12">
        <div className="bg-dots absolute inset-0" aria-hidden="true" />
      </div>

      <div className="mx-auto max-w-6xl pb-10 lg:pb-14">
        <nav
          aria-label="Breadcrumb"
          className="mb-4 font-mono text-xs text-gray-600"
        >
          <ol className="flex flex-wrap items-center justify-center gap-1.5 lg:justify-start">
            {breadcrumbs.map((crumb, idx) => {
              const isLast = idx === breadcrumbs.length - 1;
              return (
                <li key={`${crumb.label}-${idx}`} className="inline-flex items-center gap-1.5">
                  {idx > 0 && <span aria-hidden="true">/</span>}
                  {crumb.href && !isLast ? (
                    <Link href={crumb.href} className="hover:text-black">
                      {crumb.label}
                    </Link>
                  ) : (
                    <span
                      aria-current={isLast ? "page" : undefined}
                      className={isLast ? "font-semibold text-black" : undefined}
                    >
                      {crumb.label}
                    </span>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>

        <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-12">
          <div className="min-w-0 text-center lg:text-left">
            <p className="inline-flex max-w-full items-center gap-2 rounded-full bg-white/80 py-1 pr-3.5 pl-1 text-xs font-medium text-gray-700 ring-1 ring-gray-200 backdrop-blur sm:text-sm">
              <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-black text-white">
                <ShieldCheck className="size-3.5" aria-hidden="true" />
              </span>
              <span className="truncate">{badgeText}</span>
            </p>

            <h1 className="mt-5 text-[clamp(2rem,7.2vw,3.05rem)] leading-[1.06] font-bold tracking-[-0.03em] text-balance text-black sm:mt-6 lg:text-[3.35rem]">
              {h1}
            </h1>

            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-pretty text-gray-600 sm:text-lg lg:mx-0">
              {intro}
            </p>

            <div className="mx-auto mt-7 flex w-full max-w-xs flex-col gap-3 sm:max-w-none sm:flex-row sm:justify-center lg:justify-start">
              <a href={primaryCtaHref} className={CTA_PRIMARY}>
                {primaryCtaLabel}
                <ArrowDown
                  className="size-4 transition-transform group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
              <a href={secondaryCtaHref} className={CTA_SECONDARY}>
                {secondaryCtaLabel}
              </a>
            </div>

            <p className="mt-4 text-sm text-gray-600">
              <span className="font-semibold text-black">
                Kostenlose Prüfung &amp; Vorschau
              </span>{" "}
              · danach einmalig {displayPrice}
            </p>

            <ul className="mx-auto mt-6 grid max-w-xs gap-2 text-left text-sm text-gray-600 sm:max-w-none sm:grid-cols-3 sm:gap-3 sm:text-center lg:text-left">
              {featureItems.map((text, idx) => {
                const Icon = featureIcons[idx] || ShieldCheck;
                return (
                  <li
                    key={text}
                    className="flex items-center gap-2 sm:justify-center lg:justify-start"
                  >
                    <Icon className="size-4 shrink-0 text-amber-700" aria-hidden="true" />
                    <span>{text}</span>
                  </li>
                );
              })}
            </ul>
          </div>

          <figure className="relative mx-auto w-full max-w-[300px] sm:max-w-[340px] lg:max-w-[380px]">
            <div className="rounded-3xl bg-white p-3 ring-1 ring-gray-200">
              <div className="relative overflow-hidden rounded-2xl bg-gray-100">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={imageSrc}
                  alt={imageAlt}
                  className="aspect-[7/9] h-auto w-full object-cover object-top"
                />
                <div className="pointer-events-none absolute inset-0">
                  <div className="absolute inset-x-0 top-[10%] border-t border-dashed border-amber-500/85" />
                  <div className="absolute inset-x-0 top-[44%] border-t border-dashed border-black/45" />
                  <div className="absolute inset-x-0 top-[81%] border-t border-dashed border-amber-500/85" />
                </div>
              </div>
              <figcaption className="mt-2.5 flex items-center justify-between gap-2 px-1 text-xs font-medium text-gray-600">
                <span className="truncate">{captionLeft}</span>
                <span className="shrink-0 font-semibold text-amber-700">{captionRight}</span>
              </figcaption>
            </div>
          </figure>
        </div>
      </div>
    </section>
  );
}
