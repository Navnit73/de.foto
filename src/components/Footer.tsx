import Link from "next/link";
import BrandLogo from "@/components/BrandLogo";
import { SITE_NAME, SUPPORT_EMAIL } from "@/lib/site";
import { PRICING } from "@/lib/pricing";

export interface FooterProps {
  supportEmail?: string;
  priceText?: string;
  swissSpelling?: boolean;
}

export const FOOTER_COLUMNS = [
  {
    title: "DACH-Dokumente",
    links: [
      { href: "/", label: "Passfoto online erstellen" },
      { href: "/digitales-passfoto", label: "Digitales Passfoto" },
      { href: "/biometrisches-passbild", label: "Biometrisches Passbild" },
      { href: "/fuehrerschein-foto", label: "Führerschein-Foto (DE)" },
      { href: "/internationaler-fuehrerschein-foto", label: "Internationaler Führerschein" },
      { href: "/gesundheitskarte-foto", label: "Gesundheitskarte (eGK)" },
      { href: "/baby-passfoto", label: "Baby-Passfoto" },
      { href: "/schwerbehindertenausweis-foto", label: "Schwerbehindertenausweis" },
      { href: "/bewerbungsfoto-online", label: "Bewerbungsfoto online" },
      { href: "/oesterreich/passfoto", label: "Passfoto Österreich" },
      { href: "/schweiz/fuehrerausweis-foto", label: "Führerausweis Schweiz" },
      { href: "/schweiz/swisspass-foto", label: "SBB SwissPass Foto" },
    ],
  },
  {
    title: "Visum-Fotos",
    links: [
      { href: "/visum-foto", label: "Visum-Foto Übersicht" },
      { href: "/visum-foto/usa", label: "USA Visum & DV-Lottery" },
      { href: "/visum-foto/grossbritannien", label: "UK ETA & Großbritannien" },
      { href: "/visum-foto/indien", label: "Indien e-Visum" },
      { href: "/visum-foto/china", label: "China Visum (COVA)" },
      { href: "/visum-foto/russland", label: "Russland e-Visum" },
      { href: "/visum-foto/saudi-arabien", label: "Saudi-Arabien e-Visum" },
      { href: "/visum-foto/neuseeland", label: "Neuseeland NZeTA" },
      { href: "/visum-foto/kanada", label: "Kanada Visum / IEC" },
      { href: "/visum-foto/australien", label: "Australien Visum" },
      { href: "/visum-foto/japan", label: "Japan Visum (45×45 mm)" },
      { href: "/visum-foto/tuerkei", label: "Türkei (50×60 mm)" },
      { href: "/visum-foto/schengen", label: "Schengen-Visum" },
    ],
  },
  {
    title: "Ratgeber & Rechtliches",
    links: [
      { href: "/ratgeber/passfoto-qr-code", label: "QR-Code Gesetz (DE)" },
      { href: "/ratgeber/passbild-groesse", label: "Passbild-Größe & Pixel" },
      { href: "/ratgeber/passfoto-mit-brille", label: "Passfoto mit Brille" },
      { href: "/ratgeber/passfoto-kleidung-und-regeln", label: "Kleidung & Regeln" },
      { href: "/ratgeber/passfoto-drucken", label: "10×15 cm & A4 drucken" },
      { href: "/impressum", label: "Impressum (§ 5 DDG)" },
      { href: "/datenschutz", label: "Datenschutz (DSGVO)" },
      { href: "/agb", label: "AGB" },
      { href: "/widerruf", label: "Vertrag widerrufen (§ 356a BGB)" },
    ],
  },
];

export default function Footer({
  supportEmail = SUPPORT_EMAIL,
  priceText,
  swissSpelling = false,
}: FooterProps) {
  const year = new Date().getFullYear();
  const displayPrice = priceText || (swissSpelling ? "CHF 8.99" : PRICING.amountFormatted);
  const columns = swissSpelling
    ? FOOTER_COLUMNS.map((col) => ({
        ...col,
        links: col.links.map((l) =>
          l.href === "/visum-foto/grossbritannien"
            ? { ...l, label: "UK ETA & Grossbritannien" }
            : l.href === "/ratgeber/passbild-groesse"
              ? { ...l, label: "Passbild-Grösse & Pixel" }
              : l.href === "/schweiz/fuehrerausweis-foto"
                ? { ...l, label: "Führerausweis Schweiz" }
                : l
        ),
      }))
    : FOOTER_COLUMNS;

  return (
    <footer className="mt-auto border-t border-gray-200 bg-white px-4 pt-12 pb-[max(2rem,env(safe-area-inset-bottom))] sm:px-6 sm:pt-16">
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4 lg:grid-cols-[1.6fr_repeat(3,minmax(0,1fr))]">
          <div className="col-span-2 sm:col-span-4 lg:col-span-1">
            <Link href="/" className="inline-flex items-center gap-2.5 font-semibold text-black">
              <BrandLogo className="size-7 shrink-0 rounded-md" />
              <span>{SITE_NAME}</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-pretty text-gray-600">
              {swissSpelling
                ? `Biometrische Passbilder, Führerausweis-, SwissPass- und Visumfotos in 60 Sekunden. Einmalig ${displayPrice}, kein Abo.`
                : `Biometrische Passbilder, Führerschein-, Krankenkassen- und Visumfotos in 60 Sekunden. Einmalig ${displayPrice}, kein Abo.`}
            </p>
          </div>

          {columns.map(({ title, links }) => (
            <nav key={title} aria-label={title}>
              <p className="text-sm font-semibold text-black">{title}</p>
              <ul className="mt-3 space-y-1 text-sm">
                {links.map(({ href, label }) => (
                  <li key={href}>
                    <Link href={href} className="inline-block py-1 text-gray-600 transition-colors hover:text-black">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <p className="mt-10 max-w-3xl text-xs leading-relaxed text-gray-600">
          {SITE_NAME} ist ein unabhängiger Online-Fotodienst und steht in keiner Verbindung zu Bundesdruckerei, BSI, BMI oder ausländischen Botschaften. Hinweis für Deutschland: Für deutsche Personalausweise, Reisepässe und Aufenthaltstitel gilt seit 01.05.2025 das digitale Verfahren nach BSI TR-03170.
        </p>

        <div className="mt-6 flex flex-col gap-3 border-t border-gray-200 pt-6 text-sm text-gray-600 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {year} {SITE_NAME}. Alle Rechte vorbehalten.</p>
          <a href={`mailto:${supportEmail}`} className="transition-colors hover:text-black">
            {supportEmail}
          </a>
        </div>
      </div>
    </footer>
  );
}
