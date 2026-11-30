import type { Metadata } from "next";
import { SITE_NAME } from "@/lib/site";

export function buildDachMetadata({
  path,
  seoTitle,
  metaDescription,
  locale = "de_DE",
}: {
  path: string;
  seoTitle: string;
  metaDescription: string;
  locale?: "de_DE" | "de_AT" | "de_CH";
}): Metadata {
  return {
    title: { absolute: seoTitle },
    description: metaDescription,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale,
      title: seoTitle,
      description: metaDescription,
      url: path,
    },
    twitter: {
      card: "summary_large_image",
      title: seoTitle,
      description: metaDescription,
    },
  };
}
