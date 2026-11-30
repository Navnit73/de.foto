import Link from "next/link";
import { ArrowRight, BookOpenCheck, CheckCircle2, ExternalLink, XCircle } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import FaqAccordion, { type FaqItem } from "@/components/widgets/FaqAccordion";
import QrEntscheidungsbaum from "@/components/widgets/QrEntscheidungsbaum";
import DachPrintStudio from "@/components/DachPrintStudio";
import { LAST_REVIEWED } from "@/lib/site";

export interface GuideSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface GuidePageConfig {
  path: string;
  breadcrumbLabel: string;
  primaryKeyword: string;
  seoTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  readingTime: string;
  widget?: "qr-baum" | "druck-studio" | "none";
  sections: GuideSection[];
  comparisonTable?: {
    caption: string;
    headers: string[];
    rows: string[][];
  };
  dosAndDonts?: {
    dos: string[];
    donts: string[];
  };
  sources: Array<{ name: string; url: string }>;
  faqs: FaqItem[];
  ctaBanner: {
    heading: string;
    body: string;
    href: string;
    buttonLabel: string;
  };
  relatedLinks: Array<{ href: string; label: string; description: string }>;
}

export default function GuideArticleView({ data }: { data: GuidePageConfig }) {
  return (
    <>
      <JsonLd
        pagePath={data.path}
        pageName={data.seoTitle}
        description={data.metaDescription}
        dateModified={LAST_REVIEWED.iso}
        faqItems={data.faqs}
        includeAppOffer={false}
        breadcrumbs={[
          { name: "Startseite", path: "/" },
          { name: "Ratgeber", path: "/ratgeber/passbild-groesse" },
          { name: data.breadcrumbLabel, path: data.path },
        ]}
        citations={data.sources.map((s) => s.url)}
        topic={data.primaryKeyword}
      />

      <Navbar ctaHref={data.ctaBanner.href} ctaText="Zum Studio" />

      <main id="main-content" className="flex-1">
        <section className="mx-auto max-w-6xl px-4 pt-24 pb-6 sm:px-6 sm:pt-32 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-gray-100 p-6 sm:p-10">
            <div className="bg-dots pointer-events-none absolute inset-0" aria-hidden="true" />
            <div className="relative z-10">
            <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-1.5 font-mono text-xs text-slate">
              <Link href="/" className="hover:text-ink">Startseite</Link>
              <span>/</span>
              <span>Ratgeber</span>
              <span>/</span>
              <span className="font-semibold text-ink">{data.breadcrumbLabel}</span>
            </nav>

            <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-ink">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-surface px-3 py-1 font-bold">
                <BookOpenCheck className="size-3.5 text-cta" aria-hidden="true" />
                Geprüfter Behörden-Ratgeber
              </span>
              <span>Stand: {LAST_REVIEWED.label}</span>
              <span>· {data.readingTime}</span>
            </div>

            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-ink sm:text-4xl lg:text-5xl lg:leading-[1.08]">
              {data.h1}
            </h1>
            <p className="mt-4 max-w-3xl text-base leading-relaxed font-medium text-gray-600 sm:text-lg">
              {data.intro}
            </p>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[260px_1fr]">
            <aside className="hidden lg:block">
              <div className="sticky top-24 rounded-3xl border border-line bg-surface p-5">
                <p className="font-mono text-xs font-bold tracking-wider text-slate uppercase">
                  Inhaltsverzeichnis
                </p>
                <nav aria-label="Inhaltsverzeichnis" className="mt-3 space-y-2 text-sm">
                  {data.sections.map((s) => (
                    <a
                      key={s.id}
                      href={`#${s.id}`}
                      className="block leading-snug text-slate transition-colors hover:text-cta"
                    >
                      {s.heading}
                    </a>
                  ))}
                  <a href="#faq" className="block text-slate hover:text-cta">
                    Häufige Fragen
                  </a>
                </nav>
                <div className="mt-5 border-t border-line pt-4">
                  <Link
                    href={data.ctaBanner.href}
                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-cta px-4 py-2.5 text-xs font-bold text-cta-ink hover:bg-cta-hover"
                  >
                    {data.ctaBanner.buttonLabel}
                    <ArrowRight className="size-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </aside>

            <article className="space-y-8">
              {data.widget === "qr-baum" && <QrEntscheidungsbaum />}
              {data.widget === "druck-studio" && <DachPrintStudio allowCustomUpload />}

              {data.sections.map((sec) => (
                <section
                  key={sec.id}
                  id={sec.id}
                  className="scroll-mt-24 rounded-3xl border border-line bg-surface p-6 sm:p-8"
                >
                  <h2 className="text-xl font-extrabold tracking-tight text-ink sm:text-2xl">
                    {sec.heading}
                  </h2>
                  <div className="mt-3 space-y-3 text-sm leading-relaxed text-slate sm:text-base">
                    {sec.paragraphs.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                  {sec.bullets && (
                    <ul className="mt-4 space-y-2 text-sm text-ink">
                      {sec.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-ok" aria-hidden="true" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}

              {data.comparisonTable && (
                <section className="rounded-3xl border border-line bg-surface p-6 sm:p-8">
                  <h2 className="text-xl font-extrabold text-ink">{data.comparisonTable.caption}</h2>
                  <div className="mt-4 overflow-x-auto">
                    <table className="w-full text-left text-xs sm:text-sm">
                      <thead>
                        <tr className="border-b border-line text-slate">
                          {data.comparisonTable.headers.map((h) => (
                            <th key={h} className="py-2.5 pr-4 font-bold">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-line">
                        {data.comparisonTable.rows.map((r, i) => (
                          <tr key={i}>
                            {r.map((cell, ci) => (
                              <td
                                key={ci}
                                className={`py-2.5 pr-4 ${
                                  ci === 0 ? "font-semibold text-ink" : "font-mono text-xs text-slate sm:text-sm"
                                }`}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>
              )}

              {data.dosAndDonts && (
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="rounded-3xl border border-line bg-sage p-6">
                    <p className="font-mono text-xs font-bold text-ok uppercase">Erlaubt / Empfohlen</p>
                    <ul className="mt-3 space-y-2 text-sm text-ink">
                      {data.dosAndDonts.dos.map((d) => (
                        <li key={d} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-ok" aria-hidden="true" />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-3xl border border-line bg-blush p-6">
                    <p className="font-mono text-xs font-bold text-cta uppercase">Häufige Ablehnungsgründe</p>
                    <ul className="mt-3 space-y-2 text-sm text-ink">
                      {data.dosAndDonts.donts.map((d) => (
                        <li key={d} className="flex items-start gap-2">
                          <XCircle className="mt-0.5 size-4 shrink-0 text-cta" aria-hidden="true" />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              <div className="rounded-3xl border border-line bg-surface p-5">
                <p className="font-mono text-xs font-bold text-slate uppercase">
                  Verwendete offizielle Quellen (E-E-A-T)
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {data.sources.map((src) => (
                    <a
                      key={src.url}
                      href={src.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-full border border-line bg-canvas px-3.5 py-1.5 text-xs font-semibold text-ink hover:border-cta hover:text-cta"
                    >
                      {src.name}
                      <ExternalLink className="size-3" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>

              <div className="rounded-[28px] bg-ink p-6 text-white sm:p-8">
                <h2 className="text-xl font-extrabold sm:text-2xl">{data.ctaBanner.heading}</h2>
                <p className="mt-2 text-sm leading-relaxed text-gray-300">{data.ctaBanner.body}</p>
                <Link
                  href={data.ctaBanner.href}
                  className="mt-5 inline-flex items-center gap-2 rounded-full bg-cta px-6 py-3 text-sm font-bold text-cta-ink hover:bg-cta-hover"
                >
                  {data.ctaBanner.buttonLabel}
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          </div>
        </section>

        <div className="border-t border-line bg-surface px-4 sm:px-6 lg:px-8">
          <FaqAccordion items={data.faqs} />
        </div>

        <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
          <p className="font-mono text-xs font-bold tracking-wider text-slate uppercase">
            Weiterführende Seiten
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
