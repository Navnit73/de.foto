import type { Metadata } from "next";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowDown,
  ArrowRight,
  BookOpenCheck,
  Check,
  Clock,
  Globe2,
  Lock,
  Plus,
  Printer,
  ShieldCheck,
  X,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import JsonLd from "@/components/JsonLd";
import Section, { AnswerBox, InfoTable } from "@/components/Section";
import HomeDocumentSelector from "@/components/widgets/HomeDocumentSelector";
import BehoerdenAmpel from "@/components/widgets/BehoerdenAmpel";
import { LAST_REVIEWED, SITE_NAME } from "@/lib/site";

const PAGE_TITLE = "Passfoto online erstellen — Führerschein, Visum, eGK & DACH (2026)";
const PAGE_DESCRIPTION =
  "Biometrisches Passfoto, Führerschein-Foto, UK ETA, USA-Visum & Gesundheitskarte online erstellen. Kostenlose Prüfung und Vorschau für Deutschland, Österreich und die Schweiz.";

export const metadata: Metadata = {
  title: { absolute: PAGE_TITLE },
  description: PAGE_DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "de_DE",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
  },
};

const REQUIREMENTS = [
  ["Kopfgröße", "Das Gesicht (Kinn bis Scheitel) füllt ca. 70–80 % der Bildhöhe (32–36 mm).", "Automatische Skalierung auf das exakte Zielverhältnis."],
  ["Kopfhaltung", "Frontal zur Kamera, weder geneigt noch gedreht, Blick direkt in die Linse.", "Die Augenlinie wird waagerecht zentriert; schiefe Aufnahmen werden markiert."],
  ["Hintergrund", "Einfarbig, hell und schattenfrei (Weiß oder neutrales Hellgrau).", "Der Raumhintergrund wird sauber freigestellt und ersetzt."],
  ["Ausdruck", "Neutraler Gesichtsausdruck, Mund geschlossen, beide Augen geöffnet.", "Bitte ohne Lächeln aufnehmen – der Ausdruck lässt sich nicht ändern."],
  ["Brille", "Möglichst ohne Brille; USA & Indien verbieten Brillen bei Visa strikt.", "Ohne Brille aufnehmen, um Reflexionen sicher zu vermeiden."],
  ["Beleuchtung", "Gleichmäßiges Tageslicht im Gesicht, keine harten Schlagschatten.", "Kontrast und Ausleuchtung werden natürlich optimiert."],
  ["Kopfbedeckung", "Nur aus religiösen oder medizinischen Gründen (Gesicht komplett frei).", "Zulässig, solange Kinn bis Stirn vollständig sichtbar bleiben."],
  ["Aktualität", "Maximal 6 Monate alt (für UK ETA maximal 1 Monat, nicht aus altem Pass).", "Immer eine aktuelle Aufnahme von heute verwenden."],
  ["Datei & Druck", "Digital exakt nach Portal (z. B. 600 × 600 px) oder 10×15-cm-Fotopapier.", "Export als kalibriertes JPEG + 300-DPI-Bogen (10 × 15 cm & DIN A4)."],
];

const PHOTO_SIZES = [
  ["Führerschein & Int. Führerschein (DE)", "35 × 45 mm", "413 × 531 px JPEG + 10×15-cm-Bogen"],
  ["Gesundheitskarte eGK (TK, AOK, Barmer)", "35 × 45 mm (Hochformat)", "413 × 531 px JPEG, ≤ 5 MB"],
  ["Österreich (Pass, Personalausweis, Führerschein)", "35 × 45 mm", "413 × 531 px (hellgrau / hell), 10 × 15 cm"],
  ["Schweiz (Führerausweis & SBB SwissPass)", "35 × 45 mm", "413 × 531 px / SwissPass 600 × 768 px"],
  ["UK ETA & Großbritannien-Visum", "35 × 45 mm", "mind. 600 × 750 px, 50 KB – 6 MB"],
  ["USA-Visum (DS-160) & DV-Lottery", "51 × 51 mm (2 × 2 Zoll)", "600 × 600 px (1:1), ≤ 240 KB"],
  ["Indien e-Visum / Botschaftsvisum", "51 × 51 mm / 35 × 45 mm", "600 × 600 px (≤ 300 KB) / 630 × 810 px"],
  ["China-Visum (COVA-Portal)", "33 × 48 mm", "420 × 560 px, exakt 40 – 120 KB"],
  ["Russland e-Visum & Saudi-Arabien e-Visum", "35 × 45 mm / 1:1", "450 × 600 px / Saudi-Arabien exakt 200 × 200 px"],
  ["Neuseeland NZeTA / Japan / Türkei", "35×45 / 45×45 / 50×60 mm", "900 × 1200 px / 531 × 531 px / 591 × 709 px"],
];

const HOW_TO_STEPS = [
  {
    name: "Foto bei Tageslicht aufnehmen",
    text: "Stellen Sie sich ca. 1–1,5 m vor das Smartphone in gleichmäßiges Tageslicht. Blick gerade in die Linse, neutraler Ausdruck, ohne Brille.",
  },
  {
    name: "Dokument oder Visum wählen",
    text: "Wählen Sie Ihr Zielformat – z. B. Führerschein, UK ETA, USA-Visum, Krankenkasse, Österreich oder Schweiz.",
  },
  {
    name: "Automatische Kalibrierung",
    text: "Wir entfernen den Hintergrund, richten Kopfgröße sowie Augenlinie nach Norm aus und skalieren auf exakte Pixel und KB.",
  },
  {
    name: "Kostenlos prüfen & laden",
    text: "Vorschau kostenlos kontrollieren, danach Einzeldatei und 10×15-cm- bzw. DIN-A4-Druckbogen (ca. 0,29 € bei dm/BIPA) herunterladen.",
  },
];

const COMPARISON = [
  ["Exakte Portal-Pixel & KB-Grenzen", "Ja, automatisch je Land", "Meist nur Papierabzug", "Oft manuell"],
  ["Automatische Hintergrund-Entfernung", "Ja (Weiß / Hellgrau)", "Leinwand vor Ort", "Selten"],
  ["Kostenlose Vorschau vor Zahlung", "Ja (0,00 €)", "Nein", "Teils mit Werbung"],
  ["10×15-cm-Druckbogen (dm/Rossmann/BIPA)", "Inklusive (300 DPI)", "Nur teure Abzüge", "Oft ohne Marken"],
  ["Verfügbarkeit", "24/7 in 60 Sekunden", "Anfahrt & Öffnungszeiten", "Variiert"],
  ["Preis (inkl. MwSt.)", "7,99 € (CH: CHF 8.99)", "15 € – 25 €", "Oft ohne Biometrie-Check"],
];

const ACCEPTABLE = [
  "Aktuelles Farbfoto, scharf und kontrastreich",
  "Einfarbiger, heller und schattenfreier Hintergrund",
  "Kopf gerade, zentriert, neutraler Gesichtsausdruck",
  "Beide Augen offen, keine Haare im Gesicht",
  "Gleichmäßige Ausleuchtung ohne Blitzreflexe",
];

const REJECTED = [
  "Armlängen-Selfie mit Weitwinkel-Verzerrung",
  "Lächeln mit Zähnen, geneigter Kopf oder Blick zur Seite",
  "Brillen-Spiegelungen, getönte Gläser oder Kopfbedeckung",
  "Schlagschatten im Gesicht oder an der Wand",
  "Unruhige Möbel, Muster oder bunte Hintergründe",
  "Beauty-Filter, Retusche oder abfotografiertes Altbild",
];

const INFANT_RULES = {
  acceptable: [
    "Baby auf ein glattes weißes Laken legen und von oben fotografieren",
    "Augen möglichst geöffnet (bei Säuglingen gelten Toleranzen)",
    "Kopf frontal und vollständig im Bildausschnitt",
  ],
  rejected: [
    "Hände, Arme oder Schultern der Eltern im Bild",
    "Schnuller, Spielzeug oder Fläschchen sichtbar",
    "Autositz oder gemusterte Decke im Hintergrund",
  ],
};

const EXAMPLES = [
  {
    title: "Wohnungs-Hintergrund entfernt & ausgerichtet",
    before: "/images/user-before-selfie.jpg",
    after: "/images/user-portrait-1.jpg",
  },
  {
    title: "Führerschein & Behörden-Norm 35×45 mm",
    before: "/images/user-before-selfie.jpg",
    after: "/images/user-portrait-2.jpg",
  },
  {
    title: "Visum-Standard mit reinweißem Hintergrund",
    before: "/images/user-before-selfie.jpg",
    after: "/images/user-portrait-3.jpg",
  },
];

const FAQS = [
  {
    question: "Für welche Dokumente in Deutschland, Österreich und der Schweiz gilt das Foto?",
    answer:
      "Sofort nutzbar für den deutschen Führerschein (inkl. Pflichtumtausch 2026–2033), internationalen Führerschein, Krankenkassenkarten (TK, AOK, Barmer, DAK), Schwerbehindertenausweis, alle internationalen Visa & UK ETA, österreichische Reisepässe/Personalausweise sowie Schweizer Führerausweise und den SBB SwissPass.",
  },
  {
    question: `Warum weist ${SITE_NAME} ausdrücklich auf den QR-Code bei deutschen Personalausweisen hin?`,
    answer:
      "Seit 1. Mai 2025 nehmen deutsche Bürgerämter für Personalausweis, Reisepass und eAT ausschließlich zertifizierte BSI-TR-03170-Fotos (Terminal im Amt oder QR-Code vom Studio/Drogeriemarkt) an. Wir informieren transparent vor dem Kauf, damit Sie kein ungeeignetes Foto erstellen.",
  },
  {
    question: "Wie viel kostet das fertige Passfoto und gibt es ein Abo?",
    answer:
      "Die biometrische Prüfung und Vorschau sind kostenlos. Erst wenn Ihnen das Ergebnis gefällt, zahlen Sie einmalig 7,99 € in Deutschland und Österreich bzw. CHF 8.99 in der Schweiz (inkl. MwSt., kein Abo) und erhalten Einzeldatei + 10×15 cm & DIN A4 Druckbogen.",
  },
  {
    question: "Wie drucke ich den 10×15-cm-Bogen besonders günstig aus?",
    answer:
      "Laden Sie den 10×15-cm-Druckbogen herunter und drucken Sie ihn als normales Standardfoto am Terminal bei dm, Rossmann, Müller, BIPA, Migros oder Coop für ca. 0,29 € aus.",
  },
  {
    question: "Darf ich für mein Foto eine Brille tragen?",
    answer:
      "Wir empfehlen, die Brille vor dem Fotografieren abzunehmen. Für US-Visa und Indien-e-Visa sind Brillen strikt unzulässig; auch bei UK ETA und Führerschein vermeiden Sie damit Reflexionen.",
  },
  {
    question: "Werden meine Fotos gespeichert oder weitergegeben?",
    answer:
      "Ihre Fotos werden ausschließlich zur Erstellung Ihres Passfotos verarbeitet. Wir verkaufen oder teilen Ihre Bilder nicht und nutzen sie niemals zum KI-Training.",
  },
];

const SOURCES = [
  {
    name: "BMI Personalausweisportal — Biometrisches Passbild & BSI TR-03170",
    url: "https://www.personalausweisportal.de/Webs/PA/DE/buergerinnen-und-buerger/der-personalausweis/biometrisches-passbild/biometrisches-passbild-node.html",
  },
  {
    name: "Bundesregierung — Pflichtumtausch Führerschein (Fristen bis 2033)",
    url: "https://www.bundesregierung.de/breg-de/aktuelles/fuehrerschein-umtausch-1842574",
  },
  {
    name: "oesterreich.gv.at — Offizielle Passbildkriterien Österreich",
    url: "https://www.oesterreich.gv.at/themen/persoenliche_dokumente_und_bestaetigungen/reisepass/Seite.020500.html",
  },
  {
    name: "GOV.UK — Digital Photo Rules (UK ETA & Visum)",
    url: "https://www.gov.uk/photos-for-passports",
  },
  {
    name: "U.S. Department of State — Passport & Visa Photo Requirements",
    url: "https://travel.state.gov/content/travel/en/us-visas/visa-information-resources/photos.html",
  },
];

function Tick({ tone = "amber" }: { tone?: "amber" | "red" }) {
  return (
    <span
      className={`mt-0.5 flex size-5 shrink-0 items-center justify-center rounded-full ${
        tone === "amber" ? "bg-amber-400 text-black" : "bg-gray-200 text-gray-600"
      }`}
    >
      {tone === "amber" ? (
        <Check className="size-3" strokeWidth={3} aria-hidden="true" />
      ) : (
        <X className="size-3" strokeWidth={3} aria-hidden="true" />
      )}
    </span>
  );
}

function CheckList({ items, tone = "amber" }: { items: string[]; tone?: "amber" | "red" }) {
  return (
    <ul className="mt-5 flex flex-col gap-3">
      {items.map((t) => (
        <li key={t} className="flex gap-3 text-gray-700">
          <Tick tone={tone} />
          {t}
        </li>
      ))}
    </ul>
  );
}

const ctaClass =
  "group inline-flex items-center justify-center gap-2 rounded-xl bg-amber-400 px-6 py-3.5 font-semibold text-black transition-colors hover:bg-amber-500 active:bg-amber-500 sm:py-3";
const ctaSecondaryClass =
  "inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 font-medium text-black ring-1 ring-gray-200 transition-colors ring-inset hover:bg-gray-50 active:bg-gray-50 sm:py-3";

export default function HomePage() {
  const stats = [
    { value: "30+", label: "DACH- & Visum-Formate" },
    { value: "~1 Min.", label: "vom Upload bis zum Foto" },
    { value: "Gratis", label: "Biometrie-Check & Vorschau" },
    { value: "0", label: "Konten oder Abos" },
  ];

  return (
    <>
      <JsonLd
        pagePath="/"
        pageName={PAGE_TITLE}
        description={PAGE_DESCRIPTION}
        dateModified={LAST_REVIEWED.iso}
        faqItems={FAQS}
        howToName="Passfoto online erstellen und biometrisch kalibrieren"
        howToSteps={HOW_TO_STEPS}
        citations={SOURCES.map((s) => s.url)}
        topic="passfoto online erstellen"
      />
      <Navbar />

      <main id="main-content" className="flex flex-1 flex-col">
        {/* HERO — exakter Aufbau wie icao/src/app/page.tsx */}
        <section className="relative isolate px-4 pt-24 pb-4 sm:px-6 sm:pt-32">
          <div className="absolute inset-x-2 top-2 bottom-0 -z-10 mx-auto max-w-7xl overflow-hidden rounded-3xl bg-gray-100 sm:inset-x-6 sm:top-4 sm:rounded-[32px] lg:inset-x-12">
            <div className="bg-dots absolute inset-0" />
          </div>

          <div className="mx-auto grid max-w-6xl items-center gap-10 pb-10 lg:grid-cols-[1.15fr_1fr] lg:gap-12 lg:pb-14">
            <div className="text-center lg:text-left">
              <p className="inline-flex max-w-full items-center gap-2 rounded-full bg-white/80 py-1 pr-3.5 pl-1 text-xs font-medium text-gray-700 ring-1 ring-gray-200 backdrop-blur sm:text-sm">
                <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-black text-white">
                  <Globe2 className="size-3.5" aria-hidden="true" />
                </span>
                <span className="truncate">ICAO Doc 9303 · Deutschland, Österreich &amp; Schweiz</span>
              </p>

              <h1 className="mt-5 text-[clamp(2.1rem,8.5vw,3.1rem)] leading-[1.05] font-bold tracking-[-0.03em] text-balance text-black sm:mt-6 lg:text-[3.5rem]">
                Biometrisches Passfoto –{" "}
                <span className="text-amber-700">
                  online in einer Minute.
                </span>
              </h1>
              <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-pretty text-gray-600 sm:text-lg lg:mx-0">
                Erstellen Sie normgerechte Fotos für <strong className="font-semibold text-black">Führerschein, UK ETA, USA-Visum, Krankenkasse, Österreich &amp; Schweiz</strong> – mit weißem oder hellgrauem Hintergrund, exakter Kopfgröße und 10×15-cm-Druckbogen.
              </p>

              <div className="mx-auto mt-7 flex w-full max-w-xs flex-col gap-3 sm:max-w-none sm:flex-row sm:justify-center lg:justify-start">
                <a href="#foto-studio" className={ctaClass}>
                  Foto hochladen
                  <ArrowDown className="size-4 transition-transform group-hover:translate-y-0.5" aria-hidden="true" />
                </a>
                <a href="#behoerden-ampel" className={ctaSecondaryClass}>
                  Behörden-Check (2026)
                </a>
              </div>
              <p className="mt-4 text-sm text-gray-600">
                <span className="font-semibold text-black">Kostenlose Prüfung &amp; Vorschau</span> · danach einmalig 7,99 € (CH: CHF 8.99)
              </p>

              <ul className="mx-auto mt-6 grid max-w-xs gap-2 text-left text-sm text-gray-600 sm:max-w-none sm:grid-cols-3 sm:gap-3 sm:text-center lg:text-left">
                {[
                  { icon: ShieldCheck, text: "Geprüft nach ICAO Doc 9303" },
                  { icon: Lock, text: "DSGVO- & nDSG-konform" },
                  { icon: Printer, text: "Inkl. 10×15-cm- & DIN-A4-Bogen" },
                ].map(({ icon: Icon, text }) => (
                  <li key={text} className="flex items-center gap-2 sm:justify-center lg:justify-start">
                    <Icon className="size-4 shrink-0 text-amber-700" aria-hidden="true" />
                    {text}
                  </li>
                ))}
              </ul>
            </div>

            {/* Echtes Nutzer-Beispiel im Biometrie-Rahmen */}
            <figure className="relative mx-auto w-full max-w-[300px] sm:max-w-[340px] lg:max-w-[380px]">
              <div className="rounded-3xl bg-white p-3 ring-1 ring-gray-200">
                <div className="relative overflow-hidden rounded-2xl bg-gray-100">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/user-portrait-1.jpg"
                    alt="Biometrisches Passfoto Beispiel: 35 × 45 mm mit hellem Hintergrund und Hilfslinien"
                    className="aspect-[7/9] h-auto w-full object-cover object-top"
                  />
                  {/* Dezente Biometrie-Hilfslinien */}
                  <div className="pointer-events-none absolute inset-0">
                    <div className="absolute inset-x-0 top-[10%] border-t border-dashed border-amber-500/85" />
                    <div className="absolute inset-x-0 top-[44%] border-t border-dashed border-black/45" />
                    <div className="absolute inset-x-0 top-[81%] border-t border-dashed border-amber-500/85" />
                  </div>
                </div>
                <figcaption className="mt-2.5 flex items-center justify-between px-1 text-xs font-medium text-gray-600">
                  <span>35 × 45 mm · Kopfhöhe 32–36 mm</span>
                  <span className="font-semibold text-amber-700">Normgeprüft</span>
                </figcaption>
              </div>
            </figure>
          </div>
        </section>

        {/* UPLOAD / CHECKER */}
        <Section
          id="foto-studio"
          eyebrow="Kostenloser Biometrie-Check"
          title="Passfoto online erstellen & kostenlos prüfen"
          subtitle="Wählen Sie Ihr Dokument oder Visumland, laden Sie ein Smartphone-Foto hoch und prüfen Sie das korrigierte Ergebnis sofort kostenlos."
          className="scroll-mt-2 pt-8 sm:pt-10 lg:pt-12"
        >
          <div className="mx-auto max-w-3xl">
            <HomeDocumentSelector />
            <p className="mt-4 text-center text-sm text-gray-600">
              Unsicher, ob für Ihr Dokument ein QR-Code nötig ist?{" "}
              <Link href="/ratgeber/passfoto-qr-code" className="font-medium text-amber-700 underline-offset-4 hover:underline">
                BSI-TR-03170 Leitfaden lesen
              </Link>
              .
            </p>
            <p className="mt-4 flex items-center justify-center gap-1.5 text-center text-xs text-gray-500">
              <Clock className="size-3.5 shrink-0" aria-hidden="true" />
              Vorgaben geprüft gegen offizielle Behördenquellen am{" "}
              <time dateTime={LAST_REVIEWED.iso}>{LAST_REVIEWED.label}</time>
            </p>
          </div>
        </Section>

        {/* PROOF */}
        <section aria-label="Auf einen Blick" className="px-4 sm:px-6">
          <dl className="reveal mx-auto grid max-w-5xl grid-cols-2 gap-px overflow-hidden rounded-2xl bg-gray-200 ring-1 ring-gray-200 md:grid-cols-4">
            {stats.map(({ value, label }) => (
              <div key={label} className="flex flex-col gap-1 bg-white px-4 py-5 text-center sm:px-6 sm:py-7">
                <dt className="order-2 text-xs leading-snug text-pretty text-gray-500 sm:text-sm">{label}</dt>
                <dd className="order-1 text-2xl font-bold tracking-tight text-black tabular-nums sm:text-4xl">{value}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* BEHÖRDEN-AMPEL (DE / AT / CH) */}
        <Section
          id="behoerden-ampel"
          eyebrow="Aktuelle Rechtslage 2026"
          title="Wo Sie Ihr Online-Foto sofort verwenden dürfen"
        >
          <AnswerBox>
            Seit dem <strong>1. Mai 2025</strong> gilt in Deutschland für <strong>Personalausweis und Reisepass</strong> die digitale BSI-TR-03170-Übermittlung vor Ort. Für <strong>Führerschein, Gesundheitskarte (eGK), internationale Visa, UK ETA, Österreich &amp; Schweiz</strong> ist die Online-Erstellung jedoch weiterhin ohne Einschränkung zulässig.
          </AnswerBox>
          <div className="mx-auto mt-8 max-w-5xl">
            <BehoerdenAmpel />
          </div>
        </Section>

        {/* REQUIREMENTS */}
        <Section
          id="anforderungen"
          eyebrow="Anforderungen"
          title="Biometrische Passbild-Vorgaben im Überblick"
          className="bg-gray-50"
        >
          <AnswerBox>
            Ein biometrisches Foto benötigt einen hellen, gleichmäßigen Hintergrund, einen neutralen Gesichtsausdruck mit geschlossenem Mund, eine gerade Kopfhaltung ohne Brillenreflexe sowie eine Gesichtshöhe von rund <strong>70–80 % (32–36 mm)</strong>.
          </AnswerBox>
          <div className="mx-auto mt-10 max-w-5xl">
            <InfoTable
              caption="Checkliste der wichtigsten Biometrie-Regeln"
              head={["Kriterium", "Offizielle Vorgabe", `Was ${SITE_NAME} anpasst`]}
              rows={REQUIREMENTS}
            />
          </div>

          <div className="mx-auto mt-6 grid max-w-5xl gap-4 md:grid-cols-2">
            <div className="rounded-2xl bg-gray-100 p-5 sm:p-8">
              <h3 className="text-xl font-bold tracking-tight text-black sm:text-2xl">Zulässiges Foto</h3>
              <CheckList items={ACCEPTABLE} />
            </div>
            <div className="rounded-2xl bg-gray-100 p-5 sm:p-8">
              <h3 className="text-xl font-bold tracking-tight text-black sm:text-2xl">Abgelehntes Foto</h3>
              <CheckList items={REJECTED} tone="red" />
            </div>
          </div>
        </Section>

        {/* EXAMPLES */}
        <Section
          id="beispiele"
          eyebrow="Beispiele"
          title="Vorher und nachher: echte Beispiele"
          subtitle="So wird aus einem einfachen Smartphone-Foto zu Hause ein normgerechtes Pass- oder Visumfoto."
        >
          <ul className="mx-auto grid max-w-5xl gap-4 md:grid-cols-3">
            {EXAMPLES.map((ex) => (
              <li key={ex.title} className="rounded-2xl bg-white p-3 ring-1 ring-gray-200">
                <div className="grid grid-cols-2 gap-2">
                  <figure>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={ex.before}
                      alt={`Vorher: Originalfoto zu Hause – ${ex.title}`}
                      className="aspect-[7/9] h-auto w-full rounded-xl bg-gray-100 object-cover"
                    />
                    <figcaption className="mt-1.5 text-center text-xs text-gray-500">Vorher</figcaption>
                  </figure>
                  <figure>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={ex.after}
                      alt={`Nachher: Biometrisches Foto – ${ex.title}`}
                      className="aspect-[7/9] h-auto w-full rounded-xl bg-gray-100 object-cover object-top ring-2 ring-amber-400"
                    />
                    <figcaption className="mt-1.5 text-center text-xs font-semibold text-amber-700">Nachher</figcaption>
                  </figure>
                </div>
                <h3 className="mt-3 px-1 pb-1 text-base font-bold text-black">{ex.title}</h3>
              </li>
            ))}
          </ul>

          <div className="mx-auto mt-6 max-w-5xl rounded-2xl bg-white p-5 ring-1 ring-gray-200 sm:p-8">
            <h3 className="text-xl font-bold tracking-tight text-black sm:text-2xl">
              Baby- und Kinderpassfotos zu Hause
            </h3>
            <div className="grid gap-x-8 md:grid-cols-2">
              <CheckList items={INFANT_RULES.acceptable} />
              <CheckList items={INFANT_RULES.rejected} tone="red" />
            </div>
          </div>
        </Section>

        {/* SIZES */}
        <Section id="groessen" eyebrow="Passfoto-Größen" title="Offizielle Maße in mm & Pixel nach Dokument" className="bg-gray-50">
          <AnswerBox>
            In Deutschland, Österreich und der Schweiz gilt meist <strong>35 × 45 mm (413 × 531 px)</strong>. Internationale Visa nutzen jedoch oft abweichende Formate wie <strong>600 × 600 px (USA/Indien)</strong> oder <strong>420 × 560 px bei 40–120 KB (China)</strong>.
          </AnswerBox>
          <div className="mx-auto mt-10 max-w-5xl">
            <InfoTable head={["Dokument / Land", "Druckgröße", "Digitaler Upload"]} rows={PHOTO_SIZES} />
            <p className="mt-3 flex items-start gap-1.5 px-1 text-xs text-gray-600">
              <AlertTriangle className="size-4 shrink-0" aria-hidden="true" />
              Behörden und Botschaften können technische Limits anpassen. Unser Tool kalibriert die genannten Vorgaben automatisch.
            </p>
          </div>
        </Section>

        {/* HOW TO */}
        <Section
          id="ablauf"
          eyebrow="So funktioniert es"
          title="In 4 Schritten zum fertigen Passfoto"
          subtitle="Vom Smartphone-Foto zum druck- und portalfertigen Ergebnis in rund 60 Sekunden."
        >
          <ol className="mx-auto grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {HOW_TO_STEPS.map((s, i) => (
              <li key={s.name} className="rounded-2xl bg-gray-100 p-5 sm:p-6">
                <span className="flex size-9 items-center justify-center rounded-full bg-amber-400 font-semibold text-black">
                  {i + 1}
                </span>
                <h3 className="mt-4 text-lg font-bold tracking-tight text-black">{s.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-pretty text-gray-600">{s.text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-8 text-center">
            <a href="#foto-studio" className={ctaClass}>
              Foto jetzt anpassen
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </a>
          </div>
        </Section>

        {/* COMPARISON */}
        <Section
          id="vergleich"
          eyebrow="Vergleich"
          title="Online-Service vs. Fotostudio vs. kostenlose Zuschnitt-Tools"
          subtitle="Der schnelle Weg zu exakten digitalen Visum-Dateien und günstigen 10×15-cm-Drogerieabzügen."
          className="bg-gray-50"
        >
          <div className="mx-auto max-w-5xl">
            <InfoTable
              head={["Funktion", SITE_NAME, "Fotostudio", "Gratis-Zuschnitt-Tools"]}
              rows={COMPARISON}
              highlightCol={1}
            />
          </div>
        </Section>

        {/* QUALITÄT & QUELLEN */}
        <Section id="vertrauen" eyebrow="Qualität & Quellen" title="Worauf Sie sich verlassen können">
          <div className="mx-auto grid max-w-5xl gap-4 md:grid-cols-3">
            {[
              {
                icon: BookOpenCheck,
                title: "Amtlich recherchierte Vorgaben",
                body: "Jede Länder- und Dokumentenregel basiert auf Primärquellen von BMI, PassG-DV, fedpol, GOV.UK und dem U.S. Department of State.",
              },
              {
                icon: ShieldCheck,
                title: "Klare Behörden-Hinweise",
                body: "Keine falschen Versprechen für deutsche Personalausweise seit Mai 2025 – stattdessen volle Ausrichtung auf zulässige DACH-Dokumente und Visa.",
              },
              {
                icon: Lock,
                title: "Datenschutz & kein Abo",
                body: "DSGVO- und nDSG-konforme Verarbeitung ohne Registrierung. Einmalzahlung 7,99 € (CH: CHF 8.99) nach kostenloser Vorschau.",
              },
            ].map(({ icon: Icon, title, body }) => (
              <div key={title} className="rounded-2xl bg-white p-5 ring-1 ring-gray-200 sm:p-7">
                <span className="flex size-10 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-lg font-bold tracking-tight text-black">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-pretty text-gray-600">{body}</p>
              </div>
            ))}
          </div>

          <div className="mx-auto mt-6 max-w-5xl rounded-2xl bg-white p-5 ring-1 ring-gray-200 sm:p-7">
            <h3 className="text-lg font-bold tracking-tight text-black">Offizielle Quellen</h3>
            <ul className="mt-3 grid gap-2 text-sm sm:grid-cols-2">
              {SOURCES.map((s) => (
                <li key={s.url}>
                  <a
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-2 rounded-xl bg-gray-100 px-4 py-3 font-medium text-black transition-colors hover:bg-amber-50 hover:text-amber-800"
                  >
                    <span>{s.name}</span>
                    <span className="sr-only"> (öffnet in neuem Tab)</span>
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs text-gray-500">
              Redaktion {SITE_NAME} · Zuletzt geprüft am{" "}
              <time dateTime={LAST_REVIEWED.iso}>{LAST_REVIEWED.label}</time>
            </p>
          </div>
        </Section>

        {/* FAQ */}
        <Section id="faq" eyebrow="FAQ" title="Häufige Fragen zum Passfoto-Generator" className="bg-gray-50">
          <div className="mx-auto flex max-w-3xl flex-col gap-2">
            {FAQS.map((f, i) => (
              <details key={f.question} className="faq-item group rounded-2xl bg-white ring-1 ring-gray-200" open={i === 0}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-2xl px-5 py-4 transition-colors hover:text-amber-700 sm:px-6 [&::-webkit-details-marker]:hidden">
                  <h3 className="text-base font-semibold text-black sm:text-lg">{f.question}</h3>
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-gray-100">
                    <Plus className="size-4 text-gray-600 transition-transform duration-200 group-open:rotate-45" aria-hidden="true" />
                  </span>
                </summary>
                <p className="px-5 pb-5 leading-relaxed text-pretty text-gray-600 sm:px-6">{f.answer}</p>
              </details>
            ))}
          </div>
        </Section>

        {/* SPEZIALISIERTE TOOLS (30 Launch-Seiten verlinkt) */}
        <Section
          id="tools"
          eyebrow="Alle Spezial-Tools"
          title="DACH-Dokumente, Visum-Checker & Ratgeber"
          subtitle="Wählen Sie direkt das passende Format für Ihr Amt, Ihre Krankenkasse oder Ihr Zielland."
        >
          <ul className="mx-auto grid max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { href: "/fuehrerschein-foto", title: "Führerschein-Foto (DE)", desc: "35×45 mm inkl. Pflichtumtausch-Rechner 2026–2033." },
              { href: "/internationaler-fuehrerschein-foto", title: "Internationaler Führerschein", desc: "35×45 mm Druckbogen für Mietwagen weltweit." },
              { href: "/gesundheitskarte-foto", title: "Gesundheitskarte (eGK)", desc: "Direkter JPG-Upload für TK, AOK, Barmer, DAK & IKK." },
              { href: "/visum-foto/usa", title: "USA Visum & DV-Lottery", desc: "51×51 mm (600×600 px, ≤ 240 KB, ohne Brille)." },
              { href: "/visum-foto/grossbritannien", title: "UK ETA & Großbritannien", desc: "Digitalfoto 600×750 px nach GOV.UK Vorgabe." },
              { href: "/visum-foto/indien", title: "Indien e-Visum & Botschaft", desc: "1:1 Quadrat (600×600 px) und 35×45 mm Format." },
              { href: "/visum-foto/china", title: "China Visum (COVA)", desc: "33×48 mm (420×560 px, exakt 40–120 KB)." },
              { href: "/visum-foto/russland", title: "Russland e-Visum", desc: "450×600 px digital & 35×45 mm Druckbogen." },
              { href: "/visum-foto/saudi-arabien", title: "Saudi-Arabien e-Visum", desc: "Exakt 200×200 px (5–100 KB) für ksavisa.sa." },
              { href: "/visum-foto/neuseeland", title: "Neuseeland NZeTA", desc: "3:4 Hochformat (900×1200 px, 512 KB–3 MB)." },
              { href: "/oesterreich/passfoto", title: "Passfoto Österreich", desc: "35×45 mm für Reisepass, Personalausweis & Führerschein." },
              { href: "/schweiz/fuehrerausweis-foto", title: "Führerausweis Schweiz", desc: "35×45 mm fedpol-Norm in CHF." },
              { href: "/schweiz/swisspass-foto", title: "SBB SwissPass Foto", desc: "Digitales Hochformat für Halbtax & GA." },
              { href: "/baby-passfoto", title: "Baby- & Kinder-Passfoto", desc: "Stressfrei zu Hause für UK ETA, Visa & eGK." },
              { href: "/schwerbehindertenausweis-foto", title: "Schwerbehindertenausweis", desc: "Ohne Studio-Anfahrt fürs Versorgungsamt." },
              { href: "/bewerbungsfoto-online", title: "Bewerbungsfoto (45×60 mm)", desc: "Professioneller Ausschnitt für Lebenslauf & LinkedIn." },
              { href: "/ratgeber/passfoto-qr-code", title: "QR-Code & BSI TR-03170", desc: "Wo ein QR-Code Pflicht ist – und wo nicht." },
              { href: "/ratgeber/passfoto-drucken", title: "10×15 cm & A4 drucken", desc: "Sofortdruck für ~0,29 € bei dm, Rossmann & BIPA." },
            ].map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="flex h-full flex-col justify-between rounded-2xl bg-gray-100 p-5 transition-colors hover:bg-amber-50 hover:ring-1 hover:ring-amber-400"
                >
                  <div>
                    <h3 className="text-base font-bold text-black">{item.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-gray-600">{item.desc}</p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-amber-700">
                    Tool öffnen <ArrowRight className="size-3.5" aria-hidden="true" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Section>

        {/* FINAL CTA — identisch zu icao */}
        <section className="px-4 pt-14 pb-14 sm:px-6 sm:pt-20 sm:pb-20">
          <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl bg-black px-6 py-14 text-center [--dot:oklch(100%_0_0/0.08)] sm:py-20">
            <div className="bg-dots absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" aria-hidden="true" />
            <div className="relative">
              <h2 className="text-3xl font-bold tracking-tight text-balance text-white sm:text-5xl">
                Ein Passfoto, das im ersten Anlauf passt.
              </h2>
              <p className="mx-auto mt-3 max-w-xl text-pretty text-gray-400 sm:mt-4 sm:text-lg">
                Foto hochladen, kostenlos prüfen und erst nach der Vorschau entscheiden.
              </p>
              <a href="#foto-studio" className={`${ctaClass} mt-8 w-full max-w-xs sm:w-auto`}>
                Foto hochladen
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
