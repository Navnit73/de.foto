import type { GuidePageConfig } from "@/components/archetypes/GuideArticleView";
import { SITE_NAME } from "@/lib/site";

export const GUIDE_PAGES: Record<string, GuidePageConfig> = {
  "passfoto-qr-code": {
    path: "/ratgeber/passfoto-qr-code",
    breadcrumbLabel: "Passfoto mit QR-Code",
    primaryKeyword: "passfoto mit qr code",
    seoTitle: "Passfoto mit QR-Code (BSI TR-03170) — Regeln & Ausnahmen 2026",
    metaDescription:
      "Wann brauchen Sie in Deutschland ein digitales Passfoto mit QR-Code (BSI TR-03170) und wann sind gedruckte/online erstellte Fotos 2026 weiterhin legal?",
    h1: "Passfoto mit QR-Code (BSI TR-03170): Wo es Pflicht ist — und wo nicht",
    intro:
      "Seit dem 1. Mai 2025 nehmen deutsche Bürger- und Ausländerämter für Personalausweise und Reisepässe im Regelfall keine gedruckten Papierbilder mehr an. Viele Verbraucher denken fälschlich, das gelte für alle Dokumente — tatsächlich gibt es klare gesetzliche Grenzen.",
    readingTime: "4 Min. Lesezeit",
    widget: "qr-baum",
    sections: [
      {
        id: "bsi-gesetz",
        heading: "1. Warum Deutschland den QR-Code (Data-Matrix-Code) eingeführt hat",
        paragraphs: [
          "Mit dem Gesetz zur Stärkung der Sicherheit im Pass-, Ausweis- und ausländerrechtlichen Dokumentenwesen wurden digitale Lichtbilder zum Standard erklärt. Ziel ist es, Manipulationen wie sogenanntes „Morphing“ (das digitale Verschmelzen zweier Gesichter zu einem Passfoto) zuverlässig zu verhindern.",
          "Die Technische Richtlinie BSI TR-03170 regelt dafür eine verschlüsselte Cloud-Übertragung: Zertifizierte Fotostudios, teilnehmende Drogeriemärkte (wie dm) oder das Terminal direkt im Bürgeramt (z. B. PointID) laden das Foto hoch. Sie erhalten einen Ausdruck mit Data-Matrix-Code (umgangssprachlich QR-Code), den die Behörde einscannt.",
        ],
      },
      {
        id: "wo-kein-qr",
        heading: "2. Für welche Dokumente weiterhin kein QR-Code nötig ist",
        paragraphs: [
          "Die strikte BSI-TR-03170-Pflicht gilt ausschließlich für hoheitliche Bundesausweise (Personalausweis, Reisepass, elektronischer Aufenthaltstitel eAT). Bei folgenden Dokumenten sind selbst erstellte Online-Fotos und 10×15-cm-Druckabzüge weiterhin regulär zulässig:",
        ],
        bullets: [
          "Deutscher Führerschein (Neuantrag & EU-Pflichtumtausch 2026–2033) sowie Internationaler Führerschein",
          "Elektronische Gesundheitskarte (eGK) bei TK, AOK, Barmer, DAK & IKK (direkter JPG-Upload)",
          "Alle internationalen Visa & elektronischen Einreisegenehmigungen (UK ETA, USA DS-160, Indien e-Visum, China COVA, Russland, Neuseeland NZeTA)",
          "Schwerbehindertenausweis (Versorgungsamt) und Bewerbungsfotos",
          "Österreich (Reisepass, Personalausweis, Führerschein) & Schweiz (Führerausweis, SBB SwissPass)",
        ],
      },
      {
        id: "warnung-fakes",
        heading: "3. Vorsicht vor irreführenden „QR-Code-Apps“ im Internet",
        paragraphs: [
          "Einige Online-Generatoren bewerben Selfies weiterhin pauschal als „gültig für Ihren deutschen Personalausweis“. Das stimmt nach geltendem Recht nicht: Wer einen deutschen Personalausweis oder Reisepass mit einem privat ausgedruckten Foto oder nicht zertifiziertem QR-Code beantragt, wird am Schalter zurückgewiesen.",
          `${SITE_NAME} prüft und formatiert ausschließlich Dokumente, für die selbst aufgenommene Fotos zulässig sind (Führerschein, Visa, eGK, Österreich & Schweiz), und weist bei deutschen Ausweisen klar auf das zertifizierte Verfahren vor Ort hin.`,
        ],
      },
    ],
    comparisonTable: {
      caption: "Schnellübersicht: QR-Code-Pflicht im DACH-Vergleich (Stand 2026)",
      headers: ["Dokument / Land", "QR-Code Pflicht?", "Passender Weg"],
      rows: [
        ["Personalausweis & Reisepass (DE)", "Ja (BSI TR-03170)", "Bürgeramt-Terminal oder zertifizierter Fotograf/dm"],
        ["Führerschein & Int. Führerschein (DE)", "Nein", `35×45-mm-Ausdruck mit ${SITE_NAME} (ca. 0,29 € bei dm)`],
        ["Krankenkasse eGK (DE)", "Nein", "Direkter Online-JPG-Upload im Kassenportal"],
        ["UK ETA & alle Visa (USA, Indien, China)", "Nein", `Exakte Portal-JPEG-Datei mit ${SITE_NAME}`],
        ["Reisepass & ID (Österreich)", "Nein", "Selbstgemachtes 35×45 mm Fotopapier zulässig"],
        ["Führerausweis & SwissPass (Schweiz)", "Nein", "35×45 mm Druck bzw. SwissPass-Upload"],
      ],
    },
    sources: [
      {
        name: "BMI – Personalausweisportal (Digitales Lichtbild)",
        url: "https://www.personalausweisportal.de/Webs/PA/DE/buergerinnen-und-buerger/der-personalausweis/biometrisches-passbild/biometrisches-passbild-node.html",
      },
      {
        name: "BSI – Technische Richtlinie TR-03170",
        url: "https://www.bsi.bund.de/",
      },
      {
        name: "Verbraucherzentrale – Neues zu Passfotos",
        url: "https://www.verbraucherzentrale.de/",
      },
    ],
    faqs: [
      {
        question: "Kann ich zu Hause ein Foto machen und selbst in einen QR-Code für das Bürgeramt umwandeln?",
        answer:
          "Nein. Nach BSI TR-03170 muss sich der Ersteller kryptografisch als zertifizierter Fotodienstleister authentifizieren – private Smartphone-Selfies lassen sich nicht rechtsgültig in die Behörden-Cloud hochladen.",
      },
      {
        question: "Gilt der QR-Code auch für meinen Führerschein-Umtausch?",
        answer:
          "Nein. Die Fahrerlaubnisbehörden akzeptieren für den Führerschein-Umtausch weiterhin klassische biometrische 35×45 mm Passbilder auf Fotopapier.",
      },
    ],
    ctaBanner: {
      heading: "Führerschein, Visum, eGK oder Österreich/Schweiz geplant?",
      body: "Für all diese Dokumente erstellen Sie Ihr normgerechtes Foto hier in 60 Sekunden selbst — mit kostenloser Vorschau vor dem Kauf.",
      href: "/fuehrerschein-foto",
      buttonLabel: "Jetzt Foto kostenlos prüfen",
    },
    relatedLinks: [
      { href: "/digitales-passfoto", label: "Digitales Passfoto", description: "Online-Tool für alle digitalen Formate" },
      { href: "/fuehrerschein-foto", label: "Führerschein-Foto", description: "Inkl. Umtauschfrist-Rechner 2026–2033" },
      { href: "/visum-foto/grossbritannien", label: "UK ETA Foto", description: "600×750 px für Großbritannien" },
      { href: "/oesterreich/passfoto", label: "Passfoto Österreich", description: "Ohne QR-Code legal selbst erstellen" },
    ],
  },

  "passbild-groesse": {
    path: "/ratgeber/passbild-groesse",
    breadcrumbLabel: "Passbild-Größe & Pixel",
    primaryKeyword: "passbild größe",
    seoTitle: "Passbild-Größe in cm, mm & Pixel — Alle Maße für DACH & Visa 2026",
    metaDescription:
      "Wie groß ist ein Passfoto? Komplette Maßtabelle in mm, cm und Pixel (35×45 mm, 51×51 mm, 33×48 mm, 45×45 mm, 50×60 mm) inkl. Kopfhöhe & KB-Grenzen.",
    h1: "Passbild-Größe in mm, cm & Pixel: Die komplette Maßtabelle",
    intro:
      "In Deutschland, Österreich und der Schweiz gilt fast überall das klassische Format 35 × 45 mm (3,5 × 4,5 cm). Doch sobald Sie ein Visum für die USA, China, Japan oder Saudi-Arabien beantragen, ändern sich Seitenverhältnis, Pixelzahl und KB-Limits drastisch.",
    readingTime: "3 Min. Lesezeit",
    widget: "none",
    sections: [
      {
        id: "dach-standard",
        heading: "1. Das DACH-Standardmaß: 35 × 45 mm (3,5 × 4,5 cm)",
        paragraphs: [
          "Für Führerscheine, österreichische Reisepässe, Schweizer Führerausweise, Schengen-Visa und Krankenkassenkarten beträgt das physische Maß exakt 35 mm Breite × 45 mm Höhe (Seitenverhältnis 7:9) ohne weißen Rand.",
          "Bei einer Druckauflösung von 300 DPI entspricht dies exakt 413 × 531 Pixeln. Für digitale Portale wie UK ETA (mind. 600 × 750 px) oder Schengen (630 × 810 px) werden höhere Pixelmaße bei gleichem oder ähnlichem Hochformat gefordert.",
        ],
      },
      {
        id: "kopfgroesse",
        heading: "2. Die entscheidenden Innenmaße (Kopfgröße & Augenlinie)",
        paragraphs: [
          "Nicht nur die Außenkante zählt — die Gesichtshöhe vom Kinn bis zum höchsten Punkt des Kopfes (Scheitel ohne abstehende Haarspitzen) muss im 35×45-mm-Feld zwischen 32 mm und 36 mm liegen (70 % bis 80 % der Bildhöhe).",
        ],
        bullets: [
          "Oberer Randabstand (Scheitel bis Bildkante): ca. 3 bis 5 mm",
          "Augenhöhe (vom unteren Bildrand): ca. 25 bis 31 mm (56 % – 69 %)",
          "Augenabstand auf dem Druck: mindestens 8 mm",
        ],
      },
    ],
    comparisonTable: {
      caption: "Offizielle Passfoto- & Visum-Maße im direkten Vergleich",
      headers: ["Dokument / Land", "Physisch (mm)", "Digital (Pixel)", "Dateigröße"],
      rows: [
        ["DACH Standard (Führerschein, AT, CH)", "35 × 45 mm", "413 × 531 px", "JPEG (300 DPI Druck)"],
        ["Krankenkasse eGK (TK, AOK …)", "35 × 45 mm (Hochformat)", "≥ 300 × 400 px", "≤ 5 MB"],
        ["SwissPass (SBB)", "35 × 45 mm (Hochformat)", "≥ 400 × 512 px", "≤ 6 MB"],
        ["UK ETA & Visum", "35 × 45 mm", "≥ 600 × 750 px", "50 KB – 6 MB"],
        ["USA Visum & DV-Lottery", "51 × 51 mm (2×2\")", "600 × 600 px (1:1)", "≤ 240 KB"],
        ["Indien e-Visum", "51 × 51 mm (1:1)", "350×350 – 1000×1000 px", "10 KB – 300 KB"],
        ["China Visum (COVA)", "33 × 48 mm", "354×472 – 420×560 px", "exakt 40 – 120 KB"],
        ["Russland e-Visum", "35 × 45 mm", "450 × 600 px", "20 – 350 KB"],
        ["Saudi-Arabien e-Visum", "1:1 Quadrat", "exakt 200 × 200 px", "5 – 100 KB"],
        ["Neuseeland NZeTA", "35 × 45 mm", "900 × 1200 px (3:4)", "512 KB – 3,14 MB"],
        ["Japan Visum", "45 × 45 mm", "531 × 531 px", "JPEG / 300 DPI"],
        ["Türkei Ikamet & Konsulat", "50 × 60 mm", "591 × 709 px", "JPEG / 300 DPI"],
        ["Bewerbungsfoto (DACH)", "45 × 60 mm", "600 × 800 px", "≤ 3 MB"],
      ],
    },
    sources: [
      {
        name: "Bundesdruckerei – Fotomustertafel",
        url: "https://www.personalausweisportal.de/",
      },
      {
        name: "oesterreich.gv.at – Passbildkriterien",
        url: "https://www.oesterreich.gv.at/themen/persoenliche_dokumente_und_bestaetigungen/reisepass/Seite.020500.html",
      },
      {
        name: "U.S. Department of State – Photo Tool",
        url: "https://travel.state.gov/content/travel/en/us-visas/visa-information-resources/photos.html",
      },
    ],
    faqs: [
      {
        question: "Wie viel Zentimeter ist ein normales deutsches Passbild?",
        answer: "Genau 3,5 cm breit und 4,5 cm hoch (35 × 45 mm).",
      },
      {
        question: "Wie viele Pixel hat ein 35×45 mm Foto bei 300 DPI?",
        answer: "Bei 300 DPI Druckqualität entspricht 35 × 45 mm genau 413 × 531 Pixeln.",
      },
    ],
    ctaBanner: {
      heading: "Pixel und Millimeter nicht selbst umrechnen?",
      body: `Wählen Sie Ihr Ziel-Dokument im Studio – ${SITE_NAME} passt Kopfhöhe, Pixel und Dateigröße automatisch an.`,
      href: "/#foto-studio",
      buttonLabel: "Format jetzt automatisch zuschneiden",
    },
    relatedLinks: [
      { href: "/biometrisches-passbild", label: "35×45 mm Generator", description: "DACH-Standardfoto sofort erstellen" },
      { href: "/visum-foto/usa", label: "USA 51×51 mm", description: "Quadratisches US-Format" },
      { href: "/visum-foto/china", label: "China 33×48 mm", description: "Exakt 40–120 KB für COVA" },
      { href: "/ratgeber/passfoto-drucken", label: "Druck-Anleitung", description: "Maßstabstreu auf 10×15 cm / A4 drucken" },
    ],
  },

  "passfoto-mit-brille": {
    path: "/ratgeber/passfoto-mit-brille",
    breadcrumbLabel: "Passfoto mit Brille",
    primaryKeyword: "passfoto mit brille",
    seoTitle: "Passfoto mit Brille oder ohne? Alle Regeln für DACH & Visa 2026",
    metaDescription:
      "Wann ist eine Brille auf dem Passbild oder Visumfoto erlaubt und wann streng verboten (z. B. USA, Indien, UK)? Praktische Tipps gegen Spiegelungen.",
    h1: "Passfoto mit Brille oder ohne? Die konkreten Regeln im Überblick",
    intro:
      "Spiegelungen auf Brillengläsern oder dicke Fassungen gehören zu den häufigsten Gründen, warum Pass- und Visumfotos abgelehnt werden. Während Deutschland, Österreich und die Schweiz Brillen unter Auflagen erlauben, verbieten Länder wie die USA oder Indien sie strikt.",
    readingTime: "3 Min. Lesezeit",
    widget: "none",
    sections: [
      {
        id: "wo-verboten",
        heading: "1. Wo Brillen streng verboten sind (unbedingt abnehmen!)",
        paragraphs: [
          "Für internationale Reise- und Visumanträge sollten Sie die Brille fast immer abnehmen, selbst wenn Sie im Alltag ständig eine tragen:",
        ],
        bullets: [
          "USA Visum (DS-160 & DV-Lottery): Strikt verboten seit 2016 — keine Ausnahme ohne ärztliches Attest nach Augen-OP.",
          "Indien e-Visum & Konsularvisum: Brillen werden bei der Portalprüfung regelmäßig abgelehnt.",
          "UK ETA & Großbritannien: GOV.UK rät ausdrücklich zum Abnehmen der Brille.",
          "China, Neuseeland & Australien: Nur bei extrem klarer Sicht akzeptiert — ohne Brille deutlich sicherer.",
        ],
      },
      {
        id: "dach-regeln",
        heading: "2. Wann eine Brille in Deutschland, Österreich & der Schweiz erlaubt ist",
        paragraphs: [
          "Bei Führerscheinen, Krankenkassenkarten (eGK) sowie österreichischen und Schweizer Dokumenten dürfen Sie Ihre normale Sehbrille tragen, sofern vier Bedingungen exakt eingehalten werden:",
        ],
        bullets: [
          "Keinerlei Lichtreflexe oder Spiegelungen auf den Gläsern",
          "Der Brillenrahmen darf weder Pupillen noch Augenbrauen oder Augenpartien verdecken",
          "Keine getönten Gläser, keine selbsttönenden (phototropen) Gläser und keine Sonnenbrille",
          "Beide Augen sind vollständig und scharf erkennbar",
        ],
      },
    ],
    dosAndDonts: {
      dos: [
        "Brille für Visumfotos (USA, Indien, UK ETA, China) immer abnehmen",
        "Beim Fotografieren zu Hause diffuses Tageslicht von vorn nutzen (kein Blitz!)",
        "Bei starker Fehlsichtigkeit ohne Brille: Kamera auf Augenhöhe halten und direkt in die Linse blicken",
      ],
      donts: [
        "Blitzlicht oder direkte Lampe vor den Brillengläsern (erzeugt weiße Reflexflecken)",
        "Dicke Hornbrillen, die das obere Augenlid verdecken",
        "Leicht getönte oder Blaulichtfilter-Gläser mit Blaustich",
      ],
    },
    sources: [
      {
        name: "U.S. Department of State – Glasses Policy",
        url: "https://travel.state.gov/content/travel/en/us-visas/visa-information-resources/photos.html",
      },
      {
        name: "GOV.UK – Photos with glasses",
        url: "https://www.gov.uk/photos-for-passports",
      },
      {
        name: "oesterreich.gv.at – Brillenregelung",
        url: "https://www.oesterreich.gv.at/themen/persoenliche_dokumente_und_bestaetigungen/reisepass/Seite.020500.html",
      },
    ],
    faqs: [
      {
        question: "Muss ich auf dem Führerschein-Foto die Brille tragen, wenn eine Sehhilfe eingetragen ist?",
        answer:
          "Nein. Auch wenn im Führerschein die Schlüsselzahl 01 (Sehhilfe) vermerkt ist, dürfen Sie auf dem biometrischen Passfoto ohne Brille fotografiert sein – das wird von vielen Ämtern sogar empfohlen, um Reflexionen zu vermeiden.",
      },
      {
        question: "Darf ich Kontaktlinsen auf dem Passbild tragen?",
        answer:
          "Klare, ungefärbte Seh-Kontaktlinsen sind immer erlaubt. Farbige Motiv- oder Farblinsen, die die natürliche Augenfarbe verändern, sind hingegen unzulässig.",
      },
    ],
    ctaBanner: {
      heading: "Foto mit oder ohne Brille sofort kostenlos prüfen",
      body: "Laden Sie Ihre Aufnahme in unser Studio und kontrollieren Sie in der vergrößerten Vorschau sofort, ob Augen und Gesichtsfeld optimal liegen.",
      href: "/#foto-studio",
      buttonLabel: "Vorschau jetzt kostenlos testen",
    },
    relatedLinks: [
      { href: "/visum-foto/usa", label: "USA Visum Foto", description: "Strikte Brillenfrei-Regel im CEAC-Portal" },
      { href: "/fuehrerschein-foto", label: "Führerschein-Foto", description: "Ohne Brille trotz Sehhilfe erlaubt" },
      { href: "/ratgeber/passfoto-kleidung-und-regeln", label: "Kleidung & Haare", description: "Worauf Sie vor dem Auslösen achten sollten" },
      { href: "/biometrisches-passbild", label: "Biometrisches Passbild", description: "35×45 mm Check & Zuschnitt" },
    ],
  },

  "passfoto-kleidung-und-regeln": {
    path: "/ratgeber/passfoto-kleidung-und-regeln",
    breadcrumbLabel: "Kleidung & Fotoregeln",
    primaryKeyword: "was anziehen für passfoto",
    seoTitle: "Was anziehen für das Passfoto? Kleidung, Haare, Schmuck & Bart 2026",
    metaDescription:
      "Welche Kleidung auf dem Passbild am besten wirkt, welche Farben verboten sind (kein Weiß!), und was für Haare, Ohrringe, Bart & religiöse Kopfbedeckung gilt.",
    h1: "Was anziehen für ein Passfoto? Kleidung, Haare & Biometrie-Tipps",
    intro:
      "Bei der Kleidung gibt es keine starre Uniform — dennoch entscheidet die richtige Farbwahl darüber, ob automatische Prüfsysteme Ihr Foto sauber erkennen. Ein weißes T-Shirt vor weißem Hintergrund ist beispielsweise ein klassischer Fehler.",
    readingTime: "3 Min. Lesezeit",
    widget: "none",
    sections: [
      {
        id: "farben",
        heading: "1. Die optimale Kleiderfarbe: Kontrast zum hellen Hintergrund",
        paragraphs: [
          "Da der Hintergrund bei fast allen Pass- und Visumfotos weiß oder hellgrau ist, sorgt ein dunkles oder mittelkräftiges Oberteil (Marineblau, Anthrazit, Dunkelgrün, Weinrot oder Schwarz) für eine saubere Abgrenzung der Schultern.",
          "Vermeiden Sie reinweiße Tops oder Hemden (besonders beim China-Visum wird Weiß oft abgelehnt), Neonfarben sowie große Logos oder Schriftzüge im Kragenbereich.",
        ],
      },
      {
        id: "haare-kopf",
        heading: "2. Haare, Schmuck, Bart & Kopfbedeckungen",
        paragraphs: [
          "Wichtigster Grundsatz der Biometrie: Das Gesicht muss von der Kinnspitze bis zum Haaransatz sowie an beiden Seiten vollständig frei liegen.",
        ],
        bullets: [
          "Haare: Lange Haare hinter die Ohren streichen oder zurückbinden — kein Pony über den Augenbrauen.",
          "Schmuck: Kleine Ohrstecker sind unkritisch; große reflektierende Ohrringe, auffällige Halsketten oder Nasen-Piercings können Reflexionen verursachen.",
          "Kopfbedeckungen: Mützen, Caps oder Stirnbänder sind nicht erlaubt. Ausnahmen gelten ausschließlich aus religiösen Gründen (z. B. Hijab) – das Gesicht muss von Kinn bis Stirn frei sichtbar bleiben.",
          "Bart: Ein gepflegter Alltagsbart ist völlig in Ordnung, sofern er Ihrem aktuellen Aussehen entspricht.",
        ],
      },
      {
        id: "gueltigkeit",
        heading: "3. Wie alt darf ein Passfoto maximal sein?",
        paragraphs: [
          "Für fast alle behördlichen Dokumente (Führerschein, Österreich-Pass, Schweizer Ausweis, USA-/Schengen-Visum) gilt ein Höchstalter von 6 Monaten. Für die britische UK ETA darf das Bild sogar maximal 1 Monat alt sein und nicht mit dem Foto im Reisepass übereinstimmen.",
        ],
      },
    ],
    dosAndDonts: {
      dos: [
        "Einfarbiges Oberteil mit Kragen oder normalem Ausschnitt in Dunkelblau, Grau oder Schwarz",
        "Haare hinter die Ohren kämmen, Stirn und Augenbrauen freihalten",
        "Alltägliches, dezentes Make-up ohne Glitzer oder extreme Konturierung",
      ],
      donts: [
        "Weißes T-Shirt oder trägerlose Tops (im engen Porträtausschnitt wirkt man schnell unbekleidet)",
        "Uniformen, Tarnmuster oder große Marken-Prints",
        "Kopfhörer, Caps, Haarreifen mit großen Schleifen oder Schönheitsfilter",
      ],
    },
    sources: [
      {
        name: "Personalausweisportal – Fotomustertafel",
        url: "https://www.personalausweisportal.de/",
      },
      {
        name: "fedpol Schweiz – Fotomustertafel",
        url: "https://www.fedpol.admin.ch/",
      },
    ],
    faqs: [
      {
        question: "Darf man auf einem Passfoto ein weißes T-Shirt tragen?",
        answer:
          "Es ist nicht ausdrücklich in jedem Land verboten, führt aber bei automatischer Hintergrund-Erkennung (insbesondere bei China-, USA- und e-Visum-Portalen) häufig zu Fehlern. Wählen Sie besser eine dunklere Farbe.",
      },
      {
        question: "Sind religiöse Kopfbedeckungen erlaubt?",
        answer:
          "Ja, sowohl im gesamten DACH-Raum als auch bei den meisten Visumportalen sind religiöse Kopfbedeckungen zulässig, solange das gesamte Gesicht von Kinn bis Stirn ohne Schatten sichtbar ist.",
      },
    ],
    ctaBanner: {
      heading: "Aufnahme gemacht? Jetzt in 60 Sekunden prüfen",
      body: "Testen Sie Ihr Foto kostenlos in unserem Studio — wir stellen den Hintergrund automatisch frei und zeigen die exakte Biometrie-Vorschau.",
      href: "/#foto-studio",
      buttonLabel: "Foto jetzt kostenlos prüfen",
    },
    relatedLinks: [
      { href: "/ratgeber/passfoto-mit-brille", label: "Passfoto mit Brille", description: "Wann Sie die Brille abnehmen müssen" },
      { href: "/ratgeber/passbild-groesse", label: "Maße & Pixel", description: "Alle Größen in mm, cm und Pixel" },
      { href: "/bewerbungsfoto-online", label: "Bewerbungsfoto", description: "Business-Tipps für den Lebenslauf" },
      { href: "/fuehrerschein-foto", label: "Führerschein-Foto", description: "Inkl. Umtauschfrist-Rechner" },
    ],
  },

  "passfoto-drucken": {
    path: "/ratgeber/passfoto-drucken",
    breadcrumbLabel: "Passfoto selber drucken",
    primaryKeyword: "passfoto selber ausdrucken",
    seoTitle: "Passfoto selber ausdrucken (10×15 cm bei dm/Rossmann & DIN A4)",
    metaDescription:
      "Passbilder günstig drucken: fertiger 10×15-cm-Bogen bei dm, Rossmann, BIPA oder Migros (ab 0,29 €) oder maßstabsgetreu auf DIN A4 zu Hause ausdrucken.",
    h1: "Passfoto selber ausdrucken: 10×15 cm in der Drogerie & DIN A4 zu Hause",
    intro:
      "Warum 6 bis 15 Euro am Drogerie-Passbildautomaten zahlen? Wenn Sie ein zulässiges Dokument (z. B. Führerschein, internationaler Führerschein, Visum, Österreich-Pass oder Schweizer Führerausweis) benötigen, drucken Sie unseren 10×15-cm-Bogen als ganz normales Foto für ca. 0,29 € aus.",
    readingTime: "3 Min. Lesezeit",
    widget: "druck-studio",
    sections: [
      {
        id: "drogerie-trick",
        heading: "1. Der 0,29-€-Sofortdruck bei dm, Rossmann, Müller, BIPA & Migros",
        paragraphs: [
          "An Fotostationen in Drogerien gibt es zwei Menüs: „Passbilder“ (teuer, ca. 5,95 € bis 9,95 €) und „Standard-Fotoabzüge / Sofortfoto 10×15 cm“ (ca. 0,27 € bis 0,39 € pro Bild). Weil unser Bogen exakt 10 × 15 cm bei 300 DPI misst und bereits 4 bzw. 6 fertige Passbilder enthält, wählen Sie einfach das normale 10×15 cm Foto!",
        ],
        bullets: [
          "Datei per USB-Kabel, WLAN-Übertragung oder USB-Stick ans Fototerminal senden.",
          "Format „10 × 15 cm Sofortdruck“ ohne automatisches „Optimieren/Zuschneiden“ wählen.",
          "Zuhause mit scharfer Schere oder Cutter entlang der feinen Schnittmarken exakt auf 35 × 45 mm trennen.",
        ],
      },
      {
        id: "heimdrucker-a4",
        heading: "2. Maßstabsgetreu zu Hause auf DIN A4 ausdrucken",
        paragraphs: [
          "Wenn Sie einen Farbtintenstrahl-Drucker und glattes Fotopapier (mind. 200 g/m²) zu Hause haben, nutzen Sie unseren PDF-Export für DIN A4. Entscheidend ist die Druckereinstellung: Deaktivieren Sie unbedingt „An Seite anpassen / Verkleinern“ und wählen Sie „Tatsächliche Größe / 100 % Skalierung“.",
        ],
      },
    ],
    dosAndDonts: {
      dos: [
        "Glattes, glänzendes oder halbmattes Fotopapier verwenden",
        "Beim Terminaldruck eventuelle „Auto-Bildoptimierung / Ränder abschneiden“ deaktivieren",
        "Beim A4-PDF immer mit 100 % Skalierung drucken und nachmessen (35 × 45 mm)",
      ],
      donts: [
        "Normales 80 g/m² Kopierpapier (wird von jeder Behörde sofort abgelehnt)",
        "Strukturiertes Seidenraster-Fotopapier",
        "Selbstgedruckte Papierfotos für deutsche Personalausweise/Reisepässe mitnehmen (BSI TR-03170)",
      ],
    },
    sources: [
      {
        name: "dm Fotoparadies – Sofortdruck Formate",
        url: "https://www.dm.de/",
      },
      {
        name: "oesterreich.gv.at – Papierqualität Passfoto",
        url: "https://www.oesterreich.gv.at/themen/persoenliche_dokumente_und_bestaetigungen/reisepass/Seite.020500.html",
      },
    ],
    faqs: [
      {
        question: "Darf ich das fertige Passfoto auf normales Druckerpapier drucken?",
        answer:
          "Nein. Behörden akzeptieren ausschließlich echtes, glattes Fotopapier (glänzend oder halbmatt). Nutzen Sie entweder Fotopapier im Heimdrucker oder drucken Sie unseren 10×15-cm-Bogen für ca. 0,29 € direkt bei dm, Rossmann, Müller oder BIPA aus.",
      },
      {
        question: "Bleibt das 35×45-mm-Maß am Drogerie-Terminal exakt erhalten?",
        answer:
          "Ja, sofern Sie den 10×15-cm-Bogen als 10×15-cm-Sofortdruck ausgeben und darauf achten, dass das Terminal keinen starken Zoom-Beschnitt aktiviert.",
      },
    ],
    ctaBanner: {
      heading: "Foto normgerecht zuschneiden – Druckbogen direkt inklusive",
      body: "Laden Sie Ihr Ausgangsbild im Studio hoch: Wir entfernen den Hintergrund, richten den Kopf aus und erstellen Ihren 10×15-cm- sowie DIN-A4-Druckbogen automatisch.",
      href: "/#foto-studio",
      buttonLabel: "Jetzt Foto im Studio anpassen",
    },
    relatedLinks: [
      { href: "/fuehrerschein-foto", label: "Führerschein-Foto", description: "Ideal für den 10×15-cm-Druckbogen" },
      { href: "/oesterreich/passfoto", label: "Passfoto Österreich", description: "Inkl. BIPA & dm AT Druckhinweisen" },
      { href: "/ratgeber/passbild-groesse", label: "Passbild-Größe", description: "Alle Maße in mm, cm & Pixel" },
      { href: "/ratgeber/passfoto-qr-code", label: "QR-Code Regeln (DE)", description: "Wann kein Druck erlaubt ist" },
    ],
  },
};
