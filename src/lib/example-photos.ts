/**
 * Verifizierte Beispiel- und Normgrafiken für Startseite, DACH-Dokumente,
 * regionale Seiten (AT/CH) und internationale Visum-Seiten.
 *
 * `cardInset` deckt exakt den inneren Porträt-Kartenbereich ab, damit dieser
 * trotz `mix-blend-multiply` auf dem Außenbereich seine Originalfarben behält.
 */

export interface ExamplePhotoAsset {
  src: string;
  alt: string;
  cardInset: {
    top: string;
    right: string;
    bottom: string;
    left: string;
  };
}

export const EXAMPLE_PHOTOS = {
  biometrisch: {
    src: "https://res.cloudinary.com/dipzpwbbk/image/upload/v1796015051/Biometrisches-Passfoto-online_dzjzju.webp",
    alt: "Biometrisches Passfoto-Beispiel im Format 35 × 45 mm mit weißem Hintergrund und geprüften Kopf- und Augenmaßen",
    cardInset: { top: "24.2%", right: "30.0%", bottom: "18.4%", left: "24.2%" },
  },
  usa: {
    src: "https://res.cloudinary.com/dipzpwbbk/image/upload/v1796015051/us-visum-ds160-foto-example_racpy0.webp",
    alt: "US-Visumfoto-Beispiel (DS-160 & DV-Lottery) im quadratischen Format 2 × 2 Zoll ohne Brille vor weißem Hintergrund",
    cardInset: { top: "24.0%", right: "26.8%", bottom: "18.4%", left: "21.5%" },
  },
  indien: {
    src: "https://res.cloudinary.com/dipzpwbbk/image/upload/v1796015051/Indien-e-Visum-foto_t3ppik.webp",
    alt: "Biometrisches Visumfoto-Beispiel für Indien ohne Brille vor reinweißem Hintergrund mit geprüften Proportionen",
    cardInset: { top: "22.6%", right: "31.2%", bottom: "20.9%", left: "23.9%" },
  },
  schweiz: {
    src: "https://res.cloudinary.com/dipzpwbbk/image/upload/v1796015051/foto-schweiz-online-erstellen_ynxlh9.webp",
    alt: "Biometrisches Passfoto-Beispiel im Format 35 × 45 mm für Führerausweis, SwissPass und Behörden in der Schweiz",
    cardInset: { top: "23.1%", right: "30.3%", bottom: "20.7%", left: "24.5%" },
  },
  australien: {
    src: "https://res.cloudinary.com/dipzpwbbk/image/upload/v1796015051/Australien-Visum-foto-online_ooewuz.webp",
    alt: "Visumfoto-Beispiel für Australien (ImmiAccount, 35 × 45 mm) mit neutralem Gesichtsausdruck und hellem Hintergrund",
    cardInset: { top: "24.4%", right: "30.4%", bottom: "18.4%", left: "24.6%" },
  },
  kanada: {
    src: "https://res.cloudinary.com/dipzpwbbk/image/upload/v1796015051/kanada-visum-foto_x9kygi.webp",
    alt: "Visumfoto-Beispiel für Kanada (IRCC & Working Holiday IEC, 35 × 45 mm) mit zentriertem Porträt vor hellem Hintergrund",
    cardInset: { top: "22.6%", right: "31.0%", bottom: "20.9%", left: "23.8%" },
  },
  tuerkei: {
    src: "https://res.cloudinary.com/dipzpwbbk/image/upload/v1796018321/tu%CC%88rkei-visum-foto-online_oyxu0m.jpg",
    alt: "Biometrisches Visumfoto-Beispiel für die Türkei und e-İkamet im Format 50 × 60 mm vor reinweißem Hintergrund",
    cardInset: { top: "24.1%", right: "29.4%", bottom: "18.4%", left: "23.7%" },
  },
  saudi: {
    src: "https://res.cloudinary.com/dipzpwbbk/image/upload/v1796018321/saudi-srabien-e-visum_u3san5.jpg",
    alt: "Biometrisches Foto-Beispiel für das Saudi-Arabien e-Visum mit religiöser Kopfbedeckung und vollständig sichtbarem Gesicht vor weißem Hintergrund",
    cardInset: { top: "24.1%", right: "30.0%", bottom: "18.4%", left: "24.1%" },
  },
  neuseeland: {
    src: "https://res.cloudinary.com/dipzpwbbk/image/upload/v1796018320/Neuseeland-NZeTA-foto-online_ohhb2e.jpg",
    alt: "Visumfoto-Beispiel für Neuseeland (NZeTA & Online-Visum) mit neutralem Ausdruck, ohne Brille und hellem Hintergrund",
    cardInset: { top: "24.1%", right: "30.9%", bottom: "18.4%", left: "25.0%" },
  },
  china: {
    src: "https://res.cloudinary.com/dipzpwbbk/image/upload/v1796018320/china-isum-foto-33_48_mm_mx8ckl.jpg",
    alt: "China-Visumfoto-Beispiel für das COVA-Portal im Sonderformat 33 × 48 mm mit dunkler Kleidung und sichtbaren Ohren vor weißem Hintergrund",
    cardInset: { top: "24.1%", right: "30.9%", bottom: "18.4%", left: "25.0%" },
  },
  baby: {
    src: "https://res.cloudinary.com/dipzpwbbk/image/upload/v1796018458/baby_nyha2d.jpg",
    alt: "Baby- und Kleinkind-Passfoto-Beispiel im Format 35 × 45 mm mit frontalem Blick, ohne Schnuller und ohne Elternhände vor weißem Hintergrund",
    cardInset: { top: "24.1%", right: "30.0%", bottom: "18.4%", left: "24.1%" },
  },
} as const satisfies Record<string, ExamplePhotoAsset>;

export function findExamplePhotoBySrc(src: string): ExamplePhotoAsset | undefined {
  return Object.values(EXAMPLE_PHOTOS).find((p) => p.src === src);
}
