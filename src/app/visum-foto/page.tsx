import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import LandingHero from "@/components/LandingHero";
import Section from "@/components/Section";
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
      "Ja. Beim Export werden sowohl die Pixel-Auflösung als auch das zulässige JPEG-Dateigrößenlimit (z. B. ≤ 240 KB für DS-160 oder ≤ 120 KB für China COVA) automatisch eingehalten.",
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
        <LandingHero
          breadcrumbs={[
            { label: "Startseite", href: "/" },
            { label: "Visum-Foto" },
          ]}
          badgeText="12 verifizierte Botschafts- & e-Visum-Normen"
          h1={
            <>
              Visum-Foto online erstellen für{" "}
              <span className="text-amber-700">12 Zielländer.</span>
            </>
          }
          intro="Laden Sie ein Smartphone-Foto hoch und wählen Sie Ihr Zielland. Für alle internationalen Online-Visa, UK ETA und NZeTA gelten exakte Pixel- und KB-Limits – ohne deutsche BSI-QR-Code-Pflicht."
          primaryCtaLabel="Visumfoto hochladen"
          secondaryCtaHref="#visum-laender"
          secondaryCtaLabel="Alle 12 Zielländer"
          features={[
            "200×200 bis 900×1200 px",
            "Exakte KB-Limits geprüft",
            "Inkl. 10×15-cm-Druckbogen",
          ]}
          imageSrc="/images/user-portrait-3.jpg"
          imageAlt="Beispiel eines digitalen Visumfotos mit neutralem Hintergrund und normgerechter Kopfgröße"
          captionLeft="USA, UK ETA, Türkei, Indien, China …"
        />

        <Section
          id="foto-studio"
          eyebrow="Digitaler Visum-Check"
          title="Zielland wählen & Foto sofort prüfen"
          subtitle="Automatische Freistellung auf Reinweiß oder vorgeschriebenes Hellgrau inklusive Größen- und Dateivolumen-Kalibrierung."
          className="scroll-mt-2 pt-8 sm:pt-10 lg:pt-12"
        >
          <div className="mx-auto max-w-3xl">
            <PhotoStudioUploader
              initialDocumentId="visum-uk-eta"
              ctaLabel="Visum-Foto kostenlos prüfen"
            />
          </div>
        </Section>

        <section id="visum-laender" className="scroll-mt-24 bg-gray-50 py-12 sm:py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl font-bold tracking-tight text-black sm:text-3xl">
              Alle 12 Visum-Länder im Detail
            </h2>
            <p className="mt-1 text-sm text-gray-600">
              Auf jeder Länderseite finden Sie typische Portal-Fehlermeldungen, die genauen Maße und das passend voreingestellte Foto-Studio.
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {VISA_SLUGS.map((slug) => {
                const v = VISA_PAGES[slug];
                return (
                  <Link
                    key={slug}
                    href={v.path}
                    className="group flex flex-col justify-between rounded-2xl bg-white p-5 ring-1 ring-gray-200 transition-colors hover:bg-amber-50 hover:ring-amber-400"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-lg font-bold text-black group-hover:text-amber-800">
                          {v.countryName}
                        </span>
                        <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-amber-400 text-black">
                          <ArrowRight className="size-4" aria-hidden="true" />
                        </span>
                      </div>
                      <p className="mt-1 font-mono text-xs font-semibold text-gray-600">{v.portalName}</p>
                      <div className="mt-3 flex flex-wrap gap-1.5 font-mono text-[11px] text-black">
                        {v.requirements.slice(0, 3).map((r) => (
                          <span key={r.label} className="rounded-full border border-gray-200 bg-gray-50 px-2.5 py-0.5">
                            {r.value}
                          </span>
                        ))}
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        <div className="border-t border-gray-200 bg-white px-4 sm:px-6 lg:px-8">
          <FaqAccordion items={FAQS} />
        </div>
      </main>

      <Footer />
    </>
  );
}
