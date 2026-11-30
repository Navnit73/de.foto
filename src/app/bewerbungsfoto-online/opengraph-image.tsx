import { renderOgImage } from "@/lib/og-image";
import { DACH_DOC_PAGES } from "@/data/dach-doc-pages";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
const data = DACH_DOC_PAGES["bewerbungsfoto-online"];

export default function OpenGraphImage() {
  return renderOgImage({
    eyebrow: data.breadcrumbLabel,
    title: data.h1,
    detail: "45 × 60 mm · 600 × 800 px · Lebenslauf & Jobportale",
  });
}
