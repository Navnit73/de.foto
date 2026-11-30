import type { Metadata } from "next";
import { notFound } from "next/navigation";
import GuideArticleView from "@/components/archetypes/GuideArticleView";
import { GUIDE_PAGES } from "@/data/guide-pages";
import { buildDachMetadata } from "@/lib/page-metadata";

const GUIDE_SLUGS = Object.keys(GUIDE_PAGES);
export const dynamicParams = false;

export function generateStaticParams() {
  return GUIDE_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const data = GUIDE_PAGES[slug];
  if (!data) return {};
  return buildDachMetadata(data);
}

export default async function GuidePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const data = GUIDE_PAGES[slug];
  if (!data) notFound();

  return <GuideArticleView data={data} />;
}
