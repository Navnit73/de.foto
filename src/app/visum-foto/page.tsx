import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2, Globe2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import PhotoStudioUploader from "@/components/PhotoStudioUploader";
import FaqAccordion from "@/components/widgets/FaqAccordion";
import { VISA_PAGES, VISA_SLUGS } from "@/data/visa-pages";
import { LAST_REVIEWED, SITE_NAME } from "@/lib/site";

const TITLE = "Visum Foto erstellen — USA, UK ETA, Indien, China & 12 Länder";
const DESC =
  "Visumfoto online erstellen und automatisch auf exakte Botschafts-Pixel, Dateigröße (KB) & Hintergrund prüfen: USA, UK ETA, Indien, China, Russland, Saudi-Arabien & mehr.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  alternates: { canonical: "/visum-foto" },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "de_DE",
    title: TITLE,
    description: DESC,
    url: "/visum-foto",
  },
};

const FAQS = [
  {
    question: "Warum sind internationale Visumfotos nicht immer 35×45 mm groß?",
    answer:
      "Viele Zielländer nutzen eigene Normen: Die USA und Indien (e-Visum) verlangen quadratische 1:1-Bilder, China fordert 33×48 mm bei exakt 40–120 KB, Japan 45×45 mm, Türkei 50×60 mm und Saudi-Arabien exakt 200×200 Pixel.",
  },
  {
    question: "Werden auch die strikten KB-Dateigrößen der Botschaftsportale eingehalten?",
    answer:
      "Ja. Unsere Export-Engine kalibriert bei der Auslieferung sowohl die Pixel-Auflösung als auch das zulässige JPEG-Dateigrößen-Limit (z. B. ≤ 240 KB für DS-160 oder ≤ 120 KB für China COVA).",
  },
];

export default function VisumFotoHubPage() {
  return (
    <>
      <JsonLd
        pagePath="/visum-foto"
        pageName={TITLE}
        description={DESC}
        dateModified={LAST_REVIEWED.iso}
        faqItems={FAQS}
        breadcrumbs={[
          { name: "Startseite", path: "/" },
          { name: "Visum-Foto", path: "/visum-foto" },
        ]}
        topic="visum foto erstellen"
      />

      <Navbar ctaHref="#foto-studio" ctaText="Visumfoto prüfen" />

      <main id="main-content" className="flex-1">
        <section className="relative isolate mx-auto max-w-7xl px-4 pt-24 pb-10 sm:px-6 sm:pt-32 lg:px-8">
          <div className="mb-4 flex items-center gap-1.5 font-mono text-xs text-gray-500">
            <Link href="/" className="hover:text-black">Startseite</Link>
            <span>/</span>
            <span className="font-semibold text-black">Visum-Foto</span>
          </div>

          <h1 className="text-[clamp(2rem,5vw,3.4rem)] leading-[1.08] font-bold tracking-tight text-black">
            Visum-Foto online erstellen für{" "}
            <span className="text-amber-600">12 Zielländer</span>
          </h1>

          <div className="relative mt-6 overflow-hidden rounded-3xl bg-gray-100 p-5 sm:p-8 lg:p-10">
            <div className="bg-dots pointer-events-none absolute inset-0" aria-hidden="true" />
            <div className="relative z-10 grid items-start gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:gap-10">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-surface px-3 py-1 font-mono text-xs font-bold text-ink">
                  <Globe2 className="size-3.5 text-cta" aria-hidden="true" />
                  12 verifizierte Botschafts- &amp; e-Visum-Normen
                </span>
                <p className="mt-4 text-base leading-relaxed font-medium text-ink sm:text-lg">
                  Laden Sie ein Smartphone-Foto hoch und wählen Sie Ihr Zielland. Für alle internationalen Online-Visa, UK ETA und NZeTA gelten keinerlei deutsche BSI-QR-Code-Einschränkungen.
                </p>

                <ul className="mt-5 space-y-2.5 text-sm font-medium text-ink">
                  {[
                    "Exakte Pixelmaße (200×200 px bis 900×1200 px) und geprüfte KB-Grenzen",
                    "Automatische Freistellung auf Reinweiß oder vorgeschriebenes Hellgrau",
                    "Inklusive 10×15 cm Druckbogen für VFS Global, TLScontact & Botschaften",
                  ].map((t) => (
                    <li key={t} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-ok" aria-hidden="true" />
                      <span>{t}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <PhotoStudioUploader initialDocumentId="visum-uk-eta" ctaLabel="Visum-Foto kostenlos prüfen" />
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-extrabold tracking-tight text-ink uppercase sm:text-3xl">
            Alle 12 Visum-Länder im Detail
          </h2>
          <p className="mt-1 text-sm text-slate">
            Jede Länderseite enthält geprüfte Portal-Fehlermeldungen, exakte Maße und direkte Voreinstellung im Foto-Studio.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {VISA_SLUGS.map((slug, idx) => {
              const v = VISA_PAGES[slug];
              const bgClass =
                idx % 3 === 0 ? "bg-surface" : idx % 3 === 1 ? "bg-lavender/45" : "bg-sage/45";
              return (
                <Link
                  key={slug}
                  href={v.path}
                  className={`group flex flex-col justify-between rounded-3xl border border-line p-5 transition-all hover:border-cta hover:shadow-md ${bgClass}`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="text-lg font-extrabold text-ink group-hover:text-cta">
                        {v.countryName}
                      </span>
                      <span className="flex size-8 items-center justify-center rounded-full bg-cta text-cta-ink">
                        <ArrowRight className="size-4" aria-hidden="true" />
                      </span>
                    </div>
                    <p className="mt-1 font-mono text-xs font-semibold text-slate">{v.portalName}</p>
                    <div className="mt-3 flex flex-wrap gap-1.5 font-mono text-[11px] text-ink">
                      {v.requirements.slice(0, 3).map((r) => (
                        <span key={r.label} className="rounded-full border border-line bg-surface px-2.5 py-0.5">
                          {r.value}
                        </span>
                      ))}
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        <div className="border-t border-line bg-surface px-4 sm:px-6 lg:px-8">
          <FaqAccordion items={FAQS} />
        </div>
      </main>

      <Footer />
    </>
  );
}
