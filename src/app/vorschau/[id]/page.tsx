import type { Metadata } from "next";
import { headers } from "next/headers";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PricingProvider from "@/components/PricingProvider";
import PhotoPreview from "@/components/PhotoPreview";
import { getStandardPricing } from "@/lib/pricing";
import { countryDisplayNameDE, resolveCurrencyFromHeaders } from "@/lib/currency";

export const metadata: Metadata = {
  title: "Ihre Biometrie-Vorschau & Download",
  description: "Prüfen Sie Ihr biometrisches Foto kostenlos in der Vorschau und laden Sie die Datei ohne Wasserzeichen herunter.",
  robots: { index: false, follow: false },
};

export interface VorschauPageProps {
  params: Promise<{ id: string }>;
}

export default async function VorschauPage({ params }: VorschauPageProps) {
  const { id } = await params;
  const { currency, country } = resolveCurrencyFromHeaders(await headers());
  const pricing = getStandardPricing(currency);

  return (
    <>
      <Navbar priceText={pricing.amountFormatted} />
      <main id="main-content" className="flex flex-1 flex-col bg-gray-50 px-4 pt-24 pb-12 sm:px-6 sm:pt-32">
        <section aria-label="Biometrie-Vorschau" className="mx-auto w-full max-w-7xl">
          <PricingProvider initialCurrency={currency} country={country}>
            <PhotoPreview resultId={id} priceCountryName={countryDisplayNameDE(country)} />
          </PricingProvider>
        </section>
      </main>
      <Footer priceText={pricing.amountFormatted} />
    </>
  );
}
