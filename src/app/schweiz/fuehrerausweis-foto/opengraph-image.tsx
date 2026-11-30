import { renderOgImage } from "@/lib/og-image";
import { REGIONAL_PAGES } from "@/data/regional-pages";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
const data = REGIONAL_PAGES["schweiz-fuehrerausweis"];

export default function OpenGraphImage() {
  return renderOgImage({
    eyebrow: "Schweiz · fedpol Norm",
    title: data.h1,
    detail: "35 × 45 mm · Führerausweis & Gemeinde-ID · CHF 8.99",
  });
}
