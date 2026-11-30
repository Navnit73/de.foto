import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Globe2, Lock, Printer, ShieldCheck, Sparkles } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import HomeDocumentSelector from "@/components/widgets/HomeDocumentSelector";
import BehoerdenAmpel from "@/components/widgets/BehoerdenAmpel";
import BeforeAfterDiagram from "@/components/widgets/BeforeAfterDiagram";
import FaqAccordion from "@/components/widgets/FaqAccordion";
import { LAST_REVIEWED, SITE_NAME } from "@/lib/site";

const PAGE_TITLE = "Passfoto online erstellen — Führerschein, Visum, eGK & DACH (2026)";
const PAGE_DESC =
  "Biometrisches Passfoto, Führerschein-Foto, UK ETA, USA-Visum & Gesundheitskarte in 60 Sek. online erstellen. Kostenlose Vorschau, 10×15 cm Druckbogen, 7,99 € / CHF 8.99.";

export const metadata: Metadata = {
  title: { absolute: PAGE_TITLE },
  description: PAGE_DESC,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "de_DE",
    title: PAGE_TITLE,
    description: PAGE_DESC,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESC,
  },
};

const HOME_FAQS = [
  {
    question: "Für welche Dokumente in Deutschland, Österreich und der Schweiz kann ich das Foto nutzen?",
    answer:
      "Sofort nutzbar für den deutschen Führerschein (inkl. Pflichtumtausch 2026–2033), internationalen Führerschein, Krankenkassenkarten (TK, AOK, Barmer, DAK), Schwerbehindertenausweis, alle internationalen Visa & UK ETA, österreichische Reisepässe/Personalausweise sowie Schweizer Führerausweise und den SBB SwissPass.",
  },
  {
    question: "Warum weist de.foto ausdrücklich auf den QR-Code bei deutschen Personalausweisen hin?",
    answer:
      "Seit 1. Mai 2025 nehmen deutsche Bürgerämter für Personalausweis und Reisepass ausschließlich zertifizierte BSI-TR-03170-Fotos (Terminal im Amt oder QR-Code vom Studio/Drogeriemarkt) an. Wir informieren transparent vor dem Kauf, damit Sie kein ungeeignetes Foto erstellen.",
  },
  {
    question: "Wie viel kostet das fertige Passfoto und gibt es ein Abo?",
    answer:
      "Die biometrische Prüfung und Vorher-Nachher-Vorschau sind komplett kostenlos. Erst wenn Ihnen das Ergebnis gefällt, zahlen Sie einmalig 7,99 € in Deutschland/Österreich bzw. CHF 8.99 in der Schweiz (inkl. MwSt., kein Abo) und erhalten Einzeldatei + 10×15 cm & DIN A4 Druckbogen.",
  },
  {
    question: "Wie drucke ich den 10×15 cm Bogen günstig aus?",
    answer:
      "Laden Sie den 10×15 cm Druckbogen herunter und drucken Sie ihn als ganz normales Foto bei dm, Rossmann, Müller, BIPA, Migros oder Coop für ca. 0,29 € aus — schon haben Sie 4 bis 6 biometrische Fotos auf echtem Fotopapier.",
  },
];

const SHOWCASE_CARDS = [
  {
    href: "/fuehrerschein-foto",
    title: "Führerschein (DE)",
    meta: "35×45 mm · Umtausch 2027",
    price: "7,99 €",
    img: "/images/user-portrait-2.jpg",
    bg: "bg-sage",
  },
  {
    href: "/visum-foto/usa",
    title: "USA Visum & DS-160",
    meta: "51×51 mm · ≤ 240 KB",
    price: "7,99 €",
    img: "/images/user-portrait-3.jpg",
    bg: "bg-lavender",
  },
  {
    href: "/visum-foto/grossbritannien",
    title: "UK ETA & Visum",
    meta: "600×750 px · Pflicht 2026",
    price: "7,99 €",
    img: "/images/user-portrait-1.jpg",
    bg: "bg-blush",
  },
  {
    href: "/oesterreich/passfoto",
    title: "Österreich Pass & ID",
    meta: "35×45 mm · PassG-DV",
    price: "7,99 €",
    img: "/images/user-portrait-4.jpg",
    bg: "bg-surface",
  },
];

export default function HomePage() {
  return (
    <>
      <JsonLd
        pagePath="/"
        pageName={PAGE_TITLE}
        description={PAGE_DESC}
        dateModified={LAST_REVIEWED.iso}
        faqItems={HOME_FAQS}
        howToName="Passfoto online erstellen und biometrisch kalibrieren"
        howToSteps={[
          { name: "Dokument wählen & Foto hochladen", text: "Gewünschtes Dokument wählen und Smartphone-Aufnahme hochladen." },
          { name: "Automatische Kalibrierung", text: "Unser System entfernt den Hintergrund, misst Augenlinie und Kopfhöhe ein und skaliert exakt." },
          { name: "Kostenlos prüfen & herunterladen", text: "Vorschau kostenlos kontrollieren, per PayPal freischalten und Einzelbild + 10×15 cm Druckbogen speichern." },
        ]}
        topic="passfoto online erstellen"
      />

      <Navbar ctaHref="#foto-studio" ctaText="Foto prüfen" />

      <main id="main-content" className="flex-1">
        {/* SECTION 1: Editorial Headline + Lavender Rounded Hero Band (Template Image 1) */}
        <section className="mx-auto max-w-7xl px-4 pt-8 pb-10 sm:px-6 sm:pt-12 lg:px-8">
          <div className="mb-6 sm:mb-8">
            <h1 className="text-[clamp(2.25rem,6vw,4.5rem)] leading-[0.98] tracking-tight text-ink uppercase">
              <span className="block font-extrabold">PASSFOTO ONLINE</span>
              <span className="mt-1 block font-light italic">IN 60 SEKUNDEN</span>
            </h1>
          </div>

          <div className="relative overflow-hidden rounded-[28px] bg-lavender p-5 sm:p-8 lg:p-10">
            {/* Dezente fließende Hintergrund-Welle wie im Design-Template */}
            <svg
              aria-hidden="true"
              viewBox="0 0 1200 420"
              className="pointer-events-none absolute inset-0 size-full object-cover opacity-35"
              preserveAspectRatio="none"
            >
              <path
                d="M-40 310 C 180 120, 310 380, 520 220 C 710 70, 880 340, 1240 160"
                fill="none"
                stroke="#ffffff"
                strokeWidth="22"
                strokeLinecap="round"
              />
            </svg>

            <div className="relative z-10 grid items-start gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-10">
              {/* Linke Spalte: Copy + Deep Amber CTA + Echte Nutzerporträts statt Handy-Mockup */}
              <div className="flex flex-col justify-between space-y-6">
                <div>
                  <p className="max-w-md text-base leading-relaxed font-medium text-ink sm:text-lg">
                    Verwandeln Sie Ihr Smartphone-Foto in ein normgerechtes Biometrie-Foto für{" "}
                    <strong className="font-bold">
                      Führerschein, UK ETA, USA-/Indien-Visum, Krankenkasse, Österreich &amp; Schweiz
                    </strong>
                    . Vorschau kostenlos — danach einmalig 7,99 € (CH: CHF 8.99).
                  </p>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <a
                      href="#foto-studio"
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-cta px-7 py-3.5 text-sm font-bold text-cta-ink shadow-sm transition-colors hover:bg-cta-hover"
                    >
                      Foto kostenlos prüfen
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </a>
                    <a
                      href="#behoerden-ampel"
                      className="inline-flex items-center justify-center rounded-full border border-ink/25 bg-surface/85 px-6 py-3.5 text-sm font-semibold text-ink transition-colors hover:bg-surface"
                    >
                      Behörden-Check (2026)
                    </a>
                  </div>
                </div>

                {/* Echte Nutzerbeispiele (ersetzen das Smartphone-Mockup) */}
                <div className="rounded-2xl border border-white/60 bg-surface/85 p-4 backdrop-blur-xs">
                  <div className="flex items-center justify-between gap-2 pb-3">
                    <span className="font-mono text-[11px] font-bold tracking-wider text-slate uppercase">
                      Echte Beispiel-Ergebnisse (DACH)
                    </span>
                    <span className="rounded-full bg-cta-soft px-2.5 py-0.5 font-mono text-[11px] font-bold text-cta-soft-ink">
                      100 % Norm-geprüft
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-2.5">
                    <div className="group relative overflow-hidden rounded-xl border border-line bg-surface">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src="/images/user-before-selfie.jpg"
                        alt="Smartphone-Aufnahme zu Hause vor Hintergrundentfernung"
                        className="aspect-[3/4] w-full object-cover"
                      />
                      <span className="absolute bottom-1.5 left-1.5 rounded-full bg-ink/85 px-2 py-0.5 font-mono text-[10px] font-semibold text-white">
                        1. Rohfoto
                      </span>
                    </div>
                    <div className="group relative overflow-hidden rounded-xl border-2 border-cta bg-surface">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src="/images/user-portrait-1.jpg"
                        alt="Biometrisch freigestelltes Passfoto"
                        className="aspect-[3/4] w-full object-cover object-top"
                      />
                      <span className="absolute bottom-1.5 left-1.5 rounded-full bg-cta px-2 py-0.5 font-mono text-[10px] font-bold text-cta-ink">
                        2. 35×45 mm
                      </span>
                    </div>
                    <div className="group relative overflow-hidden rounded-xl border border-line bg-surface">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src="/images/user-portrait-2.jpg"
                        alt="Biometrisches Führerschein-Foto eines Mannes"
                        className="aspect-[3/4] w-full object-cover object-top"
                      />
                      <span className="absolute bottom-1.5 left-1.5 rounded-full bg-ink/85 px-2 py-0.5 font-mono text-[10px] font-semibold text-white">
                        3. Druckfertig
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Rechte Spalte: Direkt nutzbares Foto-Studio */}
              <div>
                <HomeDocumentSelector />
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 2: Stats + White Showcase Panel mit 3 überlappenden Porträt-Karten (Template Image 2) */}
        <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="mb-10 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {[
              { num: "30+", l1: "GEPRÜFTE", l2: "NORM-FORMATE" },
              { num: "0,00 €", l1: "KOSTENLOSE", l2: "LIVE-VORSCHAU" },
              { num: "300 DPI", l1: "10×15 CM", l2: "DRUCKVORLAGE" },
            ].map((s) => (
              <div key={s.num} className="px-2">
                <p className="text-4xl font-extrabold tracking-tight text-ink sm:text-5xl">
                  {s.num}
                </p>
                <p className="mt-1 text-base font-light italic tracking-wide text-slate uppercase sm:text-lg">
                  {s.l1}
                  <br />
                  {s.l2}
                </p>
              </div>
            ))}
          </div>

          <div className="overflow-hidden rounded-[28px] border border-line bg-surface p-6 sm:p-10">
            <div className="grid items-center gap-8 lg:grid-cols-[1fr_1.1fr]">
              <div>
                <h2 className="text-3xl leading-[1.06] tracking-tight text-ink uppercase sm:text-4xl">
                  <span className="block font-extrabold">PRÄZISE AUSWAHL</span>
                  <span className="mt-1 block font-light italic">FÜR JEDES PORTAL</span>
                </h2>
                <p className="mt-4 max-w-md text-sm leading-relaxed text-slate sm:text-base">
                  Vom deutschen Führerschein-Umtausch über UK ETA und China COVA bis zu Österreich und der Schweiz — jedes Format kalibriert automatisch Kopfhöhe, Augenlinie und KB-Grenze.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    href="/visum-foto"
                    className="inline-flex items-center justify-center rounded-full bg-cta px-6 py-3 text-sm font-bold text-cta-ink transition-colors hover:bg-cta-hover"
                  >
                    Alle Formate entdecken
                  </Link>
                  <Link
                    href="/ratgeber/passbild-groesse"
                    className="inline-flex items-center justify-center rounded-full border border-ink/25 bg-surface px-6 py-3 text-sm font-semibold text-ink transition-colors hover:bg-canvas"
                  >
                    Maßtabelle ansehen
                  </Link>
                </div>
              </div>

              {/* 3 überlappende Portrait-Karten (ersetzen die 3 gestapelten iPhones) */}
              <div className="flex items-end justify-center gap-3 pt-2 sm:gap-4">
                <div className="w-1/3 max-w-[165px] -rotate-3 overflow-hidden rounded-2xl border border-line bg-surface p-1.5 shadow-md transition-transform hover:rotate-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/user-portrait-3.jpg"
                    alt="USA Visum Foto 51×51 mm Beispiel"
                    className="aspect-[3/4] w-full rounded-xl object-cover object-top"
                  />
                  <p className="mt-1.5 px-1 pb-1 font-mono text-[10px] font-bold text-ink">
                    USA · 51×51 mm
                  </p>
                </div>

                <div className="z-10 w-1/3 max-w-[185px] scale-105 overflow-hidden rounded-2xl border-2 border-cta bg-surface p-1.5 shadow-xl">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/user-portrait-1.jpg"
                    alt="Biometrisches 35×45 mm Passbild Beispiel"
                    className="aspect-[3/4] w-full rounded-xl object-cover object-top"
                  />
                  <p className="mt-1.5 px-1 pb-1 font-mono text-[10px] font-bold text-cta">
                    DACH · 35×45 mm
                  </p>
                </div>

                <div className="w-1/3 max-w-[165px] rotate-3 overflow-hidden rounded-2xl border border-line bg-surface p-1.5 shadow-md transition-transform hover:rotate-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/user-portrait-4.jpg"
                    alt="Österreich & Schweiz Passfoto Beispiel"
                    className="aspect-[3/4] w-full rounded-xl object-cover object-top"
                  />
                  <p className="mt-1.5 px-1 pb-1 font-mono text-[10px] font-bold text-ink">
                    AT/CH · Hellgrau
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 3: Community + Dokument- & Länderkarten (Template Image 3) */}
        <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <h2 className="text-3xl leading-[1.04] font-extrabold tracking-tight text-ink uppercase sm:text-4xl">
                FÜR REISEN &amp; ÄMTER
                <br />
                IM DACH-RAUM
              </h2>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-slate sm:text-base">
                Ohne Studio-Termin und ohne Wartezeit: Wählen Sie direkt Ihr benötigtes Dokument oder Visumland.
              </p>
            </div>

            <div className="flex flex-col items-start md:items-end">
              <p className="text-lg font-light italic tracking-wide text-ink uppercase sm:text-xl">
                BEREITS VON TAUSENDEN GENUTZT
              </p>
              <div className="mt-3 flex items-center -space-x-2.5">
                {[
                  "/images/user-portrait-1.jpg",
                  "/images/user-portrait-2.jpg",
                  "/images/user-portrait-3.jpg",
                  "/images/user-portrait-4.jpg",
                ].map((src, i) => (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    key={src}
                    src={src}
                    alt={`Zufriedener DACH-Nutzer ${i + 1}`}
                    className="size-11 rounded-full border-2 border-canvas object-cover object-top shadow-xs"
                  />
                ))}
                <span className="flex size-11 items-center justify-center rounded-full border-2 border-canvas bg-blush font-mono text-xs font-bold text-ink">
                  +10K
                </span>
              </div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {SHOWCASE_CARDS.map((card) => (
              <div
                key={card.href}
                className={`flex flex-col justify-between rounded-3xl border border-line p-4 transition-shadow hover:shadow-md ${card.bg}`}
              >
                <div>
                  <div className="overflow-hidden rounded-2xl border border-black/5 bg-surface">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={card.img}
                      alt={card.title}
                      className="aspect-[4/3] w-full object-cover object-top"
                    />
                  </div>
                  <h3 className="mt-3.5 text-lg font-extrabold text-ink">{card.title}</h3>
                  <p className="mt-0.5 font-mono text-xs text-slate">{card.meta}</p>
                </div>

                <div className="mt-4 flex items-center justify-between gap-2 pt-2">
                  <span className="font-mono text-sm font-extrabold text-ink">{card.price}</span>
                  <Link
                    href={card.href}
                    className="inline-flex items-center justify-center rounded-full bg-cta px-4 py-2 text-xs font-bold text-cta-ink transition-colors hover:bg-cta-hover"
                  >
                    Erstellen
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Interaktiver Vorher-Nachher-Vergleich & Behörden-Ampel */}
          <div id="behoerden-ampel" className="mt-10 grid scroll-mt-24 gap-8 lg:grid-cols-[0.85fr_1.15fr]">
            <BeforeAfterDiagram />
            <BehoerdenAmpel />
          </div>
        </section>

        {/* SECTION 4: 3-Column Pastel "Warum Nutzer uns wählen" (Template Image 4) */}
        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <h2 className="text-3xl leading-[1.04] tracking-tight text-ink uppercase sm:text-4xl">
              <span className="block font-extrabold">WARUM NUTZER</span>
              <span className="block font-light italic">UNS WÄHLEN</span>
            </h2>
            <p className="max-w-sm text-sm font-light italic tracking-wide text-slate uppercase md:text-right">
              EHRLICHE RECHTSLAGE, FESTPREIS &amp; SOFORT-DRUCKBOGEN
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            <div className="flex flex-col justify-between rounded-[26px] bg-lavender p-7">
              <span className="flex size-11 items-center justify-center rounded-full border border-ink/20 bg-surface text-ink">
                <ShieldCheck className="size-5" aria-hidden="true" />
              </span>
              <div className="mt-10">
                <h3 className="text-lg font-extrabold tracking-tight text-ink uppercase">
                  KLARE BEHÖRDEN-AMPEL
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/80">
                  Wir prüfen vorab ehrlich, wo Online-Fotos legal sind (Führerschein, Visa, eGK, AT/CH) und weisen bei deutschen Personalausweisen offen auf BSI TR-03170 hin.
                </p>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-[26px] border border-line bg-surface p-7">
              <span className="flex size-11 items-center justify-center rounded-full border border-ink/20 bg-canvas text-ink">
                <Sparkles className="size-5 text-cta" aria-hidden="true" />
              </span>
              <div className="mt-10">
                <h3 className="text-lg font-extrabold tracking-tight text-ink uppercase">
                  VORSCHAU 100 % GRATIS
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate">
                  Sie testen Ihre Fotos ohne Konto und ohne Risiko. Erst wenn Hintergrund, Kopfhöhe und Biometrie sitzen, zahlen Sie einmalig 7,99 € (CH: CHF 8.99).
                </p>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-[26px] bg-sage p-7">
              <span className="flex size-11 items-center justify-center rounded-full border border-ink/20 bg-surface text-ink">
                <Printer className="size-5" aria-hidden="true" />
              </span>
              <div className="mt-10">
                <h3 className="text-lg font-extrabold tracking-tight text-ink uppercase">
                  10×15 CM &amp; DIN A4 INKLUSIVE
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/80">
                  Zusätzlich zur digitalen Portal-Datei erhalten Sie einen fertigen 300-DPI-Druckbogen für dm, Rossmann, Müller, BIPA oder Migros (Druck ab ca. 0,29 €).
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4 text-xs text-slate">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="size-4 text-ok" aria-hidden="true" />
              DSGVO &amp; nDSG konform
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Lock className="size-4 text-cta" aria-hidden="true" />
              Kein Abo · PayPal &amp; Karte
            </span>
            <Link href="/visum-foto" className="inline-flex items-center gap-1 font-bold text-cta hover:underline">
              <Globe2 className="size-4" aria-hidden="true" />
              Alle 12 Visum-Länder ansehen
            </Link>
          </div>
        </section>

        {/* FAQ */}
        <div className="border-t border-line bg-surface px-4 sm:px-6 lg:px-8">
          <FaqAccordion items={HOME_FAQS} />
        </div>
      </main>

      <Footer />
    </>
  );
}
