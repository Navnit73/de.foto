import Link from "next/link";
import { AlertCircle, ArrowRight, CheckCircle2, ExternalLink, FileWarning, Globe2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import PhotoStudioUploader from "@/components/PhotoStudioUploader";
import FaqAccordion, { type FaqItem } from "@/components/widgets/FaqAccordion";
import { getDocumentById } from "@/config/dach-documents";
import { LAST_REVIEWED } from "@/lib/site";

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
          { name: "Kostenlos prüfen & laden", text: "Vorschau kostenlos kontrollieren und fertige JPEG-Datei samt 10×15 cm Druckbogen speichern." },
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
        {/* Hero im icao-Stil */}
        <section className="mx-auto max-w-7xl px-4 pt-24 pb-10 sm:px-6 sm:pt-32 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-1.5 font-mono text-xs text-gray-500">
            <Link href="/" className="hover:text-black">Startseite</Link>
            <span>/</span>
            <Link href="/visum-foto" className="hover:text-black">Visum-Foto</Link>
            <span>/</span>
            <span className="font-semibold text-black">{data.countryName}</span>
          </nav>

          <h1 className="text-[clamp(2rem,4.6vw,3.2rem)] leading-[1.08] font-bold tracking-tight text-black">
            {data.h1}
          </h1>

          <div className="relative mt-6 overflow-hidden rounded-3xl bg-gray-100 p-5 sm:p-8 lg:p-10">
            <div className="bg-dots pointer-events-none absolute inset-0" aria-hidden="true" />
            <div className="relative z-10 grid items-start gap-8 lg:grid-cols-[1.02fr_1fr] lg:gap-10">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-surface px-3 py-1 font-mono text-xs font-bold text-ink">
                  <Globe2 className="size-3.5 text-cta" aria-hidden="true" />
                  {data.portalName} · Stand {LAST_REVIEWED.label}
                </span>

                <p className="mt-4 text-base leading-relaxed font-medium text-ink sm:text-lg">{data.intro}</p>

                {/* Kompaktes Portal-Datenblatt */}
                <div className="mt-6 rounded-2xl border border-white/60 bg-surface p-4 sm:p-5">
                  <p className="mb-2.5 font-mono text-[11px] font-bold tracking-wider text-cta uppercase">
                    Offizielle Portal-Spezifikation
                  </p>
                  <dl className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-xs sm:text-sm">
                    {data.requirements.map((req) => (
                      <div key={req.label} className="border-t border-line/70 pt-2">
                        <dt className="text-[11px] font-medium text-slate">{req.label}</dt>
                        <dd className="font-mono font-semibold text-ink">{req.value}</dd>
                      </div>
                    ))}
                  </dl>
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3 text-xs">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-ok">
                      <CheckCircle2 className="size-3.5" aria-hidden="true" />
                      Vorgaben durch automatische Prüfung abgedeckt
                    </span>
                    <a
                      href={doc.officialSourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-bold text-cta hover:underline"
                    >
                      {doc.officialSourceName}
                      <ExternalLink className="size-3" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>

              <div>
                <PhotoStudioUploader
                  initialDocumentId={data.documentId}
                  variantOptions={data.variantOptions}
                  ctaLabel={`${data.countryName}-Foto kostenlos prüfen`}
                />
              </div>
            </div>
          </div>
        </section>

        {/* Typische Portal-Ablehnungsgründe & Lösung */}
        <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="grid gap-6 lg:grid-cols-[1.15fr_1fr]">
            <div className="rounded-[24px] border border-line bg-surface p-6 sm:p-7">
              <div className="flex items-center gap-2 font-mono text-xs font-bold text-cta uppercase">
                <FileWarning className="size-4" aria-hidden="true" />
                Typische Upload-Fehler im {data.portalName}
              </div>
              <h2 className="mt-1 text-xl font-extrabold text-ink sm:text-2xl">
                Warum selbst zugeschnittene Fotos oft abgelehnt werden
              </h2>
              <div className="mt-5 space-y-3">
                {data.portalErrors.map((err) => (
                  <div key={err.errorText} className="rounded-2xl border border-line bg-canvas p-4">
                    <p className="flex items-start gap-2 font-mono text-xs font-bold text-cta sm:text-sm">
                      <AlertCircle className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                      {err.errorText}
                    </p>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate">{err.fix}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[24px] border border-line bg-sage p-6 sm:p-7">
              <h2 className="text-xl font-extrabold text-ink sm:text-2xl">
                Besondere Regeln für {data.countryName}
              </h2>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-ink">
                {data.notes.map((n) => (
                  <li key={n} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-ok" aria-hidden="true" />
                    <span>{n}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-6 rounded-2xl bg-surface p-4">
                <p className="text-sm font-bold text-ink">
                  Digitaldatei + 10×15 cm Druckbogen in einem Paket
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate">
                  Falls Ihr Visum einen zusätzlichen Papierabzug erfordert, erhalten Sie den passenden 300-DPI-Bogen direkt ohne Aufpreis mit.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <div className="border-t border-line bg-surface px-4 sm:px-6 lg:px-8">
          <FaqAccordion heading={`Häufige Fragen zum ${data.countryName}-Visumfoto`} items={data.faqs} />
        </div>

        {/* Weiterführende Links */}
        <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <p className="font-mono text-xs font-bold tracking-wider text-slate uppercase">
            Weitere Visum- &amp; Passfoto-Tools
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
