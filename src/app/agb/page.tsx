import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { SITE_NAME, SUPPORT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Allgemeine Geschäftsbedingungen (AGB)",
  description: `AGB für digitale Bildbearbeitungsleistungen auf ${SITE_NAME} (DE / AT / CH).`,
  alternates: { canonical: "/agb" },
};

export default function AgbPage() {
  return (
    <>
      <Navbar ctaHref="/#foto-studio" ctaText="Zum Foto-Studio" />
      <main id="main-content" className="mx-auto w-full max-w-4xl flex-1 px-4 pt-24 pb-12 sm:px-6 sm:pt-32">
        <h1 className="text-3xl font-bold tracking-tight text-black">
          Allgemeine Geschäftsbedingungen (AGB)
        </h1>

        <div className="mt-6 space-y-6 rounded-2xl bg-white p-6 text-sm leading-relaxed text-gray-700 ring-1 ring-gray-200 sm:p-8">
          <section>
            <h2 className="text-base font-bold text-black">1. Geltungsbereich &amp; Leistungsgegenstand</h2>
            <p className="mt-1">
              {SITE_NAME} bietet Nutzern in Deutschland, Österreich und der Schweiz einen automatisierten Online-Service zur biometrischen Kalibrierung, Hintergrund-Freistellung und Erstellung von Druckbögen (10×15 cm / DIN A4) aus bereitgestellten Porträtfotos.
            </p>
          </section>

          <section>
            <h2 className="text-base font-bold text-black">2. Vertragsschluss &amp; kostenlose Vorschau</h2>
            <p className="mt-1">
              Der Upload und die Erstellung einer mit Wasserzeichen versehenen Vorschau sind kostenlos und unverbindlich. Ein kostenpflichtiger Vertrag kommt erst zustande, wenn Sie im Bestellprozess Ihre E-Mail-Adresse eingeben, der Ausführung digitaler Inhalte zustimmen und die Einmalzahlung über PayPal abschließen. Es besteht kein Abonnement.
            </p>
          </section>

          <section>
            <h2 className="text-base font-bold text-black">3. Preise &amp; Umsatzsteuer</h2>
            <p className="mt-1">
              Für Deutschland, Österreich und Standardbestellungen beträgt der Gesamtpreis einmalig 7,99 € inkl. gesetzlicher MwSt.; für Bestellungen aus der Schweiz und Liechtenstein beträgt der Gesamtpreis CHF 8.99 inkl. gesetzlicher MwSt.
            </p>
          </section>

          <section>
            <h2 className="text-base font-bold text-black">4. Behördliche Vorgaben (BSI TR-03170 Hinweis)</h2>
            <p className="mt-1">
              Wir weisen ausdrücklich darauf hin, dass deutsche Bürgerämter seit dem 1. Mai 2025 für Personalausweise, Reisepässe und elektronische Aufenthaltstitel keine selbst erstellten Fotos annehmen (BSI TR-03170). Die endgültige Annahme bei ausländischen Botschaften oder Ämtern hängt zudem von der Aufnahmequalität des Ausgangsfotos ab (z. B. Beleuchtung, neutraler Ausdruck, keine Brille).
            </p>
          </section>

          <section>
            <h2 className="text-base font-bold text-black">5. Widerrufsrecht bei digitalen Inhalten</h2>
            <p className="mt-1">
              Einzelheiten zum gesetzlichen Widerrufsrecht, zum vorzeitigen Erlöschen bei sofortigem Download (§ 356 Abs. 5 BGB) sowie zu unserer elektronischen Widerrufsfunktion (§ 356a BGB) finden Sie auf der Seite{" "}
              <Link href="/widerruf" className="font-semibold text-amber-700 underline underline-offset-4 hover:text-black">
                Widerruf
              </Link>
              . Bei berechtigten technischen Reklamationen erreichen Sie uns unter{" "}
              <a href={`mailto:${SUPPORT_EMAIL}`} className="font-semibold text-amber-700 underline underline-offset-4 hover:text-black">
                {SUPPORT_EMAIL}
              </a>
              .
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
