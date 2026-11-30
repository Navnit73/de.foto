import type { DachDocumentPageConfig } from "@/components/archetypes/DachDocumentView";
import { SITE_NAME } from "@/lib/site";

export const DACH_DOC_PAGES: Record<string, DachDocumentPageConfig> = {
  "digitales-passfoto": {
    path: "/digitales-passfoto",
    breadcrumbLabel: "Digitales Passfoto",
    primaryKeyword: "digitales passfoto",
    seoTitle: "Digitales Passfoto online erstellen (DE / AT / CH & Visa 2026)",
    metaDescription:
      "Digitales Passfoto sofort online erstellen: Perfekt für Krankenkasse (eGK), UK ETA, Visa & SwissPass — inkl. ehrlichem Check zur BSI TR-03170 QR-Pflicht in Deutschland.",
    h1: "Digitales Passfoto online erstellen – mit klarem Behörden-Check",
    intro:
      "Digitales Passfoto ist nicht gleich digitales Passfoto: Für Krankenkassen, internationale Visa, UK ETA und den Schweizer SwissPass laden Sie unsere JPEG-Datei direkt hoch. Für deutsche Personalausweise und Reisepässe gilt seit Mai 2025 hingegen eine gesetzliche Sonderregel – hier sehen Sie vorab genau, wofür sich ein Online-Foto eignet.",
    documentId: "gesundheitskarte-de",
    ctaLabel: "Digitales Foto prüfen",
    widget: "qr-entscheidung",
    legalBanner: {
      type: "hinweis",
      title: "Wichtiger Hinweis zu deutschen Ausweisen (BSI TR-03170 seit 01.05.2025)",
      body: "Für deutsche Personalausweise, Reisepässe und elektronische Aufenthaltstitel darf ein online heruntergeladenes Selfie nicht im Bürgeramt vorgelegt werden (nur Amt-Terminal oder zertifizierter QR-Code). Für Führerschein, eGK, Visa, UK ETA, Österreich und Schweiz ist der Online-Weg hingegen zu 100 % zulässig.",
    },
    checklistHeading: "Was unsere digitale Bilddatei automatisch erfüllt",
    checklist: [
      {
        title: "Exakte Pixel- und KB-Anpassung je Portal",
        detail: "Ob 413×531 px (eGK), 600×750 px (UK ETA) oder 600×600 px ≤ 240 KB (USA): Sie erhalten die passende Zieldatei.",
      },
      {
        title: "Automatische Hintergrund-Freistellung",
        detail: "Wohnzimmer, Raufasertapete oder Schatten werden durch ein homogenes Hellgrau bzw. Reinweiß ersetzt.",
      },
      {
        title: "Kein Wasserzeichen & 10×15-cm-Druckbogen inklusive",
        detail: "Nach kostenloser Vorschau und Einmalzahlung (7,99 € / CHF 8.99) laden Sie Einzelbild und Druckvorlage sofort herunter.",
      },
    ],
    comparisonRows: [
      { criterion: "Sofort verfügbar (24/7)", defoto: "Ja (~60 Sek.)", studio: "Termin & Anfahrt" },
      { criterion: "Exakte Portal-KB-Grenzen", defoto: "Automatisch", studio: "Selten passend" },
      { criterion: "Kostenlose Vorschau vor Kauf", defoto: "Ja (0,00 €)", studio: "Nein" },
      { criterion: "Preis (inkl. MwSt.)", defoto: "7,99 € einmalig", studio: "15 € – 25 €" },
    ],
    faqs: [
      {
        question: "Kann ich ein hier erstelltes digitales Passfoto für meinen deutschen Personalausweis nutzen?",
        answer:
          "Nein. Seit dem 1. Mai 2025 akzeptieren deutsche Bürgerämter für Personalausweis und Reisepass ausschließlich Fotos aus zertifizierten BSI-TR-03170-Systemen (Terminal im Amt oder zertifiziertes Fotostudio bzw. Drogeriemarkt mit Data-Matrix-Code). Wir weisen offen darauf hin, damit Ihnen am Amt keine unnötigen Umstände entstehen.",
      },
      {
        question: `Wofür kann ich das digitale Passfoto von ${SITE_NAME} sofort nutzen?`,
        answer:
          "Sofort und ohne Einschränkung für alle gesetzlichen Krankenkassen (TK, AOK, Barmer, DAK), UK ETA, US-/Indien-/China-/Russland-Visa, den Schweizer SwissPass sowie (über den Druckbogen) für Führerschein, internationalen Führerschein und österreichische Ausweise.",
      },
      {
        question: `Bekomme ich bei ${SITE_NAME} einen BSI-QR-Code für das Bürgeramt?`,
        answer:
          "Nein. Eine gesetzlich zertifizierte BSI-TR-03170-Cloud-Übermittlung darf zum Schutz vor Manipulationen keine zu Hause aufgenommenen Smartphone-Selfies annehmen.",
      },
    ],
    relatedLinks: [
      { href: "/ratgeber/passfoto-qr-code", label: "QR-Code Gesetz (DE)", description: "Alle Details zur BSI TR-03170 Regelung" },
      { href: "/gesundheitskarte-foto", label: "Gesundheitskarte eGK", description: "Direkt-Upload für TK, AOK, Barmer & DAK" },
      { href: "/visum-foto/grossbritannien", label: "UK ETA Foto", description: "Digitalfoto für Großbritannien" },
      { href: "/fuehrerschein-foto", label: "Führerschein Foto", description: "Gültig für Neuantrag & Umtausch" },
    ],
  },

  "biometrisches-passbild": {
    path: "/biometrisches-passbild",
    breadcrumbLabel: "Biometrisches Passbild",
    primaryKeyword: "biometrisches passbild",
    seoTitle: "Biometrisches Passbild (35×45 mm) online erstellen & prüfen",
    metaDescription:
      "Biometrisches Passbild nach ICAO-Norm 35×45 mm online erstellen: Kopfgröße 70–80 %, Augenlinie vermessen, Hintergrund entfernen & auf 10×15 cm ausdrucken.",
    h1: "Biometrisches Passbild (35 × 45 mm) online erstellen",
    intro:
      `Ein biometrisches Passbild erfordert präzise Geometrie: Der Kopf muss zwischen 32 und 36 mm hoch sein, die Augen müssen waagerecht auf der Normlinie liegen, und der Hintergrund muss frei von Schatten sein. ${SITE_NAME} prüft die Maße und richtet jedes Foto automatisch normgerecht aus.`,
    documentId: "biometrisch-35x45",
    ctaLabel: "Biometrie jetzt prüfen",
    widget: "druck-sparen",
    legalBanner: {
      type: "ok",
      title: "Universelle 35×45-mm-Norm für Führerschein, Visa, AT & CH",
      body: "Ideal für den deutschen Führerschein, internationalen Führerschein, Krankenkassen, Schengen-Visa sowie Reisepass und Ausweise in Österreich und der Schweiz. (Für deutsche Personalausweise und Reisepässe bitte den BSI-QR-Hinweis beachten.)",
    },
    checklistHeading: "Die wichtigsten Biometrie-Kriterien im Überblick",
    checklist: [
      {
        title: "Kopfhöhe 32 – 36 mm (ca. 70–80 % des Bildes)",
        detail: "Zu kleine oder abgeschnittene Köpfe sind der häufigste Ablehnungsgrund bei Behörden.",
      },
      {
        title: "Frontalaufnahme mit neutralem Ausdruck",
        detail: "Beide Ohren gleichmäßig sichtbar, Kopf nicht geneigt, Mund geschlossen, Augen offen.",
      },
      {
        title: "Gleichmäßige Ausleuchtung ohne Schlagschatten",
        detail: "Stellen Sie sich tagsüber frontal vor ein Fenster – vermeiden Sie Deckenlampen direkt über dem Kopf.",
      },
      {
        title: "Einfarbiger, heller Hintergrund",
        detail: "Unruhige Wände oder Möbel im Hintergrund werden automatisch entfernt und durch einen normgerechten hellen Ton ersetzt.",
      },
    ],
    comparisonRows: [
      { criterion: "Biometrie-Vermessung", defoto: "Automatisch (ICAO)", studio: "Manuell" },
      { criterion: "Beliebige Fehlversuche", defoto: "Kostenlos testen", studio: "Nur 1–2 Aufnahmen" },
      { criterion: "Digital + 10×15-cm-Bogen", defoto: "Beides inklusive", studio: "Oft Aufpreis" },
      { criterion: "Gesamtpreis", defoto: "7,99 € (+ ca. 0,29 € dm)", studio: "15 € – 25 €" },
    ],
    faqs: [
      {
        question: "Wie groß ist ein biometrisches Passbild in Millimetern?",
        answer:
          "Das Standardmaß in Deutschland, Österreich, der Schweiz und dem gesamten Schengen-Raum beträgt 35 mm Breite × 45 mm Höhe ohne weißen Rand.",
      },
      {
        question: "Darf man auf einem biometrischen Passbild lächeln?",
        answer:
          "Nein. Für biometrische Ausweis-, Führerschein- und Visumfotos ist ein neutraler Gesichtsausdruck mit geschlossenem Mund vorgeschrieben.",
      },
      {
        question: "Welche Hintergrundfarbe ist bei biometrischen Passbildern richtig?",
        answer:
          "Ein einfarbiger, heller Hintergrund (Weiß oder neutrales Hellgrau) mit gutem Kontrast zu Haaren und Kleidung. Österreich empfiehlt ausdrücklich ein neutrales Hellgrau.",
      },
    ],
    relatedLinks: [
      { href: "/fuehrerschein-foto", label: "Führerschein-Foto", description: "Inkl. Umtauschfrist-Rechner 2026–2033" },
      { href: "/oesterreich/passfoto", label: "Passfoto Österreich", description: "Nach PassG-DV für Pass, ID & Führerschein" },
      { href: "/ratgeber/passbild-groesse", label: "Alle Passbild-Größen", description: "Millimeter & Pixel aller Länder im Vergleich" },
      { href: "/ratgeber/passfoto-mit-brille", label: "Passfoto mit Brille", description: "Wann eine Brille erlaubt ist" },
    ],
  },

  "fuehrerschein-foto": {
    path: "/fuehrerschein-foto",
    breadcrumbLabel: "Führerschein-Foto",
    primaryKeyword: "führerschein foto",
    seoTitle: "Führerschein-Foto (35×45 mm) & Umtausch-Foto online erstellen",
    metaDescription:
      "Biometrisches Führerschein-Foto für Neuantrag & EU-Pflichtumtausch (Frist 2027) in 60 Sek. erstellen. Inkl. Umtauschfrist-Rechner & 10×15 cm Druckbogen.",
    h1: "Führerschein-Foto online erstellen – für Neuantrag & Pflichtumtausch",
    intro:
      "Für Ihren deutschen Führerschein (Ersterteilung, Verlängerung oder EU-Pflichtumtausch) gilt die BSI-Cloud-Pflicht für Personalausweise nicht: Ein selbst gedrucktes biometrisches Passfoto im Format 35 × 45 mm wird bei der Fahrerlaubnisbehörde weiterhin problemlos angenommen.",
    documentId: "fuehrerschein-de",
    ctaLabel: "Führerschein-Foto prüfen",
    widget: "umtauschfrist",
    legalBanner: {
      type: "ok",
      title: "Aktuelle Pflichtumtausch-Frist: Ausstellungsjahre 2002–2004 bis 19.01.2027",
      body: "Kartenführerscheine mit Ausstellungsjahr 2002 bis 2004 (Feld 4a) müssen bis zum 19. Januar 2027 umgetauscht werden. Sie benötigen dafür ein aktuelles biometrisches 35×45-mm-Foto – Sehtest und Prüfung entfallen.",
    },
    checklistHeading: "Vorgaben der Fahrerlaubnisbehörde für Ihr Führerschein-Foto",
    checklist: [
      {
        title: "Exaktes Maß: 35 × 45 mm im Hochformat",
        detail: "Auf glattem, glänzendem oder halbmattem Fotopapier (kein Struktur- oder Seidenrasterpapier).",
      },
      {
        title: "Aktualität des Fotos (kein altes Bild verwenden)",
        detail: "Das Foto sollte aktuell sein (nicht älter als 6–12 Monate) und Ihrem heutigen Aussehen entsprechen.",
      },
      {
        title: "Sofortdruck bei dm, Rossmann oder Müller",
        detail: "Mit unserem 10×15-cm-Bogen drucken Sie 4 bzw. 6 normgerechte Bilder für ca. 0,29 € direkt vor dem Behördentermin.",
      },
    ],
    comparisonRows: [
      { criterion: "Akzeptanz Fahrerlaubnisbehörde", defoto: "Biometrisch 35×45 mm", studio: "Biometrisch 35×45 mm" },
      { criterion: "Zeitaufwand", defoto: "1 Min. + Sofortdruck", studio: "Anfahrt + Wartezeit" },
      { criterion: "Digitaldatei für Online-Antrag", defoto: "Inklusive (413×531 px)", studio: "Meist extra berechnet" },
      { criterion: "Kosten", defoto: "7,99 € (+ ca. 0,29 € Druck)", studio: "15 € – 22 €" },
    ],
    faqs: [
      {
        question: "Brauche ich für den Führerschein-Umtausch auch einen QR-Code?",
        answer:
          "Nein. Die Pflicht zur elektronischen Cloud-Übermittlung nach BSI TR-03170 gilt bundesweit für Personalausweise, Reisepässe und Aufenthaltstitel – nicht für den Führerschein. Gedruckte biometrische 35×45-mm-Fotos werden von der Fahrerlaubnisbehörde regulär akzeptiert (einzelne Ämter bieten freiwillig eigene Terminals vor Ort an).",
      },
      {
        question: "Wie alt darf ein Passbild für den Führerschein sein?",
        answer:
          "Das Foto sollte aktuell sein – als Richtwert gelten maximal 6 bis 12 Monate. Ältere Fotos, auf denen Sie sich merklich verändert haben, darf die Behörde zurückweisen.",
      },
      {
        question: "Kann ich ein Schwarz-Weiß-Foto für den Führerschein abgeben?",
        answer:
          "Zwar werden gedruckte Führerscheine intern oft schwarz-weiß gelasert, Behörden verlangen bei der Einreichung jedoch ein aktuelles Farbfoto (unsere Ausgabe liefert immer volle Farbqualität).",
      },
    ],
    relatedLinks: [
      { href: "/internationaler-fuehrerschein-foto", label: "Int. Führerschein Foto", description: "Für Mietwagen außerhalb Europas" },
      { href: "/ratgeber/passfoto-drucken", label: "Druck-Anleitung (dm/A4)", description: "10×15 cm Bogen günstig ausdrucken" },
      { href: "/ratgeber/passfoto-mit-brille", label: "Brillen-Regeln", description: "Was bei Reflexionen gilt" },
      { href: "/schweiz/fuehrerausweis-foto", label: "Führerausweis Schweiz", description: "Vorgaben für Schweizer Kantone" },
    ],
  },

  "internationaler-fuehrerschein-foto": {
    path: "/internationaler-fuehrerschein-foto",
    breadcrumbLabel: "Internationaler Führerschein",
    primaryKeyword: "internationaler führerschein foto",
    seoTitle: "Foto für internationalen Führerschein (35×45 mm) erstellen",
    metaDescription:
      "Biometrisches Foto für den internationalen Führerschein (35×45 mm) schnell online erstellen & bei dm/Rossmann ausdrucken — sofort gültig für das Straßenverkehrsamt.",
    h1: "Foto für den internationalen Führerschein erstellen",
    intro:
      "Vor einer Fernreise in die USA, nach Kanada, Australien, Japan oder Thailand benötigen Sie beim Straßenverkehrsamt für den internationalen Führerschein ein gedrucktes biometrisches 35×45-mm-Passbild. Erstellen Sie das Foto in 60 Sekunden bequem zu Hause.",
    documentId: "internationaler-fuehrerschein-de",
    ctaLabel: "Foto jetzt erstellen",
    widget: "druck-sparen",
    legalBanner: {
      type: "ok",
      title: "Direkt mitnehmen – kein QR-Code erforderlich",
      body: "Für den grauen internationalen Führerschein (Abkommen von 1968 oder 1926) wird ein gedrucktes biometrisches Passfoto direkt eingeklebt und gesiegelt.",
    },
    checklistHeading: "So erledigen Sie das Foto vor dem Urlaub schnell und günstig",
    checklist: [
      {
        title: "Zwei Exemplare einplanen",
        detail: "Viele Straßenverkehrsämter benötigen ein bis zwei aktuelle 35×45-mm-Fotos – auf unserem 10×15-cm-Bogen erhalten Sie direkt 4 bis 6 Abzüge.",
      },
      {
        title: "Das Visum gleich mit erledigen",
        detail: "Reisen Sie in die USA, nach Australien, Großbritannien oder Japan? Bei uns erstellen Sie auch gleich die passenden digitalen Einreisefotos.",
      },
      {
        title: "Direkt beim Termin mitnehmen",
        detail: "Der internationale Führerschein wird von vielen Behörden direkt vor Ort zum Mitnehmen ausgestellt.",
      },
    ],
    comparisonRows: [
      { criterion: "Format", defoto: "Exakt 35×45 mm", studio: "35×45 mm" },
      { criterion: "Anzahl Abzüge", defoto: "4–6 Stück (10×15 cm)", studio: "Meist 4 Stück" },
      { criterion: "Auch abends/sonntags erstellbar", defoto: "Ja (24/7)", studio: "Nein" },
      { criterion: "Preis", defoto: "7,99 € (+ ca. 0,29 € Druck)", studio: "15 € – 22 €" },
    ],
    faqs: [
      {
        question: "Welches Foto brauche ich für den internationalen Führerschein?",
        answer:
          "Ein aktuelles, biometrisches Passfoto im Maß 35 × 45 mm auf glattem Fotopapier (kein BSI-QR-Code nötig).",
      },
      {
        question: "Wie viele Fotos muss ich mitbringen?",
        answer:
          "Meist reicht ein einzelnes aktuelles biometrisches Passfoto; einige Ämter verlangen zwei. Auf unserem 10×15-cm-Druckbogen haben Sie direkt mehrere Reservefotos.",
      },
    ],
    relatedLinks: [
      { href: "/fuehrerschein-foto", label: "EU-Führerschein Foto", description: "Inkl. Umtauschfrist-Rechner" },
      { href: "/visum-foto/usa", label: "USA Visum Foto", description: "51×51 mm für USA-Reisen" },
      { href: "/visum-foto/australien", label: "Australien Visum", description: "ImmiAccount-Foto" },
      { href: "/visum-foto/japan", label: "Japan Visum Foto", description: "45×45 mm Sondermaß" },
    ],
  },

  "gesundheitskarte-foto": {
    path: "/gesundheitskarte-foto",
    breadcrumbLabel: "Gesundheitskarte (eGK)",
    primaryKeyword: "gesundheitskarte bild",
    seoTitle: "Foto für Gesundheitskarte (TK, AOK, Barmer, DAK) online erstellen",
    metaDescription:
      "Passendes Foto für die elektronische Gesundheitskarte (eGK) erstellen: perfekte Maße für TK, AOK, Barmer, DAK & IKK. Hintergrund entfernen & sofort hochladen.",
    h1: "Foto für Ihre Gesundheitskarte (eGK) online erstellen",
    intro:
      "Ob Techniker Krankenkasse (TK), AOK, Barmer, DAK oder IKK: Für Ihre neue elektronische Gesundheitskarte laden Sie Ihr Bild direkt als JPEG im Online-Portal Ihrer Kasse hoch. Den Gang zum Fotografen können Sie sich dafür sparen.",
    documentId: "gesundheitskarte-de",
    ctaLabel: "eGK-Foto erstellen",
    widget: "krankenkassen",
    legalBanner: {
      type: "ok",
      title: "Online-Upload bei allen gesetzlichen Krankenkassen",
      body: "Die Krankenkassen erlauben ausdrücklich selbst aufgenommene Digitalfotos – wichtig sind nur ein ruhiger, heller Hintergrund, eine Frontalansicht und die passende Hochformat-Datei unter 5 MB.",
    },
    checklistHeading: "Warum Kassen-Portale selbst aufgenommene Handyfotos oft ablehnen",
    checklist: [
      {
        title: "Falscher Bildausschnitt (Querformat statt Hochformat)",
        detail: "Viele Smartphone-Selfies sind 4:3 oder 16:9 – wir schneiden auf das exakte Seitenverhältnis 35:45 (413 × 531 px) zu.",
      },
      {
        title: "Unruhiger Hintergrund in der Wohnung",
        detail: "Regale, Türen oder Schatten führen bei der automatischen Portalprüfung der Krankenkasse zum Abbruch.",
      },
      {
        title: "Zu große Datei (über 5 MB)",
        detail: "Unser Export liefert ein gestochen scharfes JPEG deutlich unterhalb des 5-MB-Limits.",
      },
    ],
    comparisonRows: [
      { criterion: "Direkter Upload bei TK/AOK/Barmer", defoto: "Ja, passende JPG-Datei", studio: "Oft nur Papierabzüge" },
      { criterion: "Freundlicher Gesichtsausdruck", defoto: "Leichtes Lächeln möglich*", studio: "Oft streng biometrisch" },
      { criterion: "Auch für Kinder-eGK geeignet", defoto: "Ja, bequem zu Hause", studio: "Zeitdruck vor Ort" },
      { criterion: "Preis", defoto: "7,99 € einmalig", studio: "15 € – 20 €" },
    ],
    faqs: [
      {
        question: "Muss das Foto für die Gesundheitskarte streng biometrisch sein?",
        answer:
          "Nein. Anders als beim Personalausweis verlangen Krankenkassen keine strenge Biometrie – ein leichtes, freundliches Lächeln mit geschlossenem Mund ist meist zulässig, solange der Kopf frontal ausgerichtet und der Hintergrund ruhig und hell ist.",
      },
      {
        question: "Ab welchem Alter braucht ein Kind ein Foto auf der Gesundheitskarte?",
        answer:
          "In Deutschland besteht ab dem 15. Geburtstag Bildpflicht auf der eGK (einige Kassen bieten dies auch früher freiwillig an). Für Jugendliche ist unser Online-Upload besonders schnell erledigt.",
      },
      {
        question: "Wohin muss ich das fertige Foto hochladen?",
        answer:
          "Direkt im Kundenportal oder in der App Ihrer Krankenkasse (z. B. Meine TK, Meine AOK, BARMER App, DAK App) – siehe Schritt-für-Schritt-Anleitung oben.",
      },
    ],
    relatedLinks: [
      { href: "/baby-passfoto", label: "Baby- & Kinderfoto", description: "Entspannt Kinderfotos zu Hause erstellen" },
      { href: "/fuehrerschein-foto", label: "Führerschein-Foto", description: "Biometrisches 35×45-mm-Druckfoto" },
      { href: "/bewerbungsfoto-online", label: "Bewerbungsfoto", description: "45×60-mm-Porträt für den Lebenslauf" },
      { href: "/schwerbehindertenausweis-foto", label: "Schwerbehindertenausweis", description: "Ohne Anfahrt für das Versorgungsamt" },
    ],
  },

  "baby-passfoto": {
    path: "/baby-passfoto",
    breadcrumbLabel: "Baby-Passfoto",
    primaryKeyword: "passfoto baby",
    seoTitle: "Baby-Passfoto & Kinder-Visumfoto bequem zu Hause erstellen",
    metaDescription:
      "Baby-Passfoto stressfrei zu Hause erstellen: perfekt für UK ETA, USA-/Indien-Visum, Krankenkasse & Österreich-Pass. Hintergrund wird automatisch weiß.",
    h1: "Baby- & Kinder-Passfoto stressfrei zu Hause erstellen",
    intro:
      "Im Fotostudio oder am Drogerie-Automaten still zu sitzen, ist für Babys und Kleinkinder kaum möglich. Fotografieren Sie Ihr Kind ganz entspannt zu Hause auf der Krabbeldecke – wir entfernen Hintergrund, Falten und Schatten automatisch.",
    documentId: "baby-passfoto",
    ctaLabel: "Baby-Foto kostenlos testen",
    widget: "baby-altersstufen",
    legalBanner: {
      type: "hinweis",
      title: "Wo Sie Ihr selbst aufgenommenes Babyfoto 2026 nutzen können",
      body: "Ideal für UK ETA (Pflicht auch für Babys), USA-, Indien- und China-Visa, Krankenkassen sowie österreichische Kinderpässe. Hinweis für Deutschland: Für einen deutschen Kinderreisepass bzw. Personalausweis gilt seit Mai 2025 auch bei Kindern die digitale Aufnahme im Bürgeramt oder bei zertifizierten Stellen.",
    },
    checklistHeading: "Der bewährte „Weißes-Laken-Trick“ für perfekte Babyfotos",
    checklist: [
      {
        title: "Baby auf weißes oder helles Laken legen",
        detail: "Legen Sie Ihr Baby am Fenster auf ein glattes helles Tuch und fotografieren Sie senkrecht von oben.",
      },
      {
        title: "Kein Schnuller, kein Spielzeug, keine Hände",
        detail: "Im fertigen Bildausschnitt dürfen weder Hände noch Kuscheltiere oder ein Schnuller zu sehen sein.",
      },
      {
        title: "Mehrere Aufnahmen in Ruhe testen",
        detail: `Da die Vorschau bei ${SITE_NAME} kostenlos ist, probieren Sie ohne Risiko, bis Augen und Blick perfekt sitzen.`,
      },
    ],
    comparisonRows: [
      { criterion: "Entspannte Atmosphäre", defoto: "Zu Hause im eigenen Tempo", studio: "Fremde Umgebung, Blitzlicht" },
      { criterion: "Anzahl Versuche", defoto: "Unbegrenzt testen (0 €)", studio: "Zeitdruck vor Ort" },
      { criterion: "Hintergrund-Glättung", defoto: "Automatisch (keine Lakenfalten)", studio: "Studio-Hocker oft schwer" },
      { criterion: "Preis", defoto: "7,99 € einmalig", studio: "18 € – 30 € (Kinderzuschlag)" },
    ],
    faqs: [
      {
        question: "Brauchen auch Babys für die UK ETA oder ein USA-Visum ein eigenes Foto?",
        answer:
          "Ja. Sowohl für die britische UK ETA als auch für US-, Indien- oder Schengen-Visa benötigt jedes Baby und Kleinkind ein eigenes, regelkonformes Porträtfoto.",
      },
      {
        question: "Müssen bei Neugeborenen die Augen komplett offen sein?",
        answer:
          "Bei Säuglingen und Neugeborenen gewähren Behörden leichte Toleranzen bei Mundschluss und Blickrichtung – der Kopf muss jedoch frontal sichtbar sein und es dürfen keine Hände von Eltern im Bild auftauchen.",
      },
    ],
    relatedLinks: [
      { href: "/visum-foto/grossbritannien", label: "UK ETA Foto", description: "Pflichtfoto auch für Babys & Kinder" },
      { href: "/visum-foto/usa", label: "USA Visum Foto", description: "51×51-mm-Format für Kindervisa" },
      { href: "/oesterreich/passfoto", label: "Passfoto Österreich", description: "Für österreichische Kinderpässe zulässig" },
      { href: "/gesundheitskarte-foto", label: "Gesundheitskarte eGK", description: "Upload für Kinder-Krankenkasse" },
    ],
  },

  "schwerbehindertenausweis-foto": {
    path: "/schwerbehindertenausweis-foto",
    breadcrumbLabel: "Schwerbehindertenausweis",
    primaryKeyword: "schwerbehindertenausweis foto",
    seoTitle: "Foto für Schwerbehindertenausweis (35×45 mm) bequem online erstellen",
    metaDescription:
      "Passbild für den Schwerbehindertenausweis ohne Anfahrt zu Hause erstellen: 35×45 mm JPEG für Online-Antrag beim Versorgungsamt + 10×15 cm Druckbogen.",
    h1: "Foto für den Schwerbehindertenausweis zu Hause erstellen",
    intro:
      "Für die Beantragung oder Verlängerung des Schwerbehindertenausweises beim Versorgungsamt ist keine beschwerliche Fahrt ins Fotostudio nötig. Erstellen Sie das normgerechte 35×45-mm-Foto einfach im Sitzen zu Hause – sofort nutzbar für Online-Portale oder als gedruckter Abzug per Post.",
    documentId: "schwerbehindertenausweis-de",
    ctaLabel: "Ausweisfoto jetzt erstellen",
    widget: "druck-sparen",
    legalBanner: {
      type: "ok",
      title: "Digital & per Post vom Versorgungsamt akzeptiert",
      body: "Für den Schwerbehindertenausweis gilt keine BSI-QR-Pflicht. Viele Bundesländer bieten zudem den direkten Online-Upload der 35×45-mm-Bilddatei im Antragsportal an.",
    },
    checklistHeading: "Tipps für eine entspannte Aufnahme zu Hause",
    checklist: [
      {
        title: "Im Sitzen bei Tageslicht fotografieren",
        detail: "Eine vertraute Person oder Pflegekraft kann das Foto bequem mit dem Smartphone aus ca. 1,2 m Abstand aufnehmen.",
      },
      {
        title: "Hintergrund wird komplett bereinigt",
        detail: "Kopfstütze, Möbel oder Zimmertür werden automatisch durch einen neutralen hellen Hintergrund ersetzt.",
      },
      {
        title: "Brille bei Bedarf aufbehalten",
        detail: "Eine normale Sehbrille ohne dunkle Tönung und ohne Reflexion wird beim Versorgungsamt akzeptiert.",
      },
    ],
    comparisonRows: [
      { criterion: "Anfahrt / Barrierefreiheit", defoto: "0 m – bequem daheim", studio: "Oft Treppen / Anreise" },
      { criterion: "Für Online-Versorgungsamt", defoto: "Direkt-Upload (413×531 px)", studio: "Meist nur Papier" },
      { criterion: "Für Post-Antrag", defoto: "10×15 cm & DIN-A4-PDF", studio: "Nur Papier" },
      { criterion: "Preis", defoto: "7,99 € einmalig", studio: "15 € – 25 €" },
    ],
    faqs: [
      {
        question: "Muss ein Foto für den Schwerbehindertenausweis biometrisch sein?",
        answer:
          "Versorgungsämter orientieren sich am 35 × 45 mm Passbildformat (Frontalansicht, neutraler Hintergrund). Unser Export erfüllt diese Vorgaben automatisch.",
      },
      {
        question: "Ab welchem Alter braucht man ein Foto auf dem Schwerbehindertenausweis?",
        answer:
          "In der Regel ab dem vollendeten 10. Lebensjahr (auf Wunsch auch früher). Unter 10 Jahren ist meist kein Lichtbild erforderlich.",
      },
    ],
    relatedLinks: [
      { href: "/gesundheitskarte-foto", label: "Gesundheitskarte eGK", description: "Online-Upload für TK, AOK, Barmer" },
      { href: "/ratgeber/passfoto-drucken", label: "Zuhause auf A4 drucken", description: "PDF-Druckanleitung für Heimdrucker" },
      { href: "/fuehrerschein-foto", label: "Führerschein-Foto", description: "35×45 mm Druckbogen" },
      { href: "/biometrisches-passbild", label: "Biometrisches Passbild", description: "Allgemeine 35×45 mm Norm" },
    ],
  },

  "bewerbungsfoto-online": {
    path: "/bewerbungsfoto-online",
    breadcrumbLabel: "Bewerbungsfoto online",
    primaryKeyword: "bewerbungsfoto erstellen",
    seoTitle: "Bewerbungsfoto online erstellen (45×60 mm) — Moderner Zuschnitt",
    metaDescription:
      "Professionelles Bewerbungsfoto für Lebenslauf, StepStone & LinkedIn online erstellen: saubere Hintergrund-Freistellung, 45×60 mm (600×800 px) Porträtformat.",
    h1: "Bewerbungsfoto online erstellen – sauber freigestellt im Format 45 × 60 mm",
    intro:
      "Im DACH-Raum ist ein gepflegtes Bewerbungsfoto im Lebenslauf weiterhin weit verbreitet. Machen Sie aus einer guten Tageslicht-Aufnahme ein sauber zugeschnittenes 45×60-mm-Bewerbungsfoto mit ruhigem, neutralem Hintergrund.",
    documentId: "bewerbungsfoto-de",
    ctaLabel: "Bewerbungsfoto erstellen",
    widget: "none",
    legalBanner: {
      type: "ok",
      title: "Tipp für den Lebenslauf: Freundliches Lächeln erwünscht",
      body: "Anders als beim Passbild dürfen und sollten Sie auf einem Bewerbungsfoto offen und sympathisch lächeln – nur die Kamera-Ausrichtung und der ruhige Hintergrund zählen.",
    },
    checklistHeading: "So wirkt Ihr selbst erstelltes Bewerbungsfoto wie vom Fotografen",
    checklist: [
      {
        title: "Natürliches Tageslicht von der Seite oder von vorn",
        detail: "Fotografieren Sie sich nicht mit hartem Handyblitz – weiches Fensterlicht sorgt für natürliche Hauttöne.",
      },
      {
        title: "Passendes Business- oder Smart-Casual-Outfit",
        detail: "Blazer, Hemd oder schlichter Pullover in gedeckten Farben heben sich ideal vom neutralen Hintergrund ab.",
      },
      {
        title: "Klassisches DACH-Format 45 × 60 mm (3:4)",
        detail: "Passt nahtlos in moderne Word-, Canva- und PDF-Lebenslaufvorlagen sowie Jobportale.",
      },
    ],
    comparisonRows: [
      { criterion: "Format", defoto: "45×60 mm (600×800 px)", studio: "45×60 mm" },
      { criterion: "Hintergrund entfernen", defoto: "Automatisch sauber", studio: "Leinwand" },
      { criterion: "Wartezeit", defoto: "60 Sekunden", studio: "Termin & Wartezeit" },
      { criterion: "Preis", defoto: "7,99 € einmalig", studio: "35 € – 80 €" },
    ],
    faqs: [
      {
        question: "Welche Größe hat ein klassisches Bewerbungsfoto?",
        answer:
          "Standard in Deutschland, Österreich und der Schweiz sind 45 × 60 mm (Seitenverhältnis 3:4) – digital ideal als scharfes 600×800-px-JPEG.",
      },
      {
        question: "Darf ich auf dem Bewerbungsfoto lächeln?",
        answer:
          "Unbedingt. Auf Bewerbungsfotos gibt es keine Biometrie-Pflicht; ein natürliches, selbstbewusstes Lächeln wirkt deutlich einladender.",
      },
    ],
    relatedLinks: [
      { href: "/ratgeber/passfoto-kleidung-und-regeln", label: "Kleidungs-Tipps", description: "Welche Farben & Schnitte optimal wirken" },
      { href: "/biometrisches-passbild", label: "Biometrisches Passbild", description: "Strenge 35×45 mm Behördennorm" },
      { href: "/gesundheitskarte-foto", label: "Gesundheitskarte eGK", description: "Digitalfoto für Ihre Krankenkasse" },
      { href: "/fuehrerschein-foto", label: "Führerschein-Foto", description: "Für das Straßenverkehrsamt" },
    ],
  },
};

export const DACH_DOC_SLUGS = Object.keys(DACH_DOC_PAGES);
