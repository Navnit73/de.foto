import Link from "next/link";
import { AlertTriangle, ArrowRight, CheckCircle2, ExternalLink, Printer } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import LandingHero from "@/components/LandingHero";
import Section from "@/components/Section";
import PhotoStudioUploader from "@/components/PhotoStudioUploader";
import FaqAccordion, { type FaqItem } from "@/components/widgets/FaqAccordion";
import { getDocumentById } from "@/config/dach-documents";
import { EXAMPLE_PHOTOS } from "@/lib/example-photos";
import { LAST_REVIEWED } from "@/lib/site";

function formatSplitHeading(h1: string) {
  for (const sep of [" – ", " — ", ": "]) {
    const idx = h1.indexOf(sep);
    if (idx > 0) {
      return (
        <>
          {h1.slice(0, idx)}
          {sep}
          <span className="text-amber-700">{h1.slice(idx + sep.length)}</span>
        </>
      );
    }
  }
  return h1;
}

export interface RegionalDachPageConfig {
  country: "AT" | "CH";
  path: string;
  breadcrumbLabel: string;
  primaryKeyword: string;
  seoTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  documentId: string;
  ctaLabel: string;
  priceText: string;
  swissSpelling?: boolean;
  allowedDocs: string[];
  excludedDocs: string[];
  printStores: string[];
  authorityName: string;
  authoritySummary: string;
  faqs: FaqItem[];
  relatedLinks: Array<{ href: string; label: string; description: string }>;
}

export default function RegionalDachView({ data }: { data: RegionalDachPageConfig }) {
  const doc = getDocumentById(data.documentId);
  const inLanguage = data.country === "CH" ? "de-CH" : "de-AT";

  return (
    <>
      <JsonLd
        pagePath={data.path}
        pageName={data.seoTitle}
        description={data.metaDescription}
        dateModified={LAST_REVIEWED.iso}
        faqItems={data.faqs}
        howToName={data.h1}
        howToSteps={[
          { name: "Foto aufnehmen", text: "Frontale Aufnahme vor einer hellen Wand bei Tageslicht machen." },
          {
            name: "Automatische Kalibrierung",
            text: data.swissSpelling
              ? `Zuschnitt auf ${doc.sizeLabel} (${doc.pixelLabel}) gemäss offiziellen Vorgaben.`
              : `Zuschnitt auf ${doc.sizeLabel} (${doc.pixelLabel}) gemäß offiziellen Vorgaben.`,
          },
          { name: "Sofort laden oder drucken", text: "Digitale Datei und 10×15-cm-Druckbogen direkt speichern." },
        ]}
        breadcrumbs={[
          { name: "Startseite", path: "/" },
          { name: data.country === "CH" ? "Schweiz" : "Österreich", path: data.path },
        ]}
        citations={[doc.officialSourceUrl]}
        topic={data.primaryKeyword}
        inLanguage={inLanguage}
      />

      <Navbar
        ctaHref="#foto-studio"
        ctaText={data.ctaLabel}
        priceText={data.priceText}
        swissSpelling={data.swissSpelling}
      />

      <main id="main-content" className="flex-1">
        <LandingHero
          breadcrumbs={[
            { label: "Startseite", href: "/" },
            { label: data.breadcrumbLabel },
          ]}
          badgeText={
            data.country === "CH"
              ? "Schweiz · Preise in CHF"
              : "Österreich · PassG-DV-konform"
          }
          h1={formatSplitHeading(data.h1)}
          intro={data.intro}
          primaryCtaLabel={data.ctaLabel}
          secondaryCtaHref="#vorgaben"
          secondaryCtaLabel={data.swissSpelling ? "Schweizer Regeln" : "Amtliche Regeln"}
          priceText={data.priceText}
          swissSpelling={data.swissSpelling}
          features={[
            `${doc.sizeLabel} (${doc.pixelLabel})`,
            "DSGVO- & nDSG-konform",
            "Inkl. 10×15-cm-Druckbogen",
          ]}
          imageSrc={data.country === "CH" ? EXAMPLE_PHOTOS.schweiz.src : EXAMPLE_PHOTOS.biometrisch.src}
          imageAlt={
            data.country === "CH"
              ? EXAMPLE_PHOTOS.schweiz.alt
              : `Biometrisches Passfoto-Beispiel im Format ${doc.sizeLabel} für ${data.breadcrumbLabel}`
          }
          captionLeft={`${doc.sizeLabel} · ${doc.pixelLabel}`}
        />

        <Section
          id="foto-studio"
          eyebrow={data.country === "CH" ? "Schweiz Foto-Studio" : "Österreich Foto-Studio"}
          title={`${data.breadcrumbLabel} jetzt erstellen`}
          subtitle={`Automatischer Zuschnitt auf ${doc.sizeLabel} (${doc.pixelLabel}) – inklusive 10×15-cm-Druckbogen.`}
          className="scroll-mt-2 pt-8 sm:pt-10 lg:pt-12"
        >
          <div className="mx-auto max-w-3xl">
            <PhotoStudioUploader
              initialDocumentId={data.documentId}
              ctaLabel={data.ctaLabel}
              swissSpelling={data.swissSpelling}
            />
          </div>
        </Section>

        <section id="vorgaben" className="scroll-mt-24 bg-gray-50 py-10 sm:py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl bg-white p-5 ring-1 ring-gray-200 sm:p-6">
                <p className="flex items-center gap-1.5 text-xs font-bold text-emerald-800 uppercase">
                  <CheckCircle2 className="size-4" aria-hidden="true" />
                  Selbst erstellbar
                </p>
                <ul className="mt-3 space-y-1.5 text-sm font-medium text-black">
                  {data.allowedDocs.map((d) => (
                    <li key={d}>• {d}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-amber-300 bg-amber-50 p-5 sm:p-6">
                <p className="flex items-center gap-1.5 text-xs font-bold text-amber-950 uppercase">
                  <AlertTriangle className="size-4 text-amber-700" aria-hidden="true" />
                  Vor Ort beim Amt
                </p>
                <ul className="mt-3 space-y-1.5 text-sm font-medium text-amber-950">
                  {data.excludedDocs.map((d) => (
                    <li key={d}>• {d}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-6 grid gap-6 md:grid-cols-2">
              <div className="min-w-0 rounded-2xl bg-white p-6 ring-1 ring-gray-200 sm:p-7">
                <p className="font-mono text-xs font-bold text-amber-700 uppercase">{data.authorityName}</p>
                <h2 className="mt-1 text-xl font-bold text-black">
                  Offizielle Richtlinien &amp; Hintergrund
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-gray-600">{data.authoritySummary}</p>
                <a
                  href={doc.officialSourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-amber-700 underline-offset-4 hover:underline"
                >
                  {doc.officialSourceName}
                  <ExternalLink className="size-3.5" aria-hidden="true" />
                  <span className="sr-only"> (öffnet in neuem Tab)</span>
                </a>
              </div>

              <div className="min-w-0 rounded-2xl bg-gray-100 p-6 ring-1 ring-gray-200 sm:p-7">
                <p className="flex items-center gap-1.5 font-mono text-xs font-bold text-black uppercase">
                  <Printer className="size-4 text-amber-700" aria-hidden="true" />
                  Lokale Druckmöglichkeiten (10×15-cm-Bogen)
                </p>
                <h2 className="mt-1 text-xl font-bold text-black">
                  {data.swissSpelling
                    ? "Sofort ausdrucken oder direkt hochladen"
                    : "Sofort in der Filiale ausdrucken"}
                </h2>
                <ul className="mt-3 space-y-2 text-sm text-black">
                  {data.printStores.map((store) => (
                    <li key={store} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-700" aria-hidden="true" />
                      <span>{store}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <div className="border-t border-gray-200 bg-white px-4 sm:px-6 lg:px-8">
          <FaqAccordion items={data.faqs} />
        </div>

        <section className="border-t border-gray-200 bg-gray-50 px-4 py-10 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <p className="font-mono text-xs font-bold tracking-wider text-gray-600 uppercase">
              Verwandte Dokumente
            </p>
            <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {data.relatedLinks.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="group rounded-2xl bg-white p-4 ring-1 ring-gray-200 transition-colors hover:bg-amber-50 hover:ring-amber-400"
                >
                  <span className="flex items-center justify-between font-bold text-black group-hover:text-amber-800">
                    {l.label}
                    <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
                  </span>
                  <span className="mt-1 block text-xs leading-relaxed text-gray-600">{l.description}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer priceText={data.priceText} swissSpelling={data.swissSpelling} />
    </>
  );
}
