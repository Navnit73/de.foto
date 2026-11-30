import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Seite nicht gefunden (404)",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <>
      <Navbar ctaHref="/#foto-studio" ctaText="Zum Foto-Studio" />
      <main id="main-content" className="mx-auto flex max-w-xl flex-1 flex-col items-center justify-center px-4 pt-28 pb-20 text-center">
        <p className="font-mono text-sm font-bold text-amber-700">FEHLER 404</p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-black">Seite nicht gefunden</h1>
        <p className="mt-3 text-sm leading-relaxed text-gray-600">
          Die angeforderte URL existiert nicht oder wurde verschoben. Wählen Sie direkt das passende Dokument auf der Startseite aus.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex min-h-11 items-center justify-center rounded-xl bg-amber-400 px-6 py-3 text-sm font-semibold text-black transition-colors hover:bg-amber-500 active:bg-amber-500"
        >
          Zur Startseite
        </Link>
      </main>
      <Footer />
    </>
  );
}
