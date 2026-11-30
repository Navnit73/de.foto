import type { VisaPageConfig } from "@/components/archetypes/VisaPortalStudioView";

export const VISA_PAGES: Record<string, VisaPageConfig> = {
  usa: {
    slug: "usa",
    path: "/visum-foto/usa",
    countryName: "USA",
    // Primary: foto visum usa
    // Secondary: foto für usa visum · foto für visum usa · foto usa visum · us visa foto
    //            visum foto usa · visum usa foto · usa visum foto · amerikanisches visum foto
    primaryKeyword: "foto visum usa",
    seoTitle: "Foto Visum USA erstellen – 51×51 mm / 600×600 px (DS-160)",
    metaDescription:
      "Foto Visum USA online erstellen: 51×51 mm (2×2 Zoll), 600×600 px, ≤ 240 KB, ohne Brille. Für DS-160, B1/B2, F1, J1 & DV-Lottery. Kostenlos prüfen.",
    h1: "Foto Visum USA erstellen – DS-160 & DV-Lottery",
    intro:
      "Für Ihr amerikanisches Visum Foto verlangt das US-Außenministerium ein exakt quadratisches 2×2-Zoll-Bild (51 × 51 mm) mit reinweißem Hintergrund und strengen Grenzen für Kopf- und Augenposition. Laden Sie ein Smartphone-Foto hoch, prüfen Sie die Vorschau kostenlos und erhalten Sie das Visum Foto für die USA als DS-160- und DV-Lottery-konforme 600×600-px-Datei – plus 10×15-cm-Druckbogen für das Konsulat.",
    documentId: "visum-usa",
    portalName: "CEAC / DS-160 & DV-Lottery Portal",
    requirements: [
      { label: "Foto USA Visum – Maß", value: "51 × 51 mm (2 × 2 Zoll)" },
      { label: "Digitale Pixel", value: "600 × 600 px (1:1)" },
      { label: "Max. Dateigröße", value: "≤ 240 KB (JPEG)" },
      { label: "Kopfhöhe", value: "50 % – 69 % der Bildhöhe" },
      { label: "Brille", value: "Strikt verboten (seit 2016)" },
      { label: "Hintergrund", value: "Reinweiß, schattenfrei" },
    ],
    portalErrors: [
      {
        errorText: "„Image dimensions must be square (600×600 px to 1200×1200 px)“",
        fix: "Standard-Passbilder (35 × 45 mm) sind im Hochformat und werden im CEAC-Portal sofort blockiert. Unser Export für Ihr USA Visum Foto liefert exakt 600 × 600 Pixel im Verhältnis 1:1.",
      },
      {
        errorText: "„File size exceeds 240 KB maximum“",
        fix: "Moderne Smartphone-Kameras erzeugen 3–8 MB große Dateien. Unsere Komprimierung skaliert die JPEG-Datei bei hoher Bildschärfe automatisch unter 240 KB.",
      },
      {
        errorText: "„Background is not uniform / head height out of range“",
        fix: "Wir ersetzen den Raumhintergrund durch Reinweiß und positionieren Ihre Augenlinie exakt zwischen 56 % und 69 % vom unteren Rand.",
      },
    ],
    notes: [
      "Brillen sind bei US-Visumfotos seit November 2016 generell unzulässig (einzige Ausnahme: dokumentierte medizinische Gründe mit ärztlichem Attest).",
      "Das Foto darf maximal 6 Monate alt sein und muss Ihr aktuelles Erscheinungsbild zeigen.",
      "Keine Retusche, keine Beauty-Filter und keine Uniform oder Kleidung, die an eine Uniform erinnert. Kopfbedeckungen sind nur aus religiösen oder medizinischen Gründen erlaubt, das Gesicht muss dabei komplett frei bleiben.",
      "Falls Sie beim Konsulatstermin in Frankfurt, München, Berlin, Wien oder Bern zusätzlich ein gedrucktes 51×51-mm-Foto mitbringen müssen, nutzen Sie den enthaltenen 10×15-cm-Druckbogen.",
    ],
    faqs: [
      {
        question: "Welche Maße braucht ein Foto für das USA Visum (DS-160)?",
        answer:
          "Digital benötigt das CEAC-Portal ein quadratisches JPEG mit mindestens 600 × 600 Pixeln und maximal 240 KB. Gedruckt für das Konsulat gilt 2 × 2 Zoll (51 × 51 mm), der Kopf nimmt 50–69 % der Bildhöhe ein.",
      },
      {
        question: "Kann ich das Foto für das US-Visum selber mit dem Smartphone machen?",
        answer:
          "Ja. Fotografieren Sie sich bei Tageslicht vor einer hellen Wand (Frontkamera ca. 40–50 cm, Rückkamera 1–2 m Abstand), laden Sie das Bild hoch und wählen Sie „USA Visum“. Hintergrund, Zuschnitt, Pixelmaß und Dateigröße werden automatisch angepasst. Nutzen Sie keinen Porträtmodus und keine Filter.",
      },
      {
        question: "Darf ich für das US-Visum eine Brille tragen?",
        answer:
          "Nein. Das U.S. Department of State lehnt Fotos mit Brille bei DS-160- und DV-Lottery-Anträgen ausnahmslos ab (außer mit ärztlichem Attest nach Augen-OP).",
      },
      {
        question: "Darf ich auf dem Visum Foto für die USA lächeln?",
        answer:
          "Am sichersten ist ein neutraler Gesichtsausdruck mit geschlossenem Mund und beiden Augen offen. Ein auffälliges Lächeln mit Zähnen oder eine Grimasse kann zur Ablehnung führen.",
      },
      {
        question: "Funktioniert die Datei auch für die GreenCard DV-Lottery?",
        answer:
          "Ja. Die DV-Lottery verwendet dieselbe technische Norm (600 × 600 px, 1:1, ≤ 240 KB, sRGB-JPEG).",
      },
      {
        question: "Brauche ich für ESTA ein Passfoto?",
        answer:
          "Für die normale ESTA-Reisegenehmigung wird in der Regel nur die Reisepass-Datenseite benötigt; für alle echten Visa (B1/B2, F1, J1, L1, H1B) und die DV-Lottery ist das 2×2 Zoll Foto Pflicht.",
      },
      {
        question: "Wo kann ich ein Foto für das USA Visum ausdrucken – Fotoautomat oder Drogerie?",
        answer:
          "Laden Sie den 10×15-cm-Druckbogen herunter und drucken Sie ihn auf Fotopapier am Fototerminal einer Drogerie aus. Ein gewöhnlicher Bürodruck auf Normalpapier ist für das Konsulat nicht geeignet. Für den Online-Antrag im CEAC-Portal reicht die digitale JPEG-Datei.",
      },
      {
        question: "Darf ich Kopfbedeckung tragen und was darf ich anziehen?",
        answer:
          "Kopfbedeckungen sind nur aus religiösen oder medizinischen Gründen zulässig und müssen Kinn bis Stirn frei lassen. Uniformen und Kleidung, die an eine Uniform erinnert (z. B. Tarnmuster), sollten Sie vermeiden; ansonsten gibt es keine Kleiderordnung.",
      },
    ],
    relatedLinks: [
      { href: "/visum-foto/grossbritannien", label: "UK ETA Foto", description: "Pflichtfoto für Großbritannien (600×750 px)" },
      { href: "/visum-foto/kanada", label: "Kanada Visum", description: "IRCC & Working Holiday IEC Spezifikation" },
      { href: "/visum-foto/indien", label: "Indien e-Visum", description: "1:1 Quadrat-Format für indianvisaonline" },
      { href: "/ratgeber/passfoto-mit-brille", label: "Brillen-Regeln", description: "Wo Brillen erlaubt oder verboten sind" },
    ],
  },

  grossbritannien: {
    slug: "grossbritannien",
    path: "/visum-foto/grossbritannien",
    countryName: "Großbritannien (UK ETA)",
    primaryKeyword: "uk eta foto",
    seoTitle: "UK ETA Foto & Großbritannien Visum (600×750 px) online erstellen",
    metaDescription:
      "Digitales UK ETA Foto für Großbritannien (Pflicht seit April 2025 für DE/AT/CH): exakt 600×750 px, 50 KB–6 MB, heller Hintergrund. Kostenlos prüfen!",
    h1: "UK ETA Foto & Großbritannien-Visum online erstellen",
    intro:
      "Seit April 2025 benötigen alle Staatsangehörigen aus Deutschland, Österreich und der Schweiz für die Einreise nach Großbritannien eine elektronische UK ETA. Statt umständlicher Kameraversuche in der App laden Sie hier ein klares Foto hoch und erhalten eine geprüfte GOV.UK-konforme Datei.",
    documentId: "visum-uk-eta",
    portalName: "UK ETA / UKVI Online-Portal",
    requirements: [
      { label: "Mindestauflösung", value: "600 × 750 px (4:5)" },
      { label: "Dateigröße", value: "50 KB – 6 MB (JPEG)" },
      { label: "Druckmaß (falls Visum)", value: "35 × 45 mm" },
      { label: "Hintergrund", value: "Hellgrau oder Cremeweiß" },
      { label: "Aktualität", value: "Nicht älter als 1 Monat" },
      { label: "Brille", value: "Ohne Brille empfohlen" },
    ],
    portalErrors: [
      {
        errorText: "„Your photo could not be verified / shadows behind head“",
        fix: "Handy-Selfies im Innenraum werfen oft Schlagschatten an die Wand. Wir stellen den Hintergrund sauber auf ein gleichmäßiges, helles Neutralgrau/Weiß frei.",
      },
      {
        errorText: "„Photo must show head, shoulders and upper torso“",
        fix: "Zu eng zugeschnittene Passfotos scheitern bei der GOV.UK-KI. Unser Ausschnitt lässt ausreichend Raum über dem Scheitel und zeigt die Schulterpartie.",
      },
      {
        errorText: "„Do not upload the same photo as in your passport“",
        fix: "Das UK Home Office prüft gegen das Reisepassbild: Nutzen Sie ein frisches Foto von heute statt einen Scan Ihres alten Passes.",
      },
    ],
    notes: [
      "Wichtig: Verwenden Sie für die UK ETA niemals das identische Foto aus Ihrem Reisepass — es muss eine aktuelle Aufnahme (jünger als 1 Monat) sein.",
      "Auch Babys und Kleinkinder benötigen eine eigene UK ETA inklusive regelkonformem Einzelfoto ohne Elternhände oder Spielzeug.",
      "Laden Sie das Foto nicht mit Schönheitsfiltern oder als Screenshot hoch – wir liefern ein natürliches, unretuschiertes Porträt.",
    ],
    faqs: [
      {
        question: "Welche Pixel-Größe braucht das UK ETA Foto?",
        answer:
          "GOV.UK verlangt eine vertikale JPEG-Datei mit mindestens 600 Pixeln Breite und 750 Pixeln Höhe sowie einer Dateigröße zwischen 50 KB und 6 MB.",
      },
      {
        question: "Darf ich das UK ETA Foto zu Hause mit dem Handy machen?",
        answer:
          "Ja, das britische Innenministerium erlaubt ausdrücklich selbst aufgenommene Digitalfotos — wichtig sind gleichmäßiges Licht, neutraler Ausdruck und ein einfarbiger heller Hintergrund.",
      },
      {
        question: "Gilt die Datei auch für ein UK-Studenten- oder Arbeitsvisum (UKVI)?",
        answer:
          "Ja, die technischen Anforderungen (600 × 750 px bzw. 35 × 45 mm im Antragszentrum) sind bei UK ETA und UKVI-Visa identisch.",
      },
    ],
    relatedLinks: [
      { href: "/baby-passfoto", label: "Baby-Passfoto", description: "Tipps für UK ETA Fotos mit Kleinkindern" },
      { href: "/visum-foto/usa", label: "USA Visum Foto", description: "51×51 mm Format für DS-160 & DV-Lottery" },
      { href: "/visum-foto/neuseeland", label: "Neuseeland NZeTA", description: "900×1200 px für Neuseeland" },
      { href: "/visum-foto", label: "Alle Visum-Länder", description: "Übersicht aller 12 Länderformate" },
    ],
  },

 indien: {
    slug: "indien",
    path: "/visum-foto/indien",
    countryName: "Indien",
    // Primary: foto für indien visum
    // Secondary: visum foto indien · passbild für indien visum · e visum indien foto
    primaryKeyword: "foto für indien visum",
    seoTitle: "Foto für Indien Visum erstellen – e-Visum 1:1 & 35×45 mm",
    metaDescription:
      "Foto für Indien Visum erstellen: e-Visum Foto quadratisch 1:1 (≤ 300 KB) oder Passbild für Botschaft/OCI 35×45 mm. Weißer Hintergrund, sofort laden.",
    h1: "Foto für Indien Visum erstellen – e-Visum & Botschaft",
    intro:
      "Welches Foto für das Indien Visum gilt, hängt vom Antragsweg ab: Das indische e-Visum-Portal akzeptiert ausschließlich quadratische Fotos (Seitenverhältnis 1:1) zwischen 350×350 und 1000×1000 Pixeln. Für das Visum über Botschaft, VFS Global oder die OCI-Karte brauchen Sie dagegen ein klassisches Passbild im Format 35×45 mm. Wählen Sie oben im Tool einfach das passende Visum-Foto-Format für Indien.",
    documentId: "visum-indien-evisa",
    variantOptions: ["visum-indien-evisa", "visum-indien-botschaft"],
    portalName: "Indian Visa Online (indianvisaonline.gov.in)",
    requirements: [
      { label: "e-Visum Indien Foto", value: "1:1 (600 × 600 px)" },
      { label: "Dateigröße e-Visum", value: "10 KB – 300 KB (JPEG)" },
      { label: "Passbild Botschaft / OCI", value: "35 × 45 mm (630×810 px)" },
      { label: "Hintergrund", value: "Reinweiß, ohne Rahmen" },
      { label: "Brille", value: "Abnehmen empfohlen" },
      { label: "Kopfposition", value: "Zentriert, Augen offen" },
    ],
    portalErrors: [
      {
        errorText: "„Photo height and width must be equal (Square 1:1)“",
        fix: "Viele Reisende laden als Foto für das Indien Visum ein 35×45 mm Passbild im e-Visum-Portal hoch — das scheitert sofort. Unsere e-Visum-Voreinstellung erzeugt ein exaktes 600×600 px Quadrat.",
      },
      {
        errorText: "„Image file size must be between 10 KB and 300 KB“",
        fix: "Unser Export garantiert eine Dateigröße sicher innerhalb des erlaubten KB-Korridors.",
      },
    ],
    notes: [
      "Für das indische Tourist-, Business- und Medical-e-Visum immer die quadratische 1:1-Option wählen.",
      "Falls Sie ein langfristiges Papiervisum über VFS Global / die Botschaft oder eine OCI-Karte beantragen, schalten Sie per Klick auf „Indien Botschaft/OCI (35×45 mm)“ um – dort gilt das klassische Passbild für das Indien Visum.",
      "Keine Brille und keine Schatten auf der weißen Wand — Gesichtsausdruck vollständig neutral.",
    ],
    faqs: [
      {
        question: "Wie erstelle ich ein Foto für das Indien Visum?",
        answer:
          "Fotografieren Sie sich bei Tageslicht vor einer hellen Wand, ohne Brille und mit neutralem Ausdruck. Laden Sie das Bild oben hoch, wählen Sie e-Visum (1:1) oder Botschaft/OCI (35×45 mm) und prüfen Sie die kostenlose Vorschau. Anschließend laden Sie die fertige JPEG-Datei herunter.",
      },
      {
        question: "Welches Format braucht das e-Visum Indien Foto?",
        answer:
          "Für das Online-e-Visum muss das Foto exakt quadratisch (1:1) sein, mindestens 350 × 350 px (ideal 600 × 600 px) messen und als JPEG unter 300 KB (bei einigen Formularen 1 MB) hochgeladen werden.",
      },
      {
        question: "Welches Passbild brauche ich für den Indien Visum Antrag bei Botschaft oder VFS?",
        answer:
          "Für ein Papiervisum über Botschaft oder VFS Global sowie für die OCI-Karte ist in der Regel ein Passbild im Format 35 × 45 mm (630 × 810 px digital) üblich. Prüfen Sie vor dem Druck die aktuellen Vorgaben Ihrer Vertretung. Im Tool wählen Sie dafür die Variante „Indien Botschaft/OCI“.",
      },
      {
        question: "Muss ich das Visum Foto für Indien auch ausdrucken?",
        answer:
          "Für den Online-Antrag laden Sie nur die digitale JPEG-Datei hoch. Mit dem enthaltenen 10×15-cm-Druckbogen haben Sie bei Bedarf aber auch Papierabzüge parat, etwa für Botschaft oder VFS.",
      },
      {
        question: "Was ist beim indischen Visum-Foto bezüglich Brillen zu beachten?",
        answer:
          "Nehmen Sie Ihre Brille vor dem Fotografieren ab – Reflexionen auf Gläsern gehören zu den häufigsten Gründen für Rückfragen oder Ablehnungen.",
      },
    ],
    relatedLinks: [
      { href: "/visum-foto/china", label: "China Visum Foto", description: "COVA-Format 33×48 mm (40–120 KB)" },
      { href: "/visum-foto/saudi-arabien", label: "Saudi-Arabien e-Visum", description: "Exakt 200×200 px Quadrat" },
      { href: "/visum-foto/usa", label: "USA Visum Foto", description: "51×51 mm (600×600 px)" },
      { href: "/visum-foto", label: "Alle Visum-Formate", description: "12 Länder direkt im Überblick" },
    ],
  },

  china: {
    slug: "china",
    path: "/visum-foto/china",
    countryName: "China",
    primaryKeyword: "china visum foto",
    seoTitle: "China Visum Foto (33×48 mm · 40–120 KB COVA) online erstellen",
    metaDescription:
      "China Visum Foto exakt für das COVA-Portal: 33×48 mm, 420×560 px, strikt zwischen 40 KB und 120 KB, reinweißer Hintergrund, Ohren sichtbar.",
    h1: "China Visum Foto für das COVA-Portal erstellen",
    intro:
      "Kaum ein Visumportal prüft Fotos so streng wie Chinas COVA-System: Auflösung, weißer Hintergrund und vor allem das schmale Dateigrößen-Fenster von exakt 40 bis 120 KB führen bei normalen Bildprogrammen fast immer zu Fehlermeldungen.",
    documentId: "visum-china",
    portalName: "COVA / Chinese Visa Application Service Center",
    requirements: [
      { label: "Physisches Maß", value: "33 × 48 mm" },
      { label: "Digitale Pixel", value: "420 × 560 px (354×472–420×560)" },
      { label: "Strikte Dateigröße", value: "40 KB – 120 KB (JPEG)" },
      { label: "Kopfhöhe", value: "28 – 33 mm (Kinn–Scheitel)" },
      { label: "Hintergrund", value: "Reinweiß, randlos" },
      { label: "Besonderheit", value: "Ohren sichtbar, dunkle Kleidung" },
    ],
    portalErrors: [
      {
        errorText: "„Photo file size must be between 40 KB and 120 KB“",
        fix: "Unser Export prüft die JPEG-Komprimierung automatisch und stellt sicher, dass Ihre Datei exakt in diesem schmalen KB-Fenster landet.",
      },
      {
        errorText: "„Pixel dimensions invalid (must be 354×472 to 420×560)“",
        fix: "Ein normales EU-Passbild (413×531 px) wird oft wegen Seitenverhältnis oder Breite verworfen. Wir exportieren punktgenau 420 × 560 Pixel (33 × 48 mm).",
      },
      {
        errorText: "„White clothing blends with background / ears covered“",
        fix: "Tragen Sie bei der Aufnahme ein dunkles oder farbiges Oberteil und streichen Sie die Haare hinter beide Ohren.",
      },
    ],
    notes: [
      "Tragen Sie kein weißes oder sehr helles Hemd bzw. Shirt – das chinesische Prüfsystem verlangt einen klaren Kontrast zwischen Schultern und weißem Hintergrund.",
      "Beide Ohren und die Augenbrauen müssen vollständig sichtbar sein.",
      "Keinen Schmuck (große Ohrringe, Ketten) und möglichst keine Brille tragen.",
    ],
    faqs: [
      {
        question: "Warum lehnt das China-COVA-Portal mein normales Passfoto ab?",
        answer:
          "China verwendet das Sondermaß 33 × 48 mm (statt 35 × 45 mm) und akzeptiert digital nur JPEG-Dateien zwischen 354×472 und 420×560 Pixeln sowie exakt 40 bis 120 KB.",
      },
      {
        question: "Sind Ohren und Kleidung beim China-Visum wirklich wichtig?",
        answer:
          "Ja. Wenn Haare die Ohren verdecken oder ein weißes T-Shirt mit dem Hintergrund verschmilzt, lehnt das COVA-System oder das Visa-Center das Foto häufig ab.",
      },
      {
        question: "Erhalte ich auch gedruckte 33×48 mm Fotos?",
        answer:
          "Ja, unser enthaltener 10×15 cm Druckbogen legt das korrekte 33×48 mm Maß inklusive Schnittmarken an.",
      },
    ],
    relatedLinks: [
      { href: "/visum-foto/japan", label: "Japan Visum Foto", description: "Quadratisches 45×45 mm Format" },
      { href: "/visum-foto/russland", label: "Russland e-Visum", description: "450×600 px für das e-Visum" },
      { href: "/visum-foto/indien", label: "Indien e-Visum", description: "1:1 Format ≤ 300 KB" },
      { href: "/ratgeber/passfoto-kleidung-und-regeln", label: "Kleidungs-Guide", description: "Welche Farben am besten funktionieren" },
    ],
  },

  russland: {
    slug: "russland",
    path: "/visum-foto/russland",
    countryName: "Russland",
    primaryKeyword: "russland visum foto",
    seoTitle: "Russland e-Visum & Konsularvisum Foto (450×600 px / 35×45 mm)",
    metaDescription:
      "Foto für das russische e-Visum (450×600 px, 20–350 KB) und das klassische Konsularvisum (35×45 mm) schnell online erstellen & kostenlos prüfen.",
    h1: "Foto für Russland e-Visum & Visum online erstellen",
    intro:
      "Für das russische einheitliche e-Visum benötigen Sie eine digitale JPEG-Datei mit 450 × 600 Pixeln (Seitenverhältnis 3:4). Für klassische Konsularvisa erhalten Sie gleichzeitig den druckfertigen 10×15-cm-Bogen mit 35×45-mm-Abzügen.",
    documentId: "visum-russland",
    portalName: "MFA Russia e-Visa Portal (electronic-visa.kdmid.ru)",
    requirements: [
      { label: "e-Visum Pixel", value: "450 × 600 px (3:4)" },
      { label: "Dateigröße", value: "20 KB – 350 KB (JPEG)" },
      { label: "Konsular-Druck", value: "35 × 45 mm" },
      { label: "Gesichtsanteil", value: "70 % – 80 % (31–36 mm)" },
      { label: "Hintergrund", value: "Weiß oder sehr hellgrau" },
      { label: "Brille", value: "Ohne Reflexion / ohne Tönung" },
    ],
    portalErrors: [
      {
        errorText: "„Incorrect aspect ratio / face proportion out of bounds“",
        fix: "Das e-Visum-Portal prüft streng, ob der Kopf 70–80 % der Höhe einnimmt. Unsere Kalibrierung richtet Kinn und Scheitel automatisch aus.",
      },
      {
        errorText: "„Background contains shadows or patterns“",
        fix: "Die Hintergrund-Entfernung ersetzt unruhige Wände durch einen gleichmäßigen, hellen Hintergrund ohne Schlagschatten.",
      },
    ],
    notes: [
      "Das Foto muss aktuell sein (nicht älter als 6 Monate) und exakt frontal aufgenommen werden.",
      "Beim elektronischen Visum (e-Visum) genügt der digitale JPEG-Upload; für langfristige Visa via Visa-Center drucken Sie einfach den 10×15 cm Bogen aus.",
    ],
    faqs: [
      {
        question: "Welche Bildgröße braucht das Russland e-Visum?",
        answer:
          "Empfohlen wird ein JPEG im Hochformat mit 450 × 600 Pixeln (Verhältnis 3:4) und einer Dateigröße zwischen 20 KB und 350 KB.",
      },
      {
        question: "Reicht dieses Foto auch für ein normales Konsularvisum (35×45 mm)?",
        answer:
          "Ja, auf der Download-Seite können Sie neben der digitalen e-Visum-Datei auch den fertigen 10×15 cm Druckbogen mit 35×45 mm Abzügen erzeugen.",
      },
    ],
    relatedLinks: [
      { href: "/visum-foto/china", label: "China Visum Foto", description: "COVA-Format 33×48 mm" },
      { href: "/visum-foto/tuerkei", label: "Türkei Visum", description: "50×60 mm Biometrie-Format" },
      { href: "/visum-foto/schengen", label: "Schengen-Visum", description: "35×45 mm ICAO-Norm" },
      { href: "/ratgeber/passfoto-drucken", label: "Passfoto drucken", description: "10×15 cm bei dm & Rossmann" },
    ],
  },

  "saudi-arabien": {
    slug: "saudi-arabien",
    path: "/visum-foto/saudi-arabien",
    countryName: "Saudi-Arabien",
    primaryKeyword: "saudi arabien visum foto",
    seoTitle: "Saudi-Arabien e-Visum Foto (exakt 200×200 px, ≤ 100 KB) erstellen",
    metaDescription:
      "Passendes Foto für das Saudi-Arabien e-Visum: exakt 200×200 Pixel, reinweißer Hintergrund, 5–100 KB JPEG. Sofort automatisch zuschneiden & prüfen.",
    h1: "Foto für Saudi-Arabien e-Visum (200×200 px) erstellen",
    intro:
      "Das saudische e-Visum-Portal (ksavisa.sa / visitsaudi.com) besitzt eine ungewöhnlich kleine Pixel-Vorgabe: exakt 200 × 200 Pixel bei maximal 100 KB. Normale Passbilder scheitern hier fast immer beim Hochladen — unser Konverter skaliert und komprimiert auf den Pixel genau.",
    documentId: "visum-saudi",
    portalName: "KSA Visa / Visit Saudi eVisa Portal",
    requirements: [
      { label: "Exakte Pixel", value: "200 × 200 px (1:1)" },
      { label: "Dateigröße", value: "5 KB – 100 KB (JPEG)" },
      { label: "Gesichtsanteil", value: "70 % – 80 %" },
      { label: "Hintergrund", value: "Reinweiß" },
      { label: "Blickrichtung", value: "Frontal, neutral" },
      { label: "Kopfbedeckung", value: "Nur religiös (Gesicht frei)" },
    ],
    portalErrors: [
      {
        errorText: "„Image dimensions must be exactly 200×200 pixels“",
        fix: "Wir liefern die bezahlte Einzeldatei automatisch auf exakt 200 × 200 Pixel herunterskaliert, ohne dass das Gesicht abgeschnitten wird.",
      },
      {
        errorText: "„File size exceeds 100 KB“",
        fix: "Unser Export hält die Datei sicher unter 100 KB bei klarer Erkennbarkeit aller Gesichtszüge.",
      },
    ],
    notes: [
      "Laden Sie bei ksavisa.sa unsere 200×200 px Einzeldatei direkt und unverändert hoch.",
      "Religiöse Kopfbedeckungen sind erlaubt, solange das gesamte Gesicht vom Kinn bis zum Stirnansatz ohne Schatten sichtbar bleibt.",
    ],
    faqs: [
      {
        question: "Warum verlangt Saudi-Arabien 200×200 Pixel?",
        answer:
          "Das e-Visum-System von Saudi-Arabien skaliert nicht automatisch herunter und verlangt für das Profilbild im Antrag exakt quadratische 200 × 200 px (5–100 KB).",
      },
      {
        question: "Ist ein weißer Hintergrund beim Saudi-Visum Pflicht?",
        answer:
          "Ja, ein einfarbiger, reinweißer Hintergrund ohne Schatten oder Gegenstände ist vorgeschrieben.",
      },
    ],
    relatedLinks: [
      { href: "/visum-foto/indien", label: "Indien e-Visum", description: "Quadratisches 600×600 px Format" },
      { href: "/visum-foto/tuerkei", label: "Türkei Visum", description: "50×60 mm Konsularformat" },
      { href: "/visum-foto/usa", label: "USA Visum Foto", description: "600×600 px ≤ 240 KB" },
      { href: "/visum-foto", label: "Alle Visum-Länder", description: "12 Länder direkt vergleichen" },
    ],
  },

  neuseeland: {
    slug: "neuseeland",
    path: "/visum-foto/neuseeland",
    countryName: "Neuseeland (NZeTA)",
    primaryKeyword: "neuseeland nzeta foto",
    seoTitle: "Neuseeland NZeTA & Visum Foto (900×1200 px, 512 KB–3 MB) erstellen",
    metaDescription:
      "NZeTA & Neuseeland Visum Foto online erstellen: exakt im 3:4-Format (900×1200 px) und oberhalb der 512 KB Mindestgröße für Immigration New Zealand.",
    h1: "Neuseeland NZeTA & Visum Foto online erstellen",
    intro:
      "Immigration New Zealand lehnt Fotos sehr häufig aus zwei ungewöhnlichen Gründen ab: zu geringe Dateigröße (unter 512 KB) oder ein falsches Seitenverhältnis (3:4 statt 7:9). Unsere NZeTA-Vorlage erfüllt alle Grenzwerte exakt.",
    documentId: "visum-neuseeland",
    portalName: "Immigration New Zealand (NZeTA & Online Visa)",
    requirements: [
      { label: "Seitenverhältnis", value: "3 : 4 (Hochformat)" },
      { label: "Digitale Pixel", value: "900 × 1200 px" },
      { label: "Dateigröße", value: "512 KB – 3,14 MB (JPEG)" },
      { label: "Hintergrund", value: "Hellgrau / Off-White" },
      { label: "Papierantrag", value: "35 × 45 mm" },
      { label: "Brille", value: "Möglichst ohne Brille" },
    ],
    portalErrors: [
      {
        errorText: "„Image file size is too small (minimum 512 KB required)“",
        fix: "Standard-Passbilddateien (ca. 60–150 KB) werden bei NZeTA abgelehnt. Unser 900×1200 px Export erreicht die erforderliche Qualität oberhalb von 512 KB.",
      },
      {
        errorText: "„Aspect ratio must be 3:4 portrait“",
        fix: "Statt 35×45 mm (7:9) generiert die NZeTA-Einstellung ein exaktes 3:4-Hochformat.",
      },
    ],
    notes: [
      "Neuseeland empfiehlt ausdrücklich einen hellgrauen oder leicht cremefarbenen Hintergrund — bei hellem Hautton liefert dies besseren Kontrast als grelles Weiß.",
      "Keine Bearbeitung von Muttermalen oder Hautunreinheiten; das Foto muss die natürlichen Gesichtszüge zeigen.",
    ],
    faqs: [
      {
        question: "Welche Auflösung braucht das NZeTA Foto?",
        answer:
          "Immigration New Zealand fordert zwischen 900 × 1200 px und 2250 × 3000 px im exakten 3:4-Seitenverhältnis bei 512 KB bis 3,14 MB (einige Portale bis 10 MB).",
      },
      {
        question: "Kann ich mein normales deutsches Passfoto für die NZeTA nutzen?",
        answer:
          "Meist nicht direkt: Deutsche Dateien haben oft nur ~100 KB und das Seitenverhältnis 35:45 statt 3:4. Unsere NZeTA-Option konvertiert das Format passend.",
      },
    ],
    relatedLinks: [
      { href: "/visum-foto/australien", label: "Australien Visum", description: "ImmiAccount Foto-Vorgaben" },
      { href: "/visum-foto/grossbritannien", label: "UK ETA Foto", description: "600×750 px für Großbritannien" },
      { href: "/visum-foto/kanada", label: "Kanada Visum", description: "IRCC & Working Holiday IEC" },
      { href: "/visum-foto", label: "Alle Visum-Länder", description: "Überblick aller Formate" },
    ],
  },

  kanada: {
    slug: "kanada",
    path: "/visum-foto/kanada",
    countryName: "Kanada",
    primaryKeyword: "kanada visum foto",
    seoTitle: "Kanada Visum & Working Holiday (IEC) Foto online erstellen",
    metaDescription:
      "Foto für Kanada-Visum, Working Holiday (IEC), Study- & Work-Permit (≥ 420×540 px, ≤ 4 MB, 35×45 mm) nach IRCC-Vorgaben online erstellen.",
    h1: "Foto für Kanada Visum & Working Holiday (IEC) erstellen",
    intro:
      "Während für eine reine eTA-Reisegenehmigung kein Foto benötigt wird, verlangt das kanadische IRCC-Portal für Working Holiday (IEC), Study Permits, Work Permits und Visitor Visa ein streng geprüftes digitales Passbild.",
    documentId: "visum-kanada",
    portalName: "IRCC Kanada Online-Portal",
    requirements: [
      { label: "Digitale Pixel", value: "600 × 771 px (≥ 420×540 px)" },
      { label: "Max. Dateigröße", value: "≤ 4 MB (JPEG)" },
      { label: "Kopfhöhe", value: "31 – 36 mm (auf 35×45 mm)" },
      { label: "Ausdruck", value: "35 × 45 mm (oder 50×70 mm)" },
      { label: "Hintergrund", value: "Weiß oder sehr hell" },
      { label: "Ausdruck", value: "Neutral, Mund geschlossen" },
    ],
    portalErrors: [
      {
        errorText: "„Head size or eye position does not meet IRCC standard“",
        fix: "Kanada verlangt eine Kopfhöhe von 31 bis 36 mm. Unser Tool skaliert Kinn und Scheitel automatisch passend.",
      },
      {
        errorText: "„File format or minimum dimensions not met“",
        fix: "Mit 600 × 771 px übertreffen Sie die IRCC-Mindestauflösung von 420 × 540 px deutlich und bleiben sicher unter 4 MB.",
      },
    ],
    notes: [
      "Wichtiger Hinweis: Für die elektronische Einreisegenehmigung Kanada eTA (Kurzurlaub bis 6 Monate) benötigen deutsche, österreichische und Schweizer Staatsbürger kein separates Passfoto.",
      "Pflicht ist das Foto hingegen bei Working Holiday (IEC), Studentenvisa (Study Permit), Arbeitsvisa und klassischen Visitor Visa.",
    ],
    faqs: [
      {
        question: "Brauche ich für die Kanada eTA ein Foto?",
        answer:
          "Nein. Für den reinen eTA-Antrag über canada.ca wird kein Passfoto hochgeladen. Sie benötigen das Foto erst für Working Holiday (IEC), Study/Work Permits oder reguläre Visa.",
      },
      {
        question: "Welche Größe gilt beim Kanada-Online-Visum (IEC)?",
        answer:
          "Mindestens 420 × 540 Pixel im JPEG-Format unter 4 MB. Unsere Vorlage exportiert saubere 600 × 771 px.",
      },
    ],
    relatedLinks: [
      { href: "/visum-foto/usa", label: "USA Visum Foto", description: "51×51 mm (600×600 px)" },
      { href: "/visum-foto/australien", label: "Australien Visum", description: "Subclass 417 / 600 Foto" },
      { href: "/visum-foto/neuseeland", label: "Neuseeland NZeTA", description: "900×1200 px (3:4)" },
      { href: "/internationaler-fuehrerschein-foto", label: "Int. Führerschein", description: "Für Mietwagen in Nordamerika" },
    ],
  },

  australien: {
    slug: "australien",
    path: "/visum-foto/australien",
    countryName: "Australien",
    primaryKeyword: "australien visum foto",
    seoTitle: "Australien Visum Foto (ImmiAccount / Subclass 417 & 600) erstellen",
    metaDescription:
      "Biometrisches Foto für Australien-Visa im ImmiAccount (Working Holiday 417, Visitor 600, Student Visa) im 35×45 mm Maß online erstellen.",
    h1: "Foto für Australien-Visum (ImmiAccount) erstellen",
    intro:
      "Für das kostenlose Touristen-eVisitor (Subclass 651) brauchen Reisende aus Deutschland, Österreich und der Schweiz meist kein Foto – beantragen Sie jedoch ein Working-Holiday-Visum (Subclass 417), ein Studentenvisum oder das Visitor Visa 600 im ImmiAccount, ist ein hochauflösendes biometrisches Porträt Pflicht.",
    documentId: "visum-australien",
    portalName: "Australian Department of Home Affairs (ImmiAccount)",
    requirements: [
      { label: "Normgröße", value: "35 × 45 mm" },
      { label: "Digitale Pixel", value: "413 × 531 px (JPEG)" },
      { label: "Kopfhöhe", value: "32 – 36 mm" },
      { label: "Hintergrund", value: "Weiß oder Hellgrau" },
      { label: "Brille", value: "Möglichst abnehmen" },
      { label: "Bearbeitung", value: "Keine Schönheitsfilter" },
    ],
    portalErrors: [
      {
        errorText: "„Facial features obscured by shadow or glare“",
        fix: "Unsere automatische Lichtanpassung und der neutrale Hintergrund beseitigen störende Schlagschatten aus Smartphone-Aufnahmen.",
      },
      {
        errorText: "„Incorrect head framing“",
        fix: "Das australische Innenministerium verlangt eine Kopfhöhe von 32–36 mm ohne abgeschnittene Haare oder Schultern.",
      },
    ],
    notes: [
      "Hinweis: Für einen kurzen Urlaub mit dem kostenlosen eVisitor (Subclass 651) verlangt Australien in der Regel nur Ihre Reisepassdaten — ein separates Foto brauchen Sie für Working Holiday (417), Student (500) oder Visitor (600).",
      "Keinerlei Hautglättung oder Instagram-Filter verwenden; das Gesicht muss natürlich erkennbar bleiben.",
    ],
    faqs: [
      {
        question: "Wann brauche ich ein Australien-Visumfoto?",
        answer:
          "Immer bei Working-Holiday-Visa (Subclass 417), Studenten- und Arbeitsvisa sowie längeren Besuchervisa (Subclass 600) über den ImmiAccount.",
      },
      {
        question: "Welche Maße gelten für das australische Visumfoto?",
        answer:
          "Standardmäßig 35–40 mm Breite auf 45–50 mm Höhe (35 × 45 mm bzw. mindestens 413 × 531 px digital) vor einem einfarbigen hellen Hintergrund.",
      },
    ],
    relatedLinks: [
      { href: "/visum-foto/neuseeland", label: "Neuseeland NZeTA", description: "900×1200 px für Neuseeland" },
      { href: "/visum-foto/kanada", label: "Kanada IEC Visum", description: "Working Holiday Foto-Norm" },
      { href: "/internationaler-fuehrerschein-foto", label: "Int. Führerschein", description: "Pflicht für Mietwagen in Australien" },
      { href: "/visum-foto/grossbritannien", label: "UK ETA Foto", description: "Großbritannien Einreisefoto" },
    ],
  },

  japan: {
    slug: "japan",
    path: "/visum-foto/japan",
    countryName: "Japan",
    primaryKeyword: "japan visum foto",
    seoTitle: "Japan Visum Foto (45×45 mm quadratisch) online erstellen",
    metaDescription:
      "Japan Visum Foto im exakten Sonderformat 45×45 mm (531×531 px @ 300 DPI) inkl. 10×15 cm Druckbogen für Botschaft & Konsulat erstellen.",
    h1: "Japan Visum Foto (45 × 45 mm) online erstellen",
    intro:
      "Während Touristen aus Deutschland, Österreich und der Schweiz bis 90 Tage visumfrei einreisen, verlangen japanische Botschaften für Arbeits-, Studenten-, Ehegatten- und Working-Holiday-Visa ein seltenes quadratisches 45×45-mm-Foto – ein Format, das am Drogerieautomaten meist fehlt.",
    documentId: "visum-japan",
    portalName: "Botschaft & Generalkonsulate von Japan / JAPAN eVISA",
    requirements: [
      { label: "Exaktes Sondermaß", value: "45 × 45 mm (quadratisch)" },
      { label: "Digitale Pixel", value: "531 × 531 px (300 DPI)" },
      { label: "Hintergrund", value: "Reinweiß, ohne Rand" },
      { label: "Kopfgröße", value: "Ca. 70 % (32–36 mm)" },
      { label: "Ohren / Stirn", value: "Vollständig sichtbar" },
      { label: "Ausdruck", value: "Auf 10×15 cm Bogen enthalten" },
    ],
    portalErrors: [
      {
        errorText: "„Standard 35×45 mm Passbild abgelehnt (falsches Format)“",
        fix: "Deutsche 35×45 mm Passfotos passen nicht auf den japanischen Visa-Antrag. Unser Studio schneidet automatisch auf exakt 45 × 45 mm zu — digital und auf dem Druckbogen.",
      },
      {
        errorText: "„Schatten oder getönter Hintergrund“",
        fix: "Japan prüft einen sauberen, schattenfreien weißen Hintergrund ohne graue Ränder.",
      },
    ],
    notes: [
      "Der enthaltene 10×15 cm Druckbogen platziert Ihre 45 × 45 mm Fotos maßstabsgetreu mit feinen Schnittmarken — einfach bei dm, Rossmann oder zu Hause drucken.",
      "Achten Sie darauf, dass keine Haarsträhnen über Stirn oder Augenbrauen fallen.",
    ],
    faqs: [
      {
        question: "Warum hat Japan das Format 45 × 45 mm?",
        answer:
          "Japanische Visum- und Aufenthaltsanträge nutzen traditionell ein quadratisches 4,5 × 4,5 cm Feld. Ein schmaleres 35×45 mm Bild lässt Ränder frei und wird am Konsulat häufig zurückgewiesen.",
      },
      {
        question: "Wie drucke ich das 45 × 45 mm Foto am günstigsten aus?",
        answer:
          "Laden Sie unseren fertigen 10×15 cm Druckbogen herunter und lassen Sie ihn für ca. 0,29 € als normales Foto am Terminal bei dm, Rossmann, Müller oder BIPA ausdrucken.",
      },
    ],
    relatedLinks: [
      { href: "/visum-foto/china", label: "China Visum Foto", description: "33×48 mm Sonderformat (COVA)" },
      { href: "/visum-foto/tuerkei", label: "Türkei Visum Foto", description: "50×60 mm Sonderformat" },
      { href: "/ratgeber/passfoto-drucken", label: "Druck-Anleitung", description: "10×15 cm richtig schneiden" },
      { href: "/internationaler-fuehrerschein-foto", label: "Int. Führerschein", description: "Für Autofahrten in Japan (inkl. Übersetzung)" },
    ],
  },

  tuerkei: {
    slug: "tuerkei",
    path: "/visum-foto/tuerkei",
    countryName: "Türkei (Konsulat & Ikamet)",
    primaryKeyword: "türkei visum foto",
    seoTitle: "Türkei Visum, Ikamet & Konsulat Foto (50×60 mm) erstellen",
    metaDescription:
      "Biometrisches Foto für türkisches Konsularvisum, Aufenthaltserlaubnis (Ikamet) & T.C. Dokumente exakt im Format 50 × 60 mm (591×709 px) erstellen.",
    h1: "Türkei Visum & Ikamet Foto (50 × 60 mm) erstellen",
    intro:
      "Für die türkische Aufenthaltserlaubnis (Ikamet), Langzeitvisa und viele konsularische Anträge ist in der Regel das größere türkische Biometrie-Format 50 × 60 mm vorgeschrieben. Unser Studio erstellt dieses Sondermaß digital und als druckfertigen 10×15 cm Bogen.",
    documentId: "visum-tuerkei",
    portalName: "e-İkamet / Türkische Konsulate & Botschaften",
    requirements: [
      { label: "Türkisches Maß", value: "50 × 60 mm (5 × 6 cm)" },
      { label: "Digitale Pixel", value: "591 × 709 px (300 DPI)" },
      { label: "Hintergrund", value: "Reinweiß, schattenfrei" },
      { label: "Kopfhöhe", value: "32 – 36 mm (70–80 %)" },
      { label: "Brille", value: "Ohne Reflexion & Tönung" },
      { label: "Aktualität", value: "Max. 6 Monate alt" },
    ],
    portalErrors: [
      {
        errorText: "„Foto zu klein (35×45 mm statt 50×60 mm)“",
        fix: "Standard-Passbilder aus Deutschland sind für Ikamet und türkische Ausweisanträge oft zu klein. Unser Export liefert exakt 50 × 60 mm.",
      },
      {
        errorText: "„Unruhiger Hintergrund im e-Ikamet Upload“",
        fix: "Unsere automatische Freistellung erzeugt den geforderten neutralweißen Hintergrund ohne Wandstrukturen.",
      },
    ],
    notes: [
      "Im Paket enthalten ist sowohl die digitale JPEG-Datei für das e-İkamet-Portal als auch ein 10×15 cm Druckbogen mit exakt vermessenen 50×60 mm Feldern.",
      "Falls ein deutsches Konsularvisum ausnahmsweise 2×2 Zoll (51×51 mm) verlangt, können Sie oben im Dokumentenmenü direkt wechseln.",
    ],
    faqs: [
      {
        question: "Welche Maße gelten für die türkische Aufenthaltserlaubnis (Ikamet)?",
        answer:
          "Die türkische Migrationsbehörde (Göç İdaresi) verlangt für e-İkamet-Anträge ein biometrisches Foto im Format 50 × 60 mm mit reinweißem Hintergrund.",
      },
      {
        question: "Wo kann ich die 50 × 60 mm Fotos ausdrucken lassen?",
        answer:
          "Nutzen Sie unseren 10×15-cm-Druckbogen an jedem dm-, Rossmann-, Müller- oder BIPA-Sofortdrucker und schneiden Sie entlang der Schnittmarken aus.",
      },
    ],
    relatedLinks: [
      { href: "/visum-foto/schengen", label: "Schengen-Visum Foto", description: "35×45 mm für Deutschland/AT/CH" },
      { href: "/visum-foto/saudi-arabien", label: "Saudi-Arabien e-Visum", description: "200×200 px für Mekka/Umrah-Reisen" },
      { href: "/visum-foto/japan", label: "Japan Visum Foto", description: "45×45-mm-Sonderformat" },
      { href: "/ratgeber/passfoto-drucken", label: "Druckbogen-Anleitung", description: "Sonderformate günstig drucken" },
    ],
  },

  schengen: {
    slug: "schengen",
    path: "/visum-foto/schengen",
    countryName: "Schengen-Visum",
    primaryKeyword: "schengen visum foto",
    seoTitle: "Schengen-Visum Foto (35×45 mm ICAO) online erstellen",
    metaDescription:
      "Biometrisches Foto für Schengen-Visum (Typ C) und Nationales Visum (Typ D) im offiziellen 35×45-mm-ICAO-Format (630×810 px) + 10×15-cm-Druckbogen.",
    h1: "Schengen-Visum Foto (35 × 45 mm) online erstellen",
    intro:
      "Für ein Schengen-Kurzzeitvisum (Typ C), ein nationales Visum (Typ D) oder die Beantragung über VFS Global und TLScontact gelten einheitliche ICAO-Standards. Erstellen Sie das biometrische Foto zu Hause – inklusive fertigem 10×15-cm-Druckbogen.",
    documentId: "visum-schengen",
    portalName: "Auslandsvertretungen, VFS Global & TLScontact",
    requirements: [
      { label: "Pflichtformat", value: "35 × 45 mm" },
      { label: "Digitale Pixel", value: "630 × 810 px (ICAO)" },
      { label: "Gesichtshöhe", value: "70 % – 80 % (32–36 mm)" },
      { label: "Hintergrund", value: "Einfarbig hell / weiß" },
      { label: "Ausdruck", value: "Neutral, Mund geschlossen" },
      { label: "Aktualität", value: "Jünger als 6 Monate" },
    ],
    portalErrors: [
      {
        errorText: "„Gesicht zu klein oder zu nah am Rand“",
        fix: "Viele Smartphone-Porträts erfüllen die strenge ICAO-Kopfproportion von 70–80 % nicht. Unser Zuschnitt vermisst Kinn und Scheitel automatisch.",
      },
      {
        errorText: "„Schatten auf der Wand oder ungleichmäßige Beleuchtung“",
        fix: "Die Hintergrund-Entfernung ersetzt dunkle oder graue Zimmerwände sauber durch einen gleichmäßigen, hellen Hintergrund.",
      },
    ],
    notes: [
      "Hinweis zur Abgrenzung: Für das Schengen-Visum (Antrag bei einer Botschaft/VFS/TLScontact im Ausland oder Verlängerung) ist ein selbst gedrucktes 35×45-mm-Foto zulässig. Für deutsche Aufenthaltstitel (eAT) im Inland gilt dagegen das digitale Behörden-Verfahren nach BSI TR-03170.",
      "Zwei gedruckte Fotos erhalten Sie direkt über unseren 10×15-cm-Bogen auf Fotopapier.",
    ],
    faqs: [
      {
        question: "Welche Größe hat ein Schengen-Visumfoto?",
        answer:
          "Ein Schengen-Visumfoto misst exakt 35 × 45 mm (digital 630 × 810 px), wobei das Gesicht zwischen 32 und 36 mm hoch sein muss.",
      },
      {
        question: "Darf auf einem Schengen-Visumfoto gelächelt werden?",
        answer:
          "Nein. Der Gesichtsausdruck muss neutral sein, der Mund vollständig geschlossen und beide Augen klar in die Kamera gerichtet.",
      },
    ],
    relatedLinks: [
      { href: "/visum-foto/grossbritannien", label: "UK ETA Foto", description: "Großbritannien Einreise-Foto" },
      { href: "/visum-foto/usa", label: "USA Visum Foto", description: "51×51 mm (2×2 Zoll) Format" },
      { href: "/biometrisches-passbild", label: "Biometrisches Passbild", description: "Allgemeine 35×45 mm Norm" },
      { href: "/ratgeber/passfoto-kleidung-und-regeln", label: "Biometrie-Regeln", description: "Kleidung, Haare & Kopfhaltung" },
    ],
  },
};

export const VISA_SLUGS = Object.keys(VISA_PAGES);
