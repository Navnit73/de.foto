import Link from "next/link";
import { AlertTriangle, ArrowRight, CheckCircle2, ExternalLink, MapPin, Printer } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import PhotoStudioUploader from "@/components/PhotoStudioUploader";
import FaqAccordion, { type FaqItem } from "@/components/widgets/FaqAccordion";
import { getDocumentById } from "@/config/dach-documents";
import { LAST_REVIEWED } from "@/lib/site";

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
          { name: "Automatische Kalibrierung", text: `Zuschnitt auf ${doc.sizeLabel} (${doc.pixelLabel}) gemäss offiziellen Vorgaben.` },
          { name: "Sofort laden oder drucken", text: "Digitale Datei und 10×15 cm Druckbogen direkt speichern." },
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
                  <MapPin className="size-3.5 text-cta" aria-hidden="true" />
                  {data.country === "CH" ? "Schweiz · Preise in CHF" : "Österreich · PassG-DV konform"}
                </span>

                <p className="mt-4 text-base leading-relaxed font-medium text-ink sm:text-lg">{data.intro}</p>

                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-2xl bg-surface p-4">
                    <p className="flex items-center gap-1.5 text-xs font-bold text-ok uppercase">
                      <CheckCircle2 className="size-4" aria-hidden="true" />
                      Selbst erstellbar
                    </p>
                    <ul className="mt-2 space-y-1 text-xs font-medium text-ink sm:text-sm">
                      {data.allowedDocs.map((d) => (
                        <li key={d}>• {d}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-2xl border border-amber-300 bg-cta-soft p-4">
                    <p className="flex items-center gap-1.5 text-xs font-bold text-cta-soft-ink uppercase">
                      <AlertTriangle className="size-4 text-cta" aria-hidden="true" />
                      Vor Ort beim Amt
                    </p>
                    <ul className="mt-2 space-y-1 text-xs font-medium text-cta-soft-ink sm:text-sm">
                      {data.excludedDocs.map((d) => (
                        <li key={d}>• {d}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <div>
                <PhotoStudioUploader
                  initialDocumentId={data.documentId}
                  ctaLabel={data.ctaLabel}
                  swissSpelling={data.swissSpelling}
                />
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-[24px] border border-line bg-surface p-6 sm:p-7">
              <p className="font-mono text-xs font-bold text-cta uppercase">{data.authorityName}</p>
              <h2 className="mt-1 text-xl font-extrabold text-ink">
                Offizielle Richtlinien &amp; Hintergrund
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate">{data.authoritySummary}</p>
              <a
                href={doc.officialSourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-cta hover:underline"
              >
                {doc.officialSourceName}
                <ExternalLink className="size-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="rounded-[24px] border border-line bg-sage p-6 sm:p-7">
              <p className="flex items-center gap-1.5 font-mono text-xs font-bold text-ink uppercase">
                <Printer className="size-4 text-cta" aria-hidden="true" />
                Lokale Druckmöglichkeiten (10×15 cm Bogen)
              </p>
              <h2 className="mt-1 text-xl font-extrabold text-ink">
                {data.swissSpelling
                  ? "Sofort ausdrucken oder direkt hochladen"
                  : "Sofort in der Filiale ausdrucken"}
              </h2>
              <ul className="mt-3 space-y-2 text-sm text-ink">
                {data.printStores.map((store) => (
                  <li key={store} className="flex items-start gap-2">
                    <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-ok" aria-hidden="true" />
                    <span>{store}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <div className="border-t border-line bg-surface px-4 sm:px-6 lg:px-8">
          <FaqAccordion items={data.faqs} />
        </div>

        <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <p className="font-mono text-xs font-bold tracking-wider text-slate uppercase">
            Verwandte Dokumente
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

      <Footer priceText={data.priceText} swissSpelling={data.swissSpelling} />
    </>
  );
}
