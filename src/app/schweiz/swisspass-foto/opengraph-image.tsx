import { renderOgImage } from "@/lib/og-image";
import { REGIONAL_PAGES } from "@/data/regional-pages";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
const data = REGIONAL_PAGES["schweiz-swisspass"];

export default function OpenGraphImage() {
  return renderOgImage({
    eyebrow: "Schweiz · SBB SwissPass",
    title: data.h1,
    detail: "Halbtax & GA · 600 × 768 px · Sofort-Upload CHF 8.99",
  });
}
