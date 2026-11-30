import type { Metadata } from "next";
import { Poppins, JetBrains_Mono } from "next/font/google";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  style: ["normal", "italic"],
  variable: "--font-poppins",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} — Biometrisches Passfoto & Visumfoto online erstellen`,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "Biometrische Passbilder, Visumfotos und Ausweisfotos für Deutschland, Österreich und die Schweiz online erstellen — exakte Maße, Hintergrundentfernung & 10×15 cm Druckbogen.",
  applicationName: SITE_NAME,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de" className={`${poppins.variable} ${jetbrains.variable}`}>
      <body className="flex min-h-screen flex-col bg-canvas text-ink antialiased selection:bg-cta selection:text-cta-ink">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-cta focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-cta-ink"
        >
          Direkt zum Hauptinhalt springen
        </a>
        {children}
      </body>
    </html>
  );
}
