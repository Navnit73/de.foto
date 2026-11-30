import Link from "next/link";
import { AlertCircle, ArrowRight, CheckCircle2, ExternalLink, FileWarning } from "lucide-react";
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

const VISA_HERO_PHOTOS: Record<string, { src: string; alt: string }> = {
  usa: EXAMPLE_PHOTOS.usa,
  grossbritannien: EXAMPLE_PHOTOS.biometrisch,
  indien: EXAMPLE_PHOTOS.indien,
  china: EXAMPLE_PHOTOS.china,
  russland: EXAMPLE_PHOTOS.kanada,
  "saudi-arabien": EXAMPLE_PHOTOS.saudi,
  neuseeland: EXAMPLE_PHOTOS.neuseeland,
  kanada: EXAMPLE_PHOTOS.kanada,
  australien: EXAMPLE_PHOTOS.australien,
  japan: EXAMPLE_PHOTOS.australien,
  tuerkei: EXAMPLE_PHOTOS.tuerkei,
  schengen: EXAMPLE_PHOTOS.kanada,
};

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

export interface VisaPageConfig {
  slug: string;
  path: string;
  countryName: string;
  primaryKeyword: string;
  seoTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  documentId: string;
  variantOptions?: string[];
  portalName: string;
  portalErrors: Array<{ errorText: string; fix: string }>;
  requirements: Array<{ label: string; value: string }>;
  notes: string[];
  faqs: FaqItem[];
  relatedLinks: Array<{ href: string; label: string; description: string }>;
}

export default function VisaPortalStudioView({ data }: { data: VisaPageConfig }) {
  const doc = getDocumentById(data.documentId);
  const heroPhoto = VISA_HERO_PHOTOS[data.slug] || EXAMPLE_PHOTOS.usa;

  return (
    <>
      <JsonLd
        pagePath={data.path}
        pageName={data.seoTitle}
        description={data.metaDescription}
        dateModified={LAST_REVIEWED.iso}
        faqItems={data.faqs}
        howToName={`Digitales ${data.countryName}-Foto erstellen`}
        howToSteps={[
          { name: "Frontalaufnahme hochladen", text: "Smartphone-Foto bei gleichmäßigem Licht aufnehmen und hochladen." },
          { name: "Portal-Kalibrierung", text: `Automatischer Zuschnitt auf ${doc.pixelLabel} und ${doc.fileSizeLabel}.` },
          { name: "Kostenlos prüfen & laden", text: "Vorschau kostenlos kontrollieren und fertige JPEG-Datei samt 10×15-cm-Druckbogen speichern." },
        ]}
        breadcrumbs={[
          { name: "Startseite", path: "/" },
          { name: "Visum-Foto", path: "/visum-foto" },
          { name: data.countryName, path: data.path },
        ]}
        citations={[doc.officialSourceUrl]}
        topic={data.primaryKeyword}
      />

      <Navbar ctaHref="#foto-studio" ctaText={`${data.countryName}-Foto prüfen`} />

      <main id="main-content" className="flex-1">
        <LandingHero
          breadcrumbs={[
            { label: "Startseite", href: "/" },
            { label: "Visum-Foto", href: "/visum-foto" },
            { label: data.countryName },
          ]}
          badgeText={`${data.portalName} · Stand ${LAST_REVIEWED.label}`}
          h1={formatSplitHeading(data.h1)}
          intro={data.intro}
          primaryCtaLabel={`${data.countryName}-Foto hochladen`}
          secondaryCtaHref="#spezifikation"
          secondaryCtaLabel="Offizielle Maße"
          features={[
            doc.sizeLabel,
            doc.pixelLabel,
            "Inkl. 10×15-cm-Druckbogen",
          ]}
          imageSrc={heroPhoto.src}
          imageAlt={
            data.slug in
            {
              usa: 1,
              indien: 1,
              australien: 1,
              kanada: 1,
              china: 1,
              "saudi-arabien": 1,
              neuseeland: 1,
              tuerkei: 1,
            }
              ? heroPhoto.alt
              : `Biometrisches Visumfoto-Beispiel für ${data.countryName} (${doc.sizeLabel}) vor weißem Hintergrund`
          }
          captionLeft={`${doc.sizeLabel} · ${doc.pixelLabel}`}
        />

        <Section
          id="foto-studio"
          eyebrow={`${data.countryName} Visum-Studio`}
          title={`${data.countryName}-Foto jetzt erstellen & prüfen`}
          subtitle={`Automatische Kalibrierung auf ${doc.sizeLabel} (${doc.pixelLabel})${doc.fileSizeLabel ? ` · ${doc.fileSizeLabel}` : ""}.`}
          className="scroll-mt-2 pt-8 sm:pt-10 lg:pt-12"
        >
          <div className="mx-auto max-w-3xl">
            <PhotoStudioUploader
              initialDocumentId={data.documentId}
              variantOptions={data.variantOptions}
              ctaLabel={`${data.countryName}-Foto kostenlos prüfen`}
            />
          </div>
        </Section>

        {/* Offizielle Portal-Spezifikation */}
        <section id="spezifikation" className="scroll-mt-24 bg-gray-50 py-10 sm:py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="rounded-2xl bg-white p-6 ring-1 ring-gray-200 sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="font-mono text-xs font-bold tracking-wider text-amber-700 uppercase">
                    Offizielle Portal-Spezifikation · {data.portalName}
                  </p>
                  <h2 className="mt-1 text-xl font-bold text-black sm:text-2xl">
                    Technische Foto-Vorgaben für {data.countryName}
                  </h2>
                </div>
                <a
                  href={doc.officialSourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-bold text-amber-700 underline-offset-4 hover:underline"
                >
                  Quelle: {doc.officialSourceName}
                  <ExternalLink className="size-3.5" aria-hidden="true" />
                  <span className="sr-only"> (öffnet in neuem Tab)</span>
                </a>
              </div>

              <dl className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {data.requirements.map((req) => (
                  <div key={req.label} className="min-w-0 rounded-xl border border-gray-200 bg-gray-50 p-3.5">
                    <dt className="text-xs font-medium text-gray-600">{req.label}</dt>
                    <dd className="mt-1 break-words font-mono text-sm font-semibold text-black">{req.value}</dd>
                  </div>
                ))}
              </dl>

              <p className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800">
                <CheckCircle2 className="size-4 shrink-0" aria-hidden="true" />
                Alle genannten Grenzwerte werden beim Export automatisch geprüft und eingehalten.
              </p>
            </div>

            {/* Typische Portal-Ablehnungsgründe & Lösung */}
            <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
              <div className="min-w-0 rounded-2xl bg-white p-6 ring-1 ring-gray-200 sm:p-7">
                <div className="flex items-center gap-2 font-mono text-xs font-bold text-amber-700 uppercase">
                  <FileWarning className="size-4" aria-hidden="true" />
                  Typische Upload-Fehler im {data.portalName}
                </div>
                <h2 className="mt-1 text-xl font-bold text-black sm:text-2xl">
                  Warum selbst zugeschnittene Fotos oft abgelehnt werden
                </h2>
                <div className="mt-5 space-y-3">
                  {data.portalErrors.map((err) => (
                    <div key={err.errorText} className="rounded-2xl border border-gray-200 bg-gray-50 p-4">
                      <p className="flex items-start gap-2 font-mono text-xs font-bold text-amber-800 sm:text-sm">
                        <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                        {err.errorText}
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-gray-600">{err.fix}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="min-w-0 rounded-2xl bg-gray-100 p-6 ring-1 ring-gray-200 sm:p-7">
                <h2 className="text-xl font-bold text-black sm:text-2xl">
                  Besondere Regeln für {data.countryName}
                </h2>
                <ul className="mt-4 space-y-3 text-sm leading-relaxed text-black">
                  {data.notes.map((n) => (
                    <li key={n} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-700" aria-hidden="true" />
                      <span>{n}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 rounded-2xl bg-white p-4 ring-1 ring-gray-200">
                  <p className="text-sm font-bold text-black">
                    Digitaldatei + 10×15-cm-Druckbogen in einem Paket
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-gray-600">
                    Falls Ihr Visum einen zusätzlichen Papierabzug erfordert, erhalten Sie den passenden 300-DPI-Bogen direkt ohne Aufpreis mit.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <div className="border-t border-gray-200 bg-white px-4 sm:px-6 lg:px-8">
          <FaqAccordion heading={`Häufige Fragen zum ${data.countryName}-Visumfoto`} items={data.faqs} />
        </div>

        {/* Weiterführende Links */}
        <section className="border-t border-gray-200 bg-gray-50 px-4 py-10 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <p className="font-mono text-xs font-bold tracking-wider text-gray-600 uppercase">
              Weitere Visum- &amp; Passfoto-Tools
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

      <Footer />
    </>
  );
}
