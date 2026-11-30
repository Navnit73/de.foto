import Link from "next/link";
import { AlertTriangle, ArrowRight, CheckCircle2, ExternalLink } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import LandingHero from "@/components/LandingHero";
import Section from "@/components/Section";
import PhotoStudioUploader from "@/components/PhotoStudioUploader";
import FaqAccordion, { type FaqItem } from "@/components/widgets/FaqAccordion";
import UmtauschfristRechner from "@/components/widgets/UmtauschfristRechner";
import KrankenkassenTabs from "@/components/widgets/KrankenkassenTabs";
import QrEntscheidungsbaum from "@/components/widgets/QrEntscheidungsbaum";
import { getDocumentById } from "@/config/dach-documents";
import { EXAMPLE_PHOTOS } from "@/lib/example-photos";
import { LAST_REVIEWED, SITE_NAME } from "@/lib/site";

const DACH_DOC_PHOTOS: Record<string, { src: string; alt: string }> = {
  "fuehrerschein-de": EXAMPLE_PHOTOS.biometrisch,
  "internationaler-fuehrerschein-de": EXAMPLE_PHOTOS.kanada,
  "gesundheitskarte-de": EXAMPLE_PHOTOS.schweiz,
  "baby-passfoto": EXAMPLE_PHOTOS.baby,
  "schwerbehindertenausweis-de": EXAMPLE_PHOTOS.kanada,
  "bewerbungsfoto-de": EXAMPLE_PHOTOS.australien,
  "biometrisch-35x45": EXAMPLE_PHOTOS.biometrisch,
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

export type DachWidgetKind =
  | "umtauschfrist"
  | "krankenkassen"
  | "qr-entscheidung"
  | "baby-altersstufen"
  | "druck-sparen"
  | "none";

export interface DachDocumentPageConfig {
  path: string;
  breadcrumbLabel: string;
  primaryKeyword: string;
  seoTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  documentId: string;
  ctaLabel: string;
  widget: DachWidgetKind;
  legalBanner?: {
    type: "ok" | "hinweis";
    title: string;
    body: string;
  };
  checklistHeading: string;
  checklist: Array<{ title: string; detail: string }>;
  comparisonRows: Array<{ criterion: string; defoto: string; studio: string }>;
  faqs: FaqItem[];
  relatedLinks: Array<{ href: string; label: string; description: string }>;
}

const BABY_AGES = [
  {
    age: "Neugeborene & Säuglinge (0–12 Monate)",
    rule: "Liegende Aufnahme von oben auf glattem weißem Bettlaken. Mund darf leicht geöffnet sein; Augen nach Möglichkeit offen (Toleranz bei Neugeborenen).",
  },
  {
    age: "Kleinkinder (1–5 Jahre)",
    rule: "Blick Richtung Kamera; keine Spielzeuge, Schnuller oder stützende Hände von Eltern im Ausschnitt sichtbar.",
  },
  {
    age: "Kinder ab 6 Jahren",
    rule: "Es gelten weitgehend die regulären biometrischen Regeln: gerader Blick, geschlossener Mund, neutraler Ausdruck.",
  },
];

export default function DachDocumentView({ data }: { data: DachDocumentPageConfig }) {
  const doc = getDocumentById(data.documentId);
  const heroPhoto =
    data.path === "/digitales-passfoto"
      ? EXAMPLE_PHOTOS.biometrisch
      : DACH_DOC_PHOTOS[data.documentId] || EXAMPLE_PHOTOS.biometrisch;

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
          { name: "Foto zu Hause aufnehmen", text: "Mit dem Smartphone vor einer hellen Wand fotografieren – Tageslicht von vorn nutzen." },
          { name: "Automatische Norm-Kalibrierung", text: `${SITE_NAME} schneidet das Bild exakt auf ${doc.sizeLabel} (${doc.pixelLabel}) zu und entfernt den Hintergrund.` },
          { name: "Digital nutzen oder für ca. 0,29 € drucken", text: "Sofort-Download der Einzeldatei sowie des 10×15-cm-Druckbogens für dm, Rossmann, Müller oder DIN A4." },
        ]}
        breadcrumbs={[
          { name: "Startseite", path: "/" },
          { name: data.breadcrumbLabel, path: data.path },
        ]}
        citations={[doc.officialSourceUrl]}
        topic={data.primaryKeyword}
      />

      <Navbar ctaHref="#foto-studio" ctaText={data.ctaLabel} />

      <main id="main-content" className="flex-1">
        <LandingHero
          breadcrumbs={[
            { label: "Startseite", href: "/" },
            { label: data.breadcrumbLabel },
          ]}
          badgeText={`${doc.sizeLabel} · ${doc.pixelLabel}`}
          h1={formatSplitHeading(data.h1)}
          intro={data.intro}
          primaryCtaLabel={data.ctaLabel}
          secondaryCtaHref="#anforderungen"
          secondaryCtaLabel="Vorgaben & Checkliste"
          features={[
            "Kostenlose Vorschau vor Zahlung",
            "DSGVO- & nDSG-konform",
            "Inkl. 10×15-cm- & DIN-A4-Bogen",
          ]}
          imageSrc={heroPhoto.src}
          imageAlt={
            data.documentId === "baby-passfoto"
              ? heroPhoto.alt
              : `Biometrisches Foto-Beispiel für ${data.breadcrumbLabel} (${doc.sizeLabel}) vor weißem Hintergrund`
          }
          captionLeft={`${doc.sizeLabel} · ${doc.pixelLabel}`}
        />

        <Section
          id="foto-studio"
          eyebrow="Kostenloser Biometrie-Check"
          title={`${data.breadcrumbLabel} jetzt erstellen`}
          subtitle={`Automatischer Zuschnitt auf ${doc.sizeLabel} (${doc.pixelLabel}) inklusive freigestelltem Hintergrund und 10×15-cm-Druckbogen.`}
          className="scroll-mt-2 pt-8 sm:pt-10 lg:pt-12"
        >
          <div className="mx-auto max-w-3xl space-y-4">
            <PhotoStudioUploader initialDocumentId={data.documentId} ctaLabel={data.ctaLabel} />

            {data.legalBanner && (
              <div
                className={`flex items-start gap-3 rounded-2xl border p-4 text-sm ${
                  data.legalBanner.type === "ok"
                    ? "border-emerald-200 bg-emerald-50/70 text-black"
                    : "border-amber-300 bg-amber-50 text-amber-950"
                }`}
              >
                {data.legalBanner.type === "ok" ? (
                  <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-emerald-700" aria-hidden="true" />
                ) : (
                  <AlertTriangle className="mt-0.5 size-5 shrink-0 text-amber-700" aria-hidden="true" />
                )}
                <div>
                  <p className="font-bold">{data.legalBanner.title}</p>
                  <p className="mt-1 text-xs leading-relaxed sm:text-sm">{data.legalBanner.body}</p>
                </div>
              </div>
            )}

            <p className="text-center text-xs text-gray-600">
              <a
                href={doc.officialSourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-amber-700 underline-offset-4 hover:underline"
              >
                Offizielle Quelle prüfen: {doc.officialSourceName}
                <ExternalLink className="size-3" aria-hidden="true" />
                <span className="sr-only"> (öffnet in neuem Tab)</span>
              </a>
            </p>
          </div>
        </Section>

        {/* Spezial-Widget */}
        {data.widget !== "none" && (
          <section className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
            {data.widget === "umtauschfrist" && <UmtauschfristRechner />}
            {data.widget === "krankenkassen" && <KrankenkassenTabs />}
            {data.widget === "qr-entscheidung" && <QrEntscheidungsbaum />}
            {data.widget === "baby-altersstufen" && (
              <div className="rounded-2xl bg-white p-6 ring-1 ring-gray-200 sm:p-7">
                <p className="font-mono text-xs font-bold tracking-wider text-amber-700 uppercase">
                  Altersgerechte Fotoregeln
                </p>
                <h2 className="mt-1 text-xl font-bold text-black sm:text-2xl">
                  Worauf Behörden &amp; Portale je nach Kindesalter achten
                </h2>
                <div className="mt-5 grid gap-4 md:grid-cols-3">
                  {BABY_AGES.map((b) => (
                    <div
                      key={b.age}
                      className="rounded-2xl border border-gray-200 bg-gray-50 p-4"
                    >
                      <h3 className="text-sm font-bold text-black">{b.age}</h3>
                      <p className="mt-2 text-xs leading-relaxed text-gray-600 sm:text-sm">{b.rule}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
            {data.widget === "druck-sparen" && (
              <div className="rounded-2xl bg-white p-6 ring-1 ring-gray-200 sm:p-7">
                <p className="font-mono text-xs font-bold tracking-wider text-amber-700 uppercase">
                  Sofortdruck in jeder Drogerie
                </p>
                <h2 className="mt-1 text-xl font-bold text-black sm:text-2xl">
                  So drucken Sie Ihren 10×15-cm-Bogen in 2 Minuten für ca. 0,29 €
                </h2>
                <div className="mt-4 grid gap-4 sm:grid-cols-3">
                  {[
                    {
                      step: "1. Bogen herunterladen",
                      body: "Nach der Zahlung erhalten Sie das Einzelbild und den 10×15-cm-Druckbogen mit 4–6 Passbildern.",
                    },
                    {
                      step: "2. Am Fototerminal drucken",
                      body: "Bei dm, Rossmann, Müller, BIPA oder CEWE „Standardfoto 10×15 cm“ wählen (nicht die teure Passfoto-Taste).",
                    },
                    {
                      step: "3. Entlang der Marken schneiden",
                      body: "Das Ergebnis sind echte Laborabzüge auf glattem Fotopapier im exakten Format 35 × 45 mm.",
                    },
                  ].map((s) => (
                    <div key={s.step} className="rounded-2xl border border-gray-200 bg-gray-50 p-4">
                      <p className="font-bold text-black">{s.step}</p>
                      <p className="mt-1.5 text-xs leading-relaxed text-gray-600 sm:text-sm">{s.body}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </section>
        )}

        {/* Anforderungen & Studio-Vergleich */}
        <section id="anforderungen" className="scroll-mt-24 mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="min-w-0 rounded-2xl bg-white p-6 ring-1 ring-gray-200 sm:p-7">
              <h2 className="text-xl font-bold text-black sm:text-2xl">{data.checklistHeading}</h2>
              <ul className="mt-4 space-y-3.5">
                {data.checklist.map((item) => (
                  <li key={item.title} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-700" aria-hidden="true" />
                    <div>
                      <p className="text-sm font-bold text-black">{item.title}</p>
                      <p className="mt-0.5 text-xs leading-relaxed text-gray-600 sm:text-sm">{item.detail}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="min-w-0 rounded-2xl bg-gray-100 p-6 ring-1 ring-gray-200 sm:p-7">
              <h2 className="text-xl font-bold text-black sm:text-2xl">
                Online-Studio vs. lokaler Fotograf
              </h2>
              <div className="mt-4 overflow-x-auto rounded-2xl bg-white p-4 ring-1 ring-gray-200">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-gray-200 text-gray-600">
                      <th scope="col" className="py-2 pr-3 font-semibold">Kriterium</th>
                      <th scope="col" className="py-2 px-3 font-bold text-amber-700">{SITE_NAME}</th>
                      <th scope="col" className="py-2 pl-3 font-semibold">Fotostudio</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {data.comparisonRows.map((row) => (
                      <tr key={row.criterion}>
                        <td className="py-2.5 pr-3 font-medium text-black">{row.criterion}</td>
                        <td className="py-2.5 px-3 font-bold text-emerald-800">{row.defoto}</td>
                        <td className="py-2.5 pl-3 text-gray-600">{row.studio}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <div className="border-t border-gray-200 bg-gray-50 px-4 sm:px-6 lg:px-8">
          <FaqAccordion items={data.faqs} />
        </div>

        {/* Interne Verlinkung */}
        <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <p className="font-mono text-xs font-bold tracking-wider text-gray-600 uppercase">
            Weitere Tools &amp; Ratgeber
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
        </section>
      </main>

      <Footer />
    </>
  );
}
