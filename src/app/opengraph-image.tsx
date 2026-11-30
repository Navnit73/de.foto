import { renderOgImage } from "@/lib/og-image";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return renderOgImage({
    eyebrow: "DE · AT · CH Präzisions-Studio",
    title: "Passfoto & Visumfoto online erstellen",
    detail: "Führerschein · UK ETA · Visa · eGK · 10×15 cm Druckbogen",
  });
}
