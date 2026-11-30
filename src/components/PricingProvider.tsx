"use client";

import { createContext, useContext, useMemo, useState } from "react";
import { getStandardPricing, type SinglePlanPricing } from "@/lib/pricing";
import { BASE_CURRENCY, isSupportedCurrency, type CurrencyCode } from "@/lib/currency";

export interface PricingContextValue {
  currency: CurrencyCode;
  country: string | null;
  pricing: SinglePlanPricing;
  setCurrency: (currency: string) => void;
}

export interface PricingProviderProps {
  initialCurrency: CurrencyCode;
  country: string | null;
  children: React.ReactNode;
}

const PricingContext = createContext<PricingContextValue | null>(null);

export default function PricingProvider({
  initialCurrency,
  country,
  children,
}: PricingProviderProps) {
  const [currency, setCurrencyState] = useState<CurrencyCode>(initialCurrency);

  const value = useMemo<PricingContextValue>(
    () => ({
      currency,
      country,
      pricing: getStandardPricing(currency),
      setCurrency: (next: string) => {
        const code = next?.toUpperCase();
        if (isSupportedCurrency(code)) setCurrencyState(code);
      },
    }),
    [currency, country]
  );

  return <PricingContext.Provider value={value}>{children}</PricingContext.Provider>;
}

export function usePricing(): PricingContextValue {
  const ctx = useContext(PricingContext);
  return (
    ctx ?? {
      currency: BASE_CURRENCY,
      country: null,
      pricing: getStandardPricing(BASE_CURRENCY),
      setCurrency: () => {},
    }
  );
}
