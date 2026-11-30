import Link from "next/link";
import { FileCheck2, ShieldCheck } from "lucide-react";
import BrandLogo from "@/components/BrandLogo";
import { LAST_REVIEWED, SITE_NAME, SUPPORT_EMAIL } from "@/lib/site";
import { PRICING } from "@/lib/pricing";

export interface FooterProps {
  priceText?: string;
  swissSpelling?: boolean;
}

export default function Footer({ priceText, swissSpelling = false }: FooterProps) {
  const displayPrice = priceText || (swissSpelling ? "CHF 8.99" : PRICING.amountFormatted);

  return (
    <footer className="border-t border-line bg-ink text-gray-200">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        {/* Oberes Footer-Banner im Template-Stil */}
        <div className="mb-12 flex flex-col justify-between gap-6 rounded-3xl bg-white/5 p-6 ring-1 ring-white/10 sm:flex-row sm:items-center sm:p-8">
          <div>
            <p className="font-mono text-xs font-semibold tracking-wider text-amber-300 uppercase">
              Bereit für Ihr biometrisches Foto?
            </p>
            <h2 className="mt-1 text-xl font-extrabold tracking-tight text-white sm:text-2xl">
              Kostenlos testen — erst zahlen, wenn das Ergebnis passt
            </h2>
          </div>
          <Link
            href="/#foto-studio"
            className="inline-flex shrink-0 items-center justify-center rounded-full bg-cta px-6 py-3.5 text-sm font-bold text-cta-ink transition-colors hover:bg-cta-hover"
          >
            Jetzt Foto prüfen ({displayPrice})
          </Link>
        </div>

        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-5">
          {/* Spalte 1: Marke */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-flex items-center gap-2.5 text-white">
              <BrandLogo className="size-9 shrink-0 ring-1 ring-white/15 rounded-xl" />
              <span className="text-lg font-extrabold tracking-wide uppercase">{SITE_NAME}</span>
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-gray-300">
              {swissSpelling
                ? "Online-Studio für biometrische Passbilder, Führerausweis-, SwissPass- und Visumfotos in Deutschland, Österreich und der Schweiz."
                : "Online-Studio für biometrische Passbilder, Führerschein-, Krankenkassen- und Visumfotos in Deutschland, Österreich und der Schweiz."}
            </p>
            <div className="mt-4 flex flex-wrap gap-2 text-xs">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-gray-200">
                <ShieldCheck className="size-3.5 text-amber-400" aria-hidden="true" />
                DSGVO &amp; nDSG
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-gray-200">
                <FileCheck2 className="size-3.5 text-amber-400" aria-hidden="true" />
                Einmalig {displayPrice} inkl. MwSt.
              </span>
            </div>
            <p className="mt-4 text-xs text-gray-400">
              Support:{" "}
              <a href={`mailto:${SUPPORT_EMAIL}`} className="text-amber-300 underline hover:text-amber-200">
                {SUPPORT_EMAIL}
              </a>{" "}
              · Stand: {LAST_REVIEWED.label}
            </p>
          </div>

          {/* Spalte 2: DACH Dokumente */}
          <div>
            <h3 className="font-mono text-xs font-bold tracking-wider text-amber-300 uppercase">
              Dokumente (DACH)
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-gray-300">
              <li><Link href="/digitales-passfoto" className="hover:text-white">Digitales Passfoto</Link></li>
              <li><Link href="/biometrisches-passbild" className="hover:text-white">Biometrisches Passbild</Link></li>
              <li><Link href="/fuehrerschein-foto" className="hover:text-white">Führerschein-Foto (DE)</Link></li>
              <li><Link href="/internationaler-fuehrerschein-foto" className="hover:text-white">Internationaler Führerschein</Link></li>
              <li><Link href="/gesundheitskarte-foto" className="hover:text-white">Gesundheitskarte (eGK)</Link></li>
              <li><Link href="/baby-passfoto" className="hover:text-white">Baby- &amp; Kinderfoto</Link></li>
              <li><Link href="/schwerbehindertenausweis-foto" className="hover:text-white">Schwerbehindertenausweis</Link></li>
              <li><Link href="/bewerbungsfoto-online" className="hover:text-white">Bewerbungsfoto</Link></li>
              <li><Link href="/oesterreich/passfoto" className="hover:text-white">Passfoto Österreich</Link></li>
              <li><Link href="/schweiz/fuehrerausweis-foto" className="hover:text-white">Führerausweis Schweiz</Link></li>
              <li><Link href="/schweiz/swisspass-foto" className="hover:text-white">SBB SwissPass Foto</Link></li>
            </ul>
          </div>

          {/* Spalte 3: Visum-Länder */}
          <div>
            <h3 className="font-mono text-xs font-bold tracking-wider text-amber-300 uppercase">
              Visum &amp; ETA
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-gray-300">
              <li><Link href="/visum-foto" className="hover:text-white">Alle 12 Visum-Länder</Link></li>
              <li><Link href="/visum-foto/usa" className="hover:text-white">USA Visum (51×51 mm)</Link></li>
              <li><Link href="/visum-foto/grossbritannien" className="hover:text-white">UK ETA &amp; Visum</Link></li>
              <li><Link href="/visum-foto/indien" className="hover:text-white">Indien e-Visum</Link></li>
              <li><Link href="/visum-foto/china" className="hover:text-white">China Visum (COVA)</Link></li>
              <li><Link href="/visum-foto/russland" className="hover:text-white">Russland e-Visum</Link></li>
              <li><Link href="/visum-foto/saudi-arabien" className="hover:text-white">Saudi-Arabien (200×200 px)</Link></li>
              <li><Link href="/visum-foto/neuseeland" className="hover:text-white">Neuseeland NZeTA</Link></li>
              <li><Link href="/visum-foto/kanada" className="hover:text-white">Kanada Visum / IEC</Link></li>
              <li><Link href="/visum-foto/australien" className="hover:text-white">Australien Visum</Link></li>
              <li><Link href="/visum-foto/japan" className="hover:text-white">Japan Visum (45×45 mm)</Link></li>
              <li><Link href="/visum-foto/tuerkei" className="hover:text-white">Türkei (50×60 mm)</Link></li>
              <li><Link href="/visum-foto/schengen" className="hover:text-white">Schengen-Visum</Link></li>
            </ul>
          </div>

          {/* Spalte 4: Ratgeber & Rechtliches */}
          <div>
            <h3 className="font-mono text-xs font-bold tracking-wider text-amber-300 uppercase">
              Ratgeber
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-gray-300">
              <li><Link href="/ratgeber/passfoto-qr-code" className="hover:text-white">QR-Code Gesetz (DE)</Link></li>
              <li><Link href="/ratgeber/passbild-groesse" className="hover:text-white">{swissSpelling ? "Passbild-Grösse" : "Passbild-Größe"}</Link></li>
              <li><Link href="/ratgeber/passfoto-mit-brille" className="hover:text-white">Passfoto mit Brille</Link></li>
              <li><Link href="/ratgeber/passfoto-kleidung-und-regeln" className="hover:text-white">Kleidung &amp; Regeln</Link></li>
              <li><Link href="/ratgeber/passfoto-drucken" className="hover:text-white">10×15 cm &amp; A4 drucken</Link></li>
            </ul>

            <h3 className="mt-6 font-mono text-xs font-bold tracking-wider text-amber-300 uppercase">
              Rechtliches
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-gray-300">
              <li><Link href="/impressum" className="hover:text-white">Impressum (§ 5 DDG)</Link></li>
              <li><Link href="/datenschutz" className="hover:text-white">Datenschutz</Link></li>
              <li><Link href="/agb" className="hover:text-white">AGB</Link></li>
              <li className="pt-1">
                <Link
                  href="/widerruf"
                  className="inline-flex items-center rounded-full border border-amber-400/50 bg-cta/90 px-3.5 py-1.5 text-xs font-bold text-cta-ink transition-colors hover:bg-cta"
                >
                  Vertrag widerrufen (§ 356a BGB)
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-xs leading-relaxed text-gray-400">
          <p>
            © {new Date().getFullYear()} {SITE_NAME}. Unabhängiger Online-Fotodienst — keine staatliche Behörde. Hinweis DE: Für deutsche Personalausweise, Reisepässe und Aufenthaltstitel gilt seit 01.05.2025 das digitale BSI-TR-03170-Verfahren (vor Ort im Bürgeramt oder bei zertifizierten Stellen).
          </p>
        </div>
      </div>
    </footer>
  );
}
