import type { RegionalDachPageConfig } from "@/components/archetypes/RegionalDachView";
import { SITE_NAME } from "@/lib/site";

export const REGIONAL_PAGES: Record<string, RegionalDachPageConfig> = {
  "oesterreich-passfoto": {
    country: "AT",
    path: "/oesterreich/passfoto",
    breadcrumbLabel: "Passfoto Österreich",
    primaryKeyword: "passfoto österreich",
    seoTitle: "Passfoto Österreich (Reisepass, Personalausweis & Führerschein)",
    metaDescription:
      "Österreichisches Passfoto (35×45 mm) legal selbst erstellen: gültig für Reisepass, Personalausweis & Führerschein nach PassG-DV – sofort druckbar bei dm AT & BIPA.",
    h1: "Passfoto Österreich online erstellen – Reisepass, Personalausweis & Führerschein",
    intro:
      "Anders als in Deutschland dürfen biometrische Passfotos in Österreich weiterhin selbst erstellt werden: Die Passgesetz-Durchführungsverordnung schreibt lediglich die exakten Kriterien vor, nicht den Fotografen.",
    documentId: "oesterreich-pass",
    ctaLabel: "Österreich-Passfoto prüfen",
    priceText: "7,99 €",
    allowedDocs: [
      "Österreichischer Reisepass (Magistrat / BH)",
      "Österreichischer Personalausweis",
      "Führerschein (Österreich)",
      "UK ETA, USA- & Indien-Visum",
    ],
    excludedDocs: [
      "e-card (Fotoerfassung direkt an Registrierungsstelle)",
    ],
    printStores: [
      "dm drogerie markt Österreich: 10×15-cm-Sofortdruck am CEWE-/Kodak-Terminal (ab ca. 0,29 €)",
      "BIPA & Hartlauer Fotostationen: Bogen als Standardfoto 10 × 15 cm ausdrucken",
      "Wichtig bei der Papierwahl: Glattes, glänzendes oder halbmattes Fotopapier (kein Seidenraster)",
    ],
    authorityName: "Passgesetz-Durchführungsverordnung (PassG-DV) & WKO",
    authoritySummary:
      "Das österreichische Passbild misst 35 × 45 mm mit einem Kopfanteil von ca. zwei Dritteln bis maximal 80 % (Augenabstand mind. 8 mm). Der Hintergrund muss einfärbig und hell sein (ideal: neutrales Hellgrau oder Weiß ohne Muster und Schatten). Das Foto darf maximal 6 Monate alt sein und keine digitale Hautglättung enthalten.",
    faqs: [
      {
        question: "Darf man das Reisepass-Foto in Österreich 2026 wirklich selbst machen?",
        answer:
          "Ja. Die österreichische Passgesetz-Durchführungsverordnung (PassG-DV) schreibt ausschließlich Qualität, Größe (35 × 45 mm) und Biometrie vor – nicht, dass ein Fotostudio das Bild aufnehmen muss. Mit unserem geprüften 10×15-cm-Ausdruck auf glattem Fotopapier sparen Sie den Weg zum Fotografen.",
      },
      {
        question: "Gilt das Foto auch für die österreichische e-card?",
        answer:
          "Nein. Für die e-card werden Fotos direkt an einer offiziellen Registrierungsstelle aufgenommen oder automatisch aus dem Passregister übernommen.",
      },
      {
        question: "Welche Hintergrund- und Papierregeln prüfen Magistrat und Bezirkshauptmannschaft?",
        answer:
          "Das Bild muss scharf, ohne Schlagschatten, mit neutralem Gesicht und geschlossenem Mund auf glattem Fotopapier (ohne Seidenrasterstruktur) gedruckt sein.",
      },
    ],
    relatedLinks: [
      { href: "/visum-foto/grossbritannien", label: "UK ETA Foto (AT)", description: "Pflichtfoto für Österreich-Reisende nach UK" },
      { href: "/baby-passfoto", label: "Kinderpass Österreich", description: "Baby- und Kinderfotos entspannt zu Hause erstellen" },
      { href: "/ratgeber/passfoto-drucken", label: "Druckbogen-Guide", description: "10 × 15 cm bei dm AT & BIPA drucken" },
      { href: "/schweiz/fuehrerausweis-foto", label: "Führerausweis Schweiz", description: "Vorgaben für die Schweiz" },
    ],
  },

  "schweiz-fuehrerausweis": {
    country: "CH",
    path: "/schweiz/fuehrerausweis-foto",
    breadcrumbLabel: "Führerausweis Schweiz",
    primaryKeyword: "führerausweis foto schweiz",
    seoTitle: "Führerausweis-Foto Schweiz (35×45 mm) & Gemeinde-ID online erstellen",
    metaDescription:
      "Passfoto für den Schweizer Führerausweis und die klassische Gemeinde-ID im 35×45-mm-Mass online erstellen (CHF 8.99). Gemäss fedpol-Fotomustertafel.",
    h1: "Führerausweis-Foto Schweiz online erstellen (35 × 45 mm)",
    intro:
      "Für das Gesuch um den Schweizer Führerausweis (Strassenverkehrsamt) sowie für die traditionelle Identitätskarte ohne Chip bei der Wohngemeinde können Sie Ihr biometrisches 35×45-mm-Passfoto ganz bequem selbst am Smartphone erstellen.",
    documentId: "schweiz-fuehrerausweis",
    ctaLabel: "Schweizer Foto prüfen",
    priceText: "CHF 8.99",
    swissSpelling: true,
    allowedDocs: [
      "Schweizer Führerausweis (Kreditkartenformat)",
      "Lernfahrausweis-Gesuch beim Strassenverkehrsamt",
      "Klassische Identitätskarte (ohne Chip) bei Gemeinde",
      "Internationale Visa & UK ETA",
    ],
    excludedDocs: [
      "Schweizer Pass & neue biometrische Chip-ID (ab Nov. 2026 im Passbüro)",
      "Ausländerausweis (Erfassung beim Migrationsamt)",
    ],
    printStores: [
      "Migros (M-Budget/Fotostation), Coop & Interdiscount: 10×15-cm-Bogen sofort drucken",
      "CEWE / Online-Upload bei kantonalen Strassenverkehrsämtern direkt als 413×531-px-JPEG",
      "Einmalzahlung in CHF – ohne Abo oder Postwartezeit",
    ],
    authorityName: "fedpol-Fotomustertafel & Strassenverkehrsamt",
    authoritySummary:
      "Gemäss Schweizer Fotomustertafel beträgt das Format 35 × 45 mm im Hochformat mit einer Kopfhöhe (Kinn bis Scheitel) von 70 bis 80 % (29–34 mm). Hintergrund einfarbig hell (Weiss oder Hellgrau), neutraler Gesichtsausdruck, Mund geschlossen, keine Spiegelungen auf Brillengläsern.",
    faqs: [
      {
        question: "Kann ich mein Passfoto für den Schweizer Pass selbst mitbringen?",
        answer:
          "Nein. Für den Schweizer Pass, die neue biometrische Identitätskarte (mit Chip, Einführung ab November 2026) und den Ausländerausweis werden die biometrischen Daten immer direkt vor Ort im kantonalen Passbüro bzw. Migrationsamt aufgenommen.",
      },
      {
        question: "Wofür akzeptieren Schweizer Ämter das online erstellte Passfoto?",
        answer:
          "Voll anerkannt für den Schweizer Führerausweis / Lernfahrausweis (Strassenverkehrsamt), die klassische Gemeinde-ID ohne Chip, den SBB SwissPass sowie alle internationalen Visa (UK ETA, USA, Indien, China).",
      },
      {
        question: "Wie bezahle ich in der Schweiz?",
        answer:
          "Transparent mit einer Einmalzahlung von CHF 8.99 per PayPal oder Kredit-/Debitkarte – die Vorschau vor dem Kauf ist gratis.",
      },
    ],
    relatedLinks: [
      { href: "/schweiz/swisspass-foto", label: "SBB SwissPass Foto", description: "Digitales Foto für Halbtax & GA" },
      { href: "/visum-foto/grossbritannien", label: "UK ETA Foto (CH)", description: "Seit 2025 auch für Schweizer Pflicht" },
      { href: "/visum-foto/usa", label: "USA Visum Foto", description: "51×51 mm (2×2 Zoll) für US-Visa" },
      { href: "/oesterreich/passfoto", label: "Passfoto Österreich", description: "Vorgaben für Österreich" },
    ],
  },

  "schweiz-swisspass": {
    country: "CH",
    path: "/schweiz/swisspass-foto",
    breadcrumbLabel: "SwissPass Foto",
    primaryKeyword: "swisspass foto erstellen",
    seoTitle: "SwissPass-Foto (SBB Halbtax & GA) direkt passend online erstellen",
    metaDescription:
      "SwissPass-Foto für SBB Halbtax, GA oder Verbundabo zu Hause erstellen: mindestens 400×512 px, sauberer heller Hintergrund, sofort auf sbb.ch hochladen.",
    h1: "SwissPass-Foto für SBB Halbtax & GA online erstellen",
    intro:
      `Für die Bestellung oder Erneuerung Ihres SwissPass (Halbtax, Generalabonnement oder regionales ÖV-Abo) laden Sie ein aktuelles Hochformat-Foto direkt im SBB-Kundenkonto hoch. ${SITE_NAME} schneidet Ihr Smartphone-Porträt exakt auf die SBB-Vorgaben zu und entfernt störende Hintergründe.`,
    documentId: "schweiz-swisspass",
    ctaLabel: "SwissPass-Foto prüfen",
    priceText: "CHF 8.99",
    swissSpelling: true,
    allowedDocs: [
      "SBB SwissPass (Halbtax & Generalabonnement GA)",
      "ZVV, PostAuto, TPG & alle Schweizer ÖV-Verbünde",
      "Digitaler Upload auf swisspass.ch / sbb.ch",
    ],
    excludedDocs: [
      "Schweizer Pass & biometrische Chip-ID (Passbüro vor Ort)",
    ],
    printStores: [
      "Kein Ausdruck nötig: Laden Sie unsere 600×768-px-JPEG-Datei direkt bei swisspass.ch hoch",
      "Bei Bedarf am SBB-Schalter: 10×15-cm-Druckbogen direkt im Paket enthalten",
    ],
    authorityName: "SBB / SwissPass Foto-Richtlinien",
    authoritySummary:
      "Die SBB verlangt ein aktuelles frontales Porträt im Hochformat (Verhältnis 35:45) mit einer Mindestauflösung von 400 × 512 Pixeln und maximal 6 MB Dateigrösse (JPG/PNG). Keine Sonnenbrillen, keine Beauty-Filter und kein abfotografiertes altes Papierfoto.",
    faqs: [
      {
        question: "Warum meldet sbb.ch oft «Ihr Bild hat ein falsches Format»?",
        answer:
          "Meist stimmt das Seitenverhältnis nicht (Handyfotos sind oft 4:3 oder 16:9 statt 35:45), oder die Datei ist nach dem Zuschneiden zu klein. Wir liefern ein sauberes 600×768-px-JPEG im exakten Hochformat.",
      },
      {
        question: "Muss ich auf dem SwissPass-Foto streng ernst schauen?",
        answer:
          "Der Kopf muss frontal ausgerichtet sein, und beide Augen müssen vollständig erkennbar sein – ein neutraler bis leicht freundlicher Gesichtsausdruck ohne Sonnenbrille und ohne Filter funktioniert problemlos.",
      },
    ],
    relatedLinks: [
      { href: "/schweiz/fuehrerausweis-foto", label: "Führerausweis Schweiz", description: "35×45 mm für das Strassenverkehrsamt" },
      { href: "/visum-foto/grossbritannien", label: "UK ETA Foto (CH)", description: "Digitalfoto für Grossbritannien-Reisen" },
      { href: "/ratgeber/passfoto-kleidung-und-regeln", label: "Foto-Regeln", description: "Tipps für optimales Licht zu Hause" },
      { href: "/bewerbungsfoto-online", label: "Bewerbungsfoto", description: "45×60-mm-Porträt für den Lebenslauf" },
    ],
  },
};
