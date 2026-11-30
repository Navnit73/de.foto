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
              <nav aria-label="Breadcrumb" className="mb-4 font-mono text-xs text-gray-600">
                <ol className="flex flex-wrap items-center gap-1.5">
                  <li><Link href="/" className="hover:text-black">Startseite</Link></li>
                  <li aria-hidden="true">/</li>
                  <li>Ratgeber</li>
                  <li aria-hidden="true">/</li>
                  <li aria-current="page" className="font-semibold text-black">{data.breadcrumbLabel}</li>
                </ol>
              </nav>

              <div className="flex flex-wrap items-center gap-3 font-mono text-xs text-gray-700">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1 font-semibold text-black ring-1 ring-gray-200">
                  <BookOpenCheck className="size-3.5 text-amber-700" aria-hidden="true" />
                  Geprüfter Behörden-Ratgeber
                </span>
                <span>Stand: {LAST_REVIEWED.label}</span>
                <span>· {data.readingTime}</span>
              </div>

              <h1 className="mt-4 text-3xl font-bold tracking-tight text-black sm:text-4xl lg:text-5xl lg:leading-[1.08]">
                {data.h1}
              </h1>
              <p className="mt-4 max-w-3xl text-base leading-relaxed font-medium text-gray-600 sm:text-lg">
                {data.intro}
              </p>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[260px_minmax(0,1fr)]">
            <aside className="hidden lg:block">
              <div className="sticky top-24 rounded-2xl bg-white p-5 ring-1 ring-gray-200">
                <p className="font-mono text-xs font-bold tracking-wider text-gray-600 uppercase">
                  Inhaltsverzeichnis
                </p>
                <nav aria-label="Inhaltsverzeichnis" className="mt-3 space-y-2 text-sm">
                  {data.sections.map((s) => (
                    <a
                      key={s.id}
                      href={`#${s.id}`}
                      className="block leading-snug text-gray-600 transition-colors hover:text-amber-700"
                    >
                      {s.heading}
                    </a>
                  ))}
                  <a href="#faq" className="block text-gray-600 hover:text-amber-700">
                    Häufige Fragen
                  </a>
                </nav>
                <div className="mt-5 border-t border-gray-200 pt-4">
                  <Link
                    href={data.ctaBanner.href}
                    className="inline-flex min-h-11 w-full items-center justify-center gap-1.5 rounded-xl bg-amber-400 px-4 py-2.5 text-xs font-bold text-black transition-colors hover:bg-amber-500 active:bg-amber-500"
                  >
                    {data.ctaBanner.buttonLabel}
                    <ArrowRight className="size-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </aside>

            <article className="min-w-0 space-y-8">
              {data.widget === "qr-baum" && <QrEntscheidungsbaum />}
              {data.widget === "druck-studio" && <DachPrintStudio allowCustomUpload />}

              {data.sections.map((sec) => (
                <section
                  key={sec.id}
                  id={sec.id}
                  className="scroll-mt-24 rounded-2xl bg-white p-6 ring-1 ring-gray-200 sm:p-8"
                >
                  <h2 className="text-xl font-bold tracking-tight text-black sm:text-2xl">
                    {sec.heading}
                  </h2>
                  <div className="mt-3 space-y-3 text-sm leading-relaxed text-gray-700 sm:text-base">
                    {sec.paragraphs.map((p) => (
                      <p key={p}>{p}</p>
                    ))}
                  </div>
                  {sec.bullets && (
                    <ul className="mt-4 space-y-2 text-sm text-black">
                      {sec.bullets.map((b) => (
                        <li key={b} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-700" aria-hidden="true" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}

              {data.comparisonTable && (
                <section className="rounded-2xl bg-white p-6 ring-1 ring-gray-200 sm:p-8">
                  <h2 className="text-xl font-bold text-black">{data.comparisonTable.caption}</h2>
                  <div className="mt-4 overflow-x-auto">
                    <table className="w-full text-left text-xs sm:text-sm">
                      <thead>
                        <tr className="border-b border-gray-200 text-gray-600">
                          {data.comparisonTable.headers.map((h) => (
                            <th key={h} scope="col" className="py-2.5 pr-4 font-bold">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-100">
                        {data.comparisonTable.rows.map((r, i) => (
                          <tr key={i}>
                            {r.map((cell, ci) => (
                              <td
                                key={ci}
                                className={`py-2.5 pr-4 ${
                                  ci === 0 ? "font-semibold text-black" : "font-mono text-xs text-gray-600 sm:text-sm"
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
                  <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-6">
                    <p className="font-mono text-xs font-bold text-emerald-900 uppercase">Erlaubt / Empfohlen</p>
                    <ul className="mt-3 space-y-2 text-sm text-black">
                      {data.dosAndDonts.dos.map((d) => (
                        <li key={d} className="flex items-start gap-2">
                          <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-emerald-700" aria-hidden="true" />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div className="rounded-2xl border border-amber-300 bg-amber-50 p-6">
                    <p className="font-mono text-xs font-bold text-amber-950 uppercase">Häufige Ablehnungsgründe</p>
                    <ul className="mt-3 space-y-2 text-sm text-black">
                      {data.dosAndDonts.donts.map((d) => (
                        <li key={d} className="flex items-start gap-2">
                          <XCircle className="mt-0.5 size-4 shrink-0 text-red-700" aria-hidden="true" />
                          <span>{d}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              <div className="rounded-2xl bg-white p-5 ring-1 ring-gray-200">
                <p className="font-mono text-xs font-bold text-gray-600 uppercase">
                  Verwendete offizielle Quellen
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {data.sources.map((src) => (
                    <a
                      key={src.url}
                      href={src.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-10 items-center gap-1 rounded-full border border-gray-200 bg-gray-50 px-3.5 py-1.5 text-xs font-semibold text-black hover:border-amber-400 hover:bg-amber-50 hover:text-amber-800"
                    >
                      {src.name}
                      <ExternalLink className="size-3" aria-hidden="true" />
                      <span className="sr-only"> (öffnet in neuem Tab)</span>
                    </a>
                  ))}
                </div>
              </div>

              <div className="rounded-3xl bg-black p-6 text-white sm:p-8">
                <h2 className="text-xl font-bold sm:text-2xl">{data.ctaBanner.heading}</h2>
                <p className="mt-2 text-sm leading-relaxed text-gray-300">{data.ctaBanner.body}</p>
                <Link
                  href={data.ctaBanner.href}
                  className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-xl bg-amber-400 px-6 py-3 text-sm font-semibold text-black transition-colors hover:bg-amber-500 active:bg-amber-500"
                >
                  {data.ctaBanner.buttonLabel}
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          </div>
        </section>

        <div className="border-t border-gray-200 bg-gray-50 px-4 sm:px-6 lg:px-8">
          <FaqAccordion items={data.faqs} />
        </div>

        <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
          <p className="font-mono text-xs font-bold tracking-wider text-gray-600 uppercase">
            Weiterführende Seiten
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
