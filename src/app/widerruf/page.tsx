import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WiderrufForm from "@/components/widgets/WiderrufForm";
import { SITE_NAME, SUPPORT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Widerrufsbelehrung & Vertrag widerrufen (§ 356a BGB)",
  description: `Widerrufsbelehrung und elektronische Widerrufsfunktion gemäß § 356a BGB für Bestellungen auf ${SITE_NAME}.`,
  alternates: { canonical: "/widerruf" },
};

export default function WiderrufPage() {
  return (
    <>
      <Navbar ctaHref="/#foto-studio" ctaText="Zum Foto-Studio" />
      <main id="main-content" className="mx-auto w-full max-w-4xl flex-1 px-4 pt-24 pb-12 sm:px-6 sm:pt-32">
        <h1 className="text-3xl font-bold tracking-tight text-black">
          Widerrufsbelehrung &amp; Vertrag widerrufen
        </h1>
        <p className="mt-2 font-mono text-xs text-gray-600">
          Inklusive elektronischer Widerrufsfunktion gemäß § 356a BGB
        </p>

        <div className="mt-6 space-y-6">
          <WiderrufForm />

          <div className="space-y-5 rounded-2xl bg-white p-6 text-sm leading-relaxed text-gray-700 ring-1 ring-gray-200 sm:p-8">
            <section>
              <h2 className="text-base font-bold text-black">Widerrufsrecht</h2>
              <p className="mt-1">
                Sie haben das Recht, binnen vierzehn Tagen ohne Angabe von Gründen diesen Vertrag zu widerrufen. Die Widerrufsfrist beträgt vierzehn Tage ab dem Tag des Vertragsabschlusses.
              </p>
              <p className="mt-2">
                Um Ihr Widerrufsrecht auszuüben, können Sie entweder unsere oben stehende elektronische Widerrufsfunktion („Vertrag widerrufen“) nutzen oder uns per E-Mail an{" "}
                <a href={`mailto:${SUPPORT_EMAIL}`} className="font-semibold text-amber-700 underline underline-offset-4 hover:text-black">
                  {SUPPORT_EMAIL}
                </a>{" "}
                über Ihren Entschluss informieren.
              </p>
            </section>

            <section>
              <h2 className="text-base font-bold text-black">
                Besonderer Hinweis zum vorzeitigen Erlöschen des Widerrufsrechts (§ 356 Abs. 5 BGB)
              </h2>
              <p className="mt-1">
                Bei einem Vertrag über die Bereitstellung von nicht auf einem körperlichen Datenträger befindlichen digitalen Inhalten (hier: sofortiger Download Ihrer hochauflösenden Passfoto-Datei), der den Verbraucher zur Zahlung eines Preises verpflichtet, erlischt Ihr Widerrufsrecht vorzeitig, wenn wir mit der Vertragserfüllung begonnen haben, nachdem Sie ausdrücklich zugestimmt haben, dass wir mit der Ausführung vor Ablauf der Widerrufsfrist beginnen, und Ihre Kenntnis davon bestätigt haben, dass Sie durch diese Zustimmung mit Beginn der Vertragserfüllung Ihr Widerrufsrecht verlieren.
              </p>
            </section>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
