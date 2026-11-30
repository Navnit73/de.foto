import { renderOgImage } from "@/lib/og-image";
import { DACH_DOC_PAGES } from "@/data/dach-doc-pages";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
const data = DACH_DOC_PAGES["fuehrerschein-foto"];

export default function OpenGraphImage() {
  return renderOgImage({
    eyebrow: "Führerschein & Pflichtumtausch DE",
    title: data.h1,
    detail: "35 × 45 mm · inkl. Umtauschfrist-Rechner 2026–2033",
  });
}
