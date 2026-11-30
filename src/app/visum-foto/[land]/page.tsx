import type { Metadata } from "next";
import { notFound } from "next/navigation";
import VisaPortalStudioView from "@/components/archetypes/VisaPortalStudioView";
import { VISA_PAGES, VISA_SLUGS } from "@/data/visa-pages";
import { SITE_NAME } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return VISA_SLUGS.map((land) => ({ land }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ land: string }>;
}): Promise<Metadata> {
  const { land } = await params;
  const data = VISA_PAGES[land];
  if (!data) return {};

  return {
    title: { absolute: data.seoTitle },
    description: data.metaDescription,
    alternates: { canonical: data.path },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: "de_DE",
      title: data.seoTitle,
      description: data.metaDescription,
      url: data.path,
    },
    twitter: {
      card: "summary_large_image",
      title: data.seoTitle,
      description: data.metaDescription,
    },
  };
}

export default async function VisaCountryPage({
  params,
}: {
  params: Promise<{ land: string }>;
}) {
  const { land } = await params;
  const data = VISA_PAGES[land];
  if (!data) notFound();

  return <VisaPortalStudioView data={data} />;
}
