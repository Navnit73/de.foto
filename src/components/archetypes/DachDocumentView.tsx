import Link from "next/link";
import { AlertTriangle, ArrowRight, CheckCircle2, ExternalLink, Printer, ShieldCheck } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import PhotoStudioUploader from "@/components/PhotoStudioUploader";
import FaqAccordion, { type FaqItem } from "@/components/widgets/FaqAccordion";
import UmtauschfristRechner from "@/components/widgets/UmtauschfristRechner";
import KrankenkassenTabs from "@/components/widgets/KrankenkassenTabs";
import QrEntscheidungsbaum from "@/components/widgets/QrEntscheidungsbaum";
import { getDocumentById } from "@/config/dach-documents";
import { LAST_REVIEWED } from "@/lib/site";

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
          { name: "Foto zu Hause aufnehmen", text: "Mit dem Smartphone vor einer hellen Wand fotografieren — Tageslicht von vorn nutzen." },
          { name: "Automatische Norm-Kalibrierung", text: `Unser Studio schneidet das Bild exakt auf ${doc.sizeLabel} (${doc.pixelLabel}) zu und entfernt den Hintergrund.` },
          { name: "Digital nutzen oder für ~0,29 € drucken", text: "Sofort-Download der Einzeldatei sowie des 10×15 cm Druckbogens für dm, Rossmann, Müller oder A4." },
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
        {/* Hero im icao-Stil */}
        <section className="mx-auto max-w-7xl px-4 pt-24 pb-10 sm:px-6 sm:pt-32 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-1.5 font-mono text-xs text-gray-500">
            <Link href="/" className="hover:text-black">Startseite</Link>
            <span>/</span>
            <span className="font-semibold text-black">{data.breadcrumbLabel}</span>
          </nav>

          <h1 className="text-[clamp(2rem,4.6vw,3.2rem)] leading-[1.08] font-bold tracking-tight text-black">
            {data.h1}
          </h1>

          <div className="relative mt-6 overflow-hidden rounded-3xl bg-gray-100 p-5 sm:p-8 lg:p-10">
            <div className="bg-dots pointer-events-none absolute inset-0" aria-hidden="true" />
            <div className="relative z-10 grid items-start gap-8 lg:grid-cols-[1.02fr_1fr] lg:gap-10">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-surface px-3 py-1 font-mono text-xs font-bold text-ink">
                  {doc.sizeLabel} · {doc.pixelLabel}
                </span>

                <p className="mt-4 text-base leading-relaxed font-medium text-ink sm:text-lg">{data.intro}</p>

                {data.legalBanner && (
                  <div
                    className={`mt-6 flex items-start gap-3 rounded-2xl border p-4 text-sm ${
                      data.legalBanner.type === "ok"
                        ? "border-emerald-200 bg-surface text-ink"
                        : "border-amber-300 bg-cta-soft text-cta-soft-ink"
                    }`}
                  >
                    {data.legalBanner.type === "ok" ? (
                      <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-ok" aria-hidden="true" />
                    ) : (
                      <AlertTriangle className="mt-0.5 size-5 shrink-0 text-cta" aria-hidden="true" />
                    )}
                    <div>
                      <p className="font-bold">{data.legalBanner.title}</p>
                      <p className="mt-1 text-xs leading-relaxed sm:text-sm">{data.legalBanner.body}</p>
                    </div>
                  </div>
                )}

                <div className="mt-5 flex flex-wrap items-center gap-4 text-xs text-ink">
                  <span className="inline-flex items-center gap-1.5 font-semibold">
                    <ShieldCheck className="size-4 text-cta" aria-hidden="true" />
                    Kostenlose Vorschau vor Zahlung
                  </span>
                  <span className="inline-flex items-center gap-1.5 font-semibold">
                    <Printer className="size-4 text-cta" aria-hidden="true" />
                    Inkl. 10×15 cm &amp; DIN A4 Druckbogen
                  </span>
                  <a
                    href={doc.officialSourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-bold text-cta hover:underline"
                  >
                    Quelle: {doc.officialSourceName}
                    <ExternalLink className="size-3" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div>
                <PhotoStudioUploader initialDocumentId={data.documentId} ctaLabel={data.ctaLabel} />
              </div>
            </div>
          </div>
        </section>

        {/* Spezial-Widget */}
        {data.widget !== "none" && (
          <section className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
            {data.widget === "umtauschfrist" && <UmtauschfristRechner />}
            {data.widget === "krankenkassen" && <KrankenkassenTabs />}
            {data.widget === "qr-entscheidung" && <QrEntscheidungsbaum />}
            {data.widget === "baby-altersstufen" && (
              <div className="rounded-[24px] border border-line bg-surface p-6 sm:p-7">
                <p className="font-mono text-xs font-bold tracking-wider text-cta uppercase">
                  Altersgerechte Fotoregeln
                </p>
                <h2 className="mt-1 text-xl font-extrabold text-ink sm:text-2xl">
                  Worauf Behörden &amp; Portale je nach Kindesalter achten
                </h2>
                <div className="mt-5 grid gap-4 md:grid-cols-3">
                  {BABY_AGES.map((b, i) => (
                    <div
                      key={b.age}
                      className={`rounded-2xl border border-line p-4 ${
                        i === 0 ? "bg-lavender/50" : i === 1 ? "bg-canvas" : "bg-sage/60"
                      }`}
                    >
                      <h3 className="text-sm font-bold text-ink">{b.age}</h3>
                      <p className="mt-2 text-xs leading-relaxed text-slate sm:text-sm">{b.rule}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
            {data.widget === "druck-sparen" && (
              <div className="rounded-[24px] border border-line bg-surface p-6 sm:p-7">
                <p className="font-mono text-xs font-bold tracking-wider text-cta uppercase">
                  Sofortdruck in jeder Drogerie
                </p>
                <h2 className="mt-1 text-xl font-extrabold text-ink sm:text-2xl">
                  So drucken Sie Ihren 10×15 cm Bogen in 2 Minuten für ca. 0,29 €
                </h2>
                <div className="mt-4 grid gap-4 sm:grid-cols-3">
                  {[
                    {
                      step: "1. Bogen herunterladen",
                      body: "Nach der Zahlung erhalten Sie das Einzelbild und den 10×15 cm Druckbogen mit 4–6 Passbildern.",
                      bg: "bg-lavender/50",
                    },
                    {
                      step: "2. Am Foto-Terminal drucken",
                      body: "Bei dm, Rossmann, Müller, BIPA oder CEWE „Standardfoto 10×15 cm“ wählen (nicht die teure Passfoto-Taste!).",
                      bg: "bg-canvas",
                    },
                    {
                      step: "3. Entlang der Marken schneiden",
                      body: "Das Ergebnis sind echte Laborabzüge auf glattem Fotopapier im exakten 35×45 mm Maß.",
                      bg: "bg-sage/60",
                    },
                  ].map((s) => (
                    <div key={s.step} className={`rounded-2xl border border-line p-4 ${s.bg}`}>
                      <p className="font-bold text-ink">{s.step}</p>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate sm:text-sm">{s.body}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </section>
        )}

        {/* Anforderungen & Studio-Vergleich */}
        <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="rounded-[24px] border border-line bg-surface p-6 sm:p-7">
              <h2 className="text-xl font-extrabold text-ink sm:text-2xl">{data.checklistHeading}</h2>
              <ul className="mt-4 space-y-3.5">
                {data.checklist.map((item) => (
                  <li key={item.title} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-ok" aria-hidden="true" />
                    <div>
                      <p className="text-sm font-bold text-ink">{item.title}</p>
                      <p className="mt-0.5 text-xs leading-relaxed text-slate sm:text-sm">{item.detail}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[24px] border border-line bg-sage/60 p-6 sm:p-7">
              <h2 className="text-xl font-extrabold text-ink sm:text-2xl">
                Online-Studio vs. lokaler Fotograf
              </h2>
              <div className="mt-4 overflow-x-auto rounded-2xl bg-surface p-4">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead>
                    <tr className="border-b border-line text-slate">
                      <th className="py-2 pr-3 font-semibold">Kriterium</th>
                      <th className="py-2 px-3 font-bold text-cta">de.foto</th>
                      <th className="py-2 pl-3 font-semibold">Fotostudio</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line">
                    {data.comparisonRows.map((row) => (
                      <tr key={row.criterion}>
                        <td className="py-2.5 pr-3 font-medium text-ink">{row.criterion}</td>
                        <td className="py-2.5 px-3 font-bold text-ok">{row.defoto}</td>
                        <td className="py-2.5 pl-3 text-slate">{row.studio}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <div className="border-t border-line bg-surface px-4 sm:px-6 lg:px-8">
          <FaqAccordion items={data.faqs} />
        </div>

        {/* Interne Verlinkung */}
        <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <p className="font-mono text-xs font-bold tracking-wider text-slate uppercase">
            Passende Zusatz-Tools &amp; Ratgeber
          </p>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {data.relatedLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="group rounded-2xl border border-line bg-surface p-4 transition-colors hover:border-cta"
              >
                <span className="flex items-center justify-between font-bold text-ink group-hover:text-cta">
                  {l.label}
                  <ArrowRight className="size-4" aria-hidden="true" />
                </span>
                <span className="mt-1 block text-xs leading-relaxed text-slate">{l.description}</span>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
