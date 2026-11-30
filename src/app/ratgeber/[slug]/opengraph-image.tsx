import { renderOgImage } from "@/lib/og-image";
import { GUIDE_PAGES } from "@/data/guide-pages";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return Object.keys(GUIDE_PAGES).map((slug) => ({ slug }));
}

export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const data = GUIDE_PAGES[slug];
  return renderOgImage({
    eyebrow: data ? `Ratgeber · ${data.breadcrumbLabel}` : "Passfoto-Ratgeber",
    title: data ? data.h1 : "Passfoto-Regeln & Maße",
    detail: data ? data.readingTime : undefined,
  });
}
