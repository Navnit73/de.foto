import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { SITE_NAME, SITE_URL, SUPPORT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Impressum",
  description: `Anbieterkennzeichnung gemäß § 5 DDG für ${SITE_NAME}.`,
  alternates: { canonical: "/impressum" },
};

export default function ImpressumPage() {
  return (
    <>
      <Navbar ctaHref="/#foto-studio" ctaText="Zum Foto-Studio" />
      <main id="main-content" className="mx-auto w-full max-w-4xl flex-1 px-4 pt-24 pb-12 sm:px-6 sm:pt-32">
        <h1 className="text-3xl font-bold tracking-tight text-black">Impressum</h1>
        <p className="mt-2 font-mono text-xs text-gray-600">Angaben gemäß § 5 Digitale-Dienste-Gesetz (DDG)</p>

        <div className="mt-6 space-y-6 rounded-2xl bg-white p-6 text-sm leading-relaxed text-gray-700 ring-1 ring-gray-200 sm:p-8">
          <section>
            <h2 className="text-base font-bold text-black">Diensteanbieter</h2>
            <p className="mt-1">
              <strong>[FIRMENNAME / BETREIBER EINTRAGEN]</strong>
              <br />
              [Straße &amp; Hausnummer eintragen]
              <br />
              [PLZ &amp; Ort, Land eintragen]
            </p>
          </section>

          <section>
            <h2 className="text-base font-bold text-black">Kontakt</h2>
            <p className="mt-1">
              E-Mail:{" "}
              <a href={`mailto:${SUPPORT_EMAIL}`} className="font-semibold text-amber-700 underline underline-offset-4 hover:text-black">
                {SUPPORT_EMAIL}
              </a>
              <br />
              Web: {SITE_URL}
              <br />
              Telefon: [TELEFONNUMMER EINTRAGEN]
            </p>
          </section>

          <section>
            <h2 className="text-base font-bold text-black">Register- &amp; Steuerangaben</h2>
            <p className="mt-1">
              Vertretungsberechtigte Person(en): [NAME EINTRAGEN]
              <br />
              Registergericht &amp; Registernummer: [SOFERN VORHANDEN EINTRAGEN]
              <br />
              Umsatzsteuer-Identifikationsnummer gemäß § 27a UStG: [UST-IDNR. EINTRAGEN]
            </p>
          </section>

          <section>
            <h2 className="text-base font-bold text-black">Streitbeilegung</h2>
            <p className="mt-1">
              Wir sind weder bereit noch verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen (§ 36 VSBG).
            </p>
          </section>

          <section>
            <h2 className="text-base font-bold text-black">Unabhängigkeitshinweis</h2>
            <p className="mt-1">
              {SITE_NAME} ist ein privater Online-Bildbearbeitungsservice und steht in keiner Verbindung zum Bundesministerium des Innern, dem BSI, der Bundesdruckerei oder ausländischen Botschaften.
            </p>
          </section>

          <div className="border-t border-gray-200 pt-4 text-xs">
            <Link href="/widerruf" className="inline-block py-1 font-semibold text-amber-700 underline underline-offset-4 hover:text-black">
              Zum elektronischen Widerrufsformular (§ 356a BGB)
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
