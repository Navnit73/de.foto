import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { SITE_NAME, SUPPORT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Datenschutzerklärung (DSGVO & nDSG)",
  description: `Informationen zum Schutz Ihrer hochgeladenen Fotos und Bestelldaten bei ${SITE_NAME} nach DSGVO und Schweizer nDSG.`,
  alternates: { canonical: "/datenschutz" },
};

export default function DatenschutzPage() {
  return (
    <>
      <Navbar ctaHref="/#foto-studio" ctaText="Zum Foto-Studio" />
      <main id="main-content" className="mx-auto w-full max-w-4xl flex-1 px-4 pt-24 pb-12 sm:px-6 sm:pt-32">
        <h1 className="text-3xl font-bold tracking-tight text-black">Datenschutzerklärung</h1>
        <p className="mt-2 font-mono text-xs text-gray-600">
          Verarbeitung gemäß DSGVO (EU/DE/AT) sowie Schweizer Datenschutzgesetz (nDSG)
        </p>

        <div className="mt-6 space-y-6 rounded-2xl bg-white p-6 text-sm leading-relaxed text-gray-700 ring-1 ring-gray-200 sm:p-8">
          <section>
            <h2 className="text-base font-bold text-black">1. Verantwortlicher</h2>
            <p className="mt-1">
              Verantwortlicher für die Datenverarbeitung auf dieser Website ist der im Impressum genannte Diensteanbieter (Kontakt:{" "}
              <a href={`mailto:${SUPPORT_EMAIL}`} className="font-semibold text-amber-700 underline underline-offset-4 hover:text-black">
                {SUPPORT_EMAIL}
              </a>
              ).
            </p>
          </section>

          <section>
            <h2 className="text-base font-bold text-black">2. Verarbeitung hochgeladener Fotos</h2>
            <p className="mt-1">
              Wenn Sie ein Porträtfoto hochladen, wird es ausschließlich zum Zweck der automatisierten Freistellung, biometrischen Ausrichtung und Formatkonvertierung verarbeitet (Art. 6 Abs. 1 lit. b DSGVO). Ihre Fotos werden weder veröffentlicht noch zu Trainingszwecken an unbefugte Dritte weitergegeben oder verkauft. Vorschau-Daten im Browser werden lokal im Speicher Ihres Endgeräts gehalten.
            </p>
          </section>

          <section>
            <h2 className="text-base font-bold text-black">3. Zahlungsabwicklung &amp; Bestelldaten</h2>
            <p className="mt-1">
              Für die Bezahlung setzen wir PayPal (PayPal (Europe) S.à r.l. et Cie, S.C.A.) ein. Nach Zahlung speichern wir Bestellreferenz, E-Mail-Adresse, gewählte Dokumentenvorlage sowie die Einwilligung nach § 356 Abs. 5 BGB zur Vertragserfüllung und Erfüllung steuerlicher Aufbewahrungspflichten (Art. 6 Abs. 1 lit. b und c DSGVO). IP-Adressen zur Missbrauchsabwehr werden ausschließlich kryptografisch gehasht (SHA-256) gespeichert.
            </p>
          </section>

          <section>
            <h2 className="text-base font-bold text-black">4. E-Mail-Zustellung &amp; Druckbogen-Erstellung</h2>
            <p className="mt-1">
              Die Erstellung von 10×15-cm- und DIN-A4-Druckbögen findet direkt lokal in Ihrem Browser (HTML5 Canvas / PDF) statt – ohne erneutes Hochladen. Ihre E-Mail-Adresse nutzen wir ausschließlich zur Zustellung des Download-Links sowie von Bestell- und Widerrufsbestätigungen.
            </p>
          </section>

          <section>
            <h2 className="text-base font-bold text-black">5. Ihre Rechte</h2>
            <p className="mt-1">
              Sie haben jederzeit das Recht auf Auskunft, Berichtigung, Löschung, Einschränkung der Verarbeitung sowie Datenübertragbarkeit (Art. 15–20 DSGVO) und das Recht zur Beschwerde bei einer Datenschutz-Aufsichtsbehörde. Schreiben Sie uns hierzu an {SUPPORT_EMAIL}.
            </p>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
