import { renderOgImage } from "@/lib/og-image";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return renderOgImage({
    eyebrow: "Internationale Visa & ETA",
    title: "Visum-Foto für 12 Länder online erstellen",
    detail: "USA · UK ETA · Indien · China · Russland · Saudi-Arabien · Neuseeland",
  });
}
