import { renderOgImage } from "@/lib/og-image";
import { REGIONAL_PAGES } from "@/data/regional-pages";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
const data = REGIONAL_PAGES["oesterreich-passfoto"];

export default function OpenGraphImage() {
  return renderOgImage({
    eyebrow: "Österreich · PassG-DV",
    title: data.h1,
    detail: "Reisepass · Personalausweis · Führerschein · dm AT / BIPA",
  });
}
