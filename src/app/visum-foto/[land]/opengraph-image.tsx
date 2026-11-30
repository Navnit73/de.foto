import { renderOgImage } from "@/lib/og-image";
import { VISA_PAGES, VISA_SLUGS } from "@/data/visa-pages";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export function generateStaticParams() {
  return VISA_SLUGS.map((land) => ({ land }));
}

export default async function OpenGraphImage({
  params,
}: {
  params: Promise<{ land: string }>;
}) {
  const { land } = await params;
  const data = VISA_PAGES[land];
  return renderOgImage({
    eyebrow: data ? `Visum-Foto · ${data.countryName}` : "Visum-Foto Studio",
    title: data ? data.h1 : "Visum-Foto online erstellen",
    detail: data ? data.requirements.slice(0, 2).map((r) => r.value).join(" · ") : undefined,
  });
}
