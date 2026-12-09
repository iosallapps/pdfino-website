import type { GuideLocaleContent } from "@/lib/guideLocales";

// German guides. Same facts and structure as lib/guides.ts (English), written for German
// searches measured with Google Suggest on 2026-12-09 ("dokument scannen iphone",
// "pdf unterschreiben iphone", "pdf verkleinern iphone", "pdf zusammenfügen iphone",
// "foto in pdf umwandeln iphone", "pdf ausfüllen iphone", "pdf mit passwort schützen iphone",
// "pdf seiten löschen iphone"). Apple's labels are quoted as Apple writes them in the German
// iPhone User Guide for iOS 26 (Vorschau, Dateien, Notizen) and the iOS runtime strings.
// Pdfino's tool names come from the app's Localizable.xcstrings.

const OPEN_IN_PREVIEW = "Öffne die App „Vorschau“ und dann dein PDF. Liegt es in „Dateien“, suche es zuerst dort.";

export const de: GuideLocaleContent = {
  ui: {
    guides: "Ratgeber",
    eyebrow: "Ratgeber für das iPhone",
    updated: "Aktualisiert am {date}, für iOS 26 und neuer",
    questions: "Häufige Fragen",
    moreGuides: "Weitere PDF-Ratgeber für das iPhone",
    allGuides: "Alle Ratgeber",
    readGuide: "Ratgeber lesen",
    language: "Sprache",
    skip: "Zum Hauptinhalt springen",
    menu: "Menü öffnen",
    getApp: "App laden",
    badgeAlt: "Laden im App Store",
    homeLabel: "Pdfino, Startseite",
    ctaTitle: "39 PDF-Werkzeuge **für die Hosentasche.**",
    ctaLead: "Kostenlos laden. Kein Konto nötig.",
    footerBlurb: "PDF-Werkzeuge für iPhone und iPad. Deine Dokumente bleiben auf deinem Gerät.",
    legal: "Rechtliches",
    support: "Support",
    privacy: "Datenschutzerklärung",
    terms: "Nutzungsbedingungen",
  },
  index: {
    title: "PDF-Ratgeber fürs iPhone: scannen, unterschreiben",
    description:
      "Schritt-für-Schritt-Anleitungen für PDFs auf dem iPhone: scannen, unterschreiben, verkleinern, zusammenfügen, ausfüllen, Passwort setzen.",
    h1: "PDF-Ratgeber fürs **iPhone.**",
    lead: "Klare Schritte für die PDF-Aufgaben, nach denen die meisten Leute suchen. Jeder Ratgeber zeigt zuerst den kostenlosen Weg in iOS und dann den schnelleren Weg mit Pdfino.",
  },
  guides: [
    {
      id: "scan-document-iphone",
      slug: "dokument-scannen-iphone",
      name: "Dokument als PDF scannen",
      title: "Dokument scannen mit dem iPhone: so wird es ein PDF",
      description:
        "Dokument scannen mit dem iPhone und als PDF speichern, mit „Notizen“ und „Vorschau“, Schritt für Schritt. Dazu ein schnellerer Weg mit Filtern und OCR.",
      h1: "Dokument scannen mit dem iPhone: so erstellst du ein PDF",
      summary: "Mach aus Papier ein sauberes PDF mit mehreren Seiten, mit der Kamera und „Notizen“, „Vorschau“ oder Pdfino.",
      intro: [
        "Für einen Brief, einen Kassenbon oder einen unterschriebenen Vertrag brauchst du keinen Scanner. Die Kamera deines iPhones erkennt die Ränder der Seite, richtet sie gerade aus und speichert das Ergebnis als PDF, das du per E-Mail verschicken oder hochladen kannst.",
        "Unten findest du die beiden Wege, die in iOS 26 schon eingebaut sind. Danach folgt ein schnellerer Ablauf für alle, die oft scannen und die Datei gleich danach bereinigen, unterschreiben oder verkleinern wollen.",
      ],
      builtIn: {
        heading: "Mit der App „Notizen“ scannen",
        intro: "„Notizen“ ist auf jedem iPhone vorhanden, und der Scanner dort sichert jeden Scan als PDF in einer Notiz.",
        steps: [
          "Öffne „Notizen“ und erstelle eine neue Notiz oder öffne die Notiz, in die der Scan soll.",
          "Tippe auf die Taste „Anhänge“ (die Büroklammer) und dann auf „Dokumente scannen“.",
          "Halte das iPhone über die Seite. Es erfasst die Seite von selbst, sobald es die Ränder erkennt. Wenn du selbst auslösen willst, schalte die automatische Erfassung aus und tippe auf die Auslösertaste. Ziehe dann die Ecken an die richtige Stelle und tippe auf „Behalten“.",
          "Scanne die nächsten Seiten genauso. Nutze „Blitz“ und „Filter“, wenn das Licht schlecht ist.",
          "Tippe auf „Fertig“. Der Scan wird als PDF in der Notiz gesichert.",
          "Um das PDF aus „Notizen“ herauszubekommen, öffne den Scan, tippe auf die Taste „Teilen“ und wähle „In ‚Dateien‘ sichern“, Mail oder „Nachrichten“.",
        ],
      },
      alternative: {
        heading: "Mit der App „Vorschau“ scannen",
        intro:
          "Seit iOS 26 hat das iPhone die App „Vorschau“ für PDFs. Sie scannt direkt in eine PDF-Datei statt in eine Notiz. Das ist praktisch, wenn der Scan in „Dateien“ landen soll.",
        steps: [
          "Öffne die App „Vorschau“.",
          "Tippe auf „Dokumente scannen“.",
          "Positioniere die Seite auf dem Bildschirm. Sie wird automatisch erfasst. Oder tippe auf „Automatisch“, um auf „Manuell“ zu wechseln, und nutze die Auslösertaste.",
          "Scanne bei Bedarf weitere Seiten und tippe dann auf eine Miniatur, um zuzuschneiden, zu drehen oder die Farben anzupassen.",
          "Tippe auf „Fertig“. „Vorschau“ erstellt das PDF, das du umbenennen, bewegen oder teilen kannst.",
        ],
      },
      pdfino: {
        heading: "Der schnellere Weg mit Pdfino",
        intro:
          "Pdfino nutzt denselben Kamerascanner des iPhones und hält dann die ganze Arbeit an einem Ort: Seiten prüfen, einen Look wählen und das Dokument fertigstellen, ohne zwischen Apps zu wechseln.",
        steps: [
          "Öffne Pdfino und gehe zu „PDF scannen“.",
          "Tippe auf „Dokument scannen“ oder importiere Bilder, die du schon aufgenommen hast, aus „Fotos“.",
          "Prüfe die Seiten: Drehe oder lösche jede Seite, füge weitere Seiten hinzu und wende einen von vier Filtern (Original, S/W, Verbessern oder Hoher Kontrast) auf alle Seiten gleichzeitig an.",
          "Erstelle das PDF und nutze darunter die Schnellaktionen, um es zu komprimieren, zuzuschneiden, zu unterschreiben, mit einem Wasserzeichen zu versehen, zu schützen, zusammenzuführen oder den Text daraus zu ziehen.",
        ],
        points: [
          "Vier Filter für verblasstes oder verschattetes Papier",
          "Vom Scan direkt zum Komprimieren, Unterschreiben oder Schützen",
          "PDF-Texterkennung macht gescannten Text durchsuchbar",
          "Auf deinem iPhone verarbeitet, nichts wird hochgeladen",
        ],
      },
      tips: {
        heading: "Tipps für einen schärferen Scan",
        items: [
          "Lege die Seite auf eine dunkle, ebene Fläche, damit die Ränder gut zu erkennen sind.",
          "Scanne bei gleichmäßigem Tageslicht und vermeide deinen eigenen Schatten auf dem Papier.",
          "Halte das Telefon gerade über die Seite statt schräg.",
          "Für Text, den du später durchsuchen oder kopieren willst, lasse die Texterkennung über das fertige PDF laufen.",
          "Ein Scan mit vielen Seiten kann groß werden. Verkleinere ihn, bevor du ihn per E-Mail verschickst.",
        ],
      },
      faqs: [
        {
          question: "Hat das iPhone einen eingebauten Dokumentenscanner?",
          answer:
            "Ja. Die App „Notizen“ hat einen unter „Anhänge“, dann „Dokumente scannen“. Mit iOS 26 hat auch die App „Vorschau“ eine Taste „Dokumente scannen“, die den Scan als PDF-Datei sichert.",
        },
        {
          question: "Wie kann ich mit dem iPhone kostenlos ein Dokument als PDF scannen?",
          answer:
            "Nutze „Notizen“ oder „Vorschau“. Beide sichern Scans als PDF und gehören zu iOS. Pdfino ist ebenfalls kostenlos ladbar, wenn du Filter und Folgewerkzeuge wie Komprimieren und Unterschreiben an einem Ort haben willst.",
        },
        {
          question: "Wo landen Scans aus „Notizen“?",
          answer:
            "Sie bleiben als PDF in der Notiz. Öffne den Scan und nutze die Taste „Teilen“, um ihn in „Dateien“ zu sichern oder zu verschicken.",
        },
        {
          question: "Kann ich ein gescanntes PDF durchsuchbar machen?",
          answer:
            "Ein Kamerascan ist ein Bild der Seite. Um den Text zu durchsuchen oder zu kopieren, brauchst du eine Texterkennung. In Pdfino fügt das Werkzeug „PDF-Texterkennung“ eine durchsuchbare Textebene hinzu, und „Text extrahieren“ liefert dir den Text selbst.",
        },
        {
          question: "Kann ich mehrere Seiten in ein einziges PDF scannen?",
          answer:
            "Ja. In „Notizen“, „Vorschau“ und Pdfino scannst du einfach Seite für Seite weiter, bevor du auf „Fertig“ tippst, und alle landen in einem einzigen PDF.",
        },
      ],
      related: ["photo-to-pdf-iphone", "compress-pdf-iphone", "sign-pdf-iphone"],
    },
    {
      id: "sign-pdf-iphone",
      slug: "pdf-unterschreiben-iphone",
      name: "PDF unterschreiben",
      title: "PDF unterschreiben mit dem iPhone (kostenlos, eingebaut)",
      description:
        "PDF unterschreiben auf dem iPhone, kostenlos mit „Markieren“ in „Vorschau“, Schritt für Schritt. Dazu ein schnellerer Weg mit gespeicherten Unterschriften",
      h1: "PDF unterschreiben mit dem iPhone",
      summary: "Setze deine handschriftliche Unterschrift mit „Markieren“ auf jedes PDF oder halte gespeicherte Unterschriften in Pdfino bereit.",
      intro: [
        "Jemand hat dir ein PDF zum Unterschreiben geschickt, und ein Drucker ist nicht in Sicht. Gute Nachricht: Dein iPhone kann deine handschriftliche Unterschrift in weniger als einer Minute auf das Dokument setzen, und du kannst es sofort zurückschicken.",
        "Hier ist der kostenlose Weg, der in iOS eingebaut ist, und danach eine schnellere Routine für alle, die oft Dokumente unterschreiben.",
      ],
      builtIn: {
        heading: "Mit „Markieren“ unterschreiben (in iOS eingebaut)",
        intro:
          "„Markieren“ gibt es überall dort, wo iOS ein PDF öffnet, auch in „Vorschau“, „Dateien“ und bei Anhängen in Mail. Diese Schritte nutzen „Vorschau“ unter iOS 26.",
        steps: [
          OPEN_IN_PREVIEW,
          "Tippe auf die Taste „Markieren“, um die Symbolleiste „Markieren“ einzublenden.",
          "Tippe auf die Taste „Hinzufügen“ (das Plus) und dann auf „Unterschrift hinzufügen“.",
          "Unterschreibe mit dem Finger. Tippe auf „Löschen“, um es noch einmal zu versuchen, und dann auf „Fertig“.",
          "Ziehe die Unterschrift auf die Unterschriftenzeile und ändere ihre Größe, indem du die Ecken ziehst oder zusammen- und auseinanderziehst.",
          "Tippe auf „Fertig“ und nutze dann die Taste „Teilen“, um das unterschriebene PDF per Mail, „Nachrichten“ oder AirDrop zu senden.",
        ],
        note:
          "iOS merkt sich die Unterschriften, die du erstellst. Beim nächsten Mal kannst du unter „Unterschrift hinzufügen“ eine auswählen, und mit „Unterschrift hinzufügen oder entfernen“ verwaltest du die Liste.",
      },
      pdfino: {
        heading: "Der schnellere Weg mit Pdfino",
        intro:
          "„PDF unterschreiben“ in Pdfino ist für Dokumente mit mehreren Seiten gemacht, auf denen unterschrieben werden muss, etwa Verträge mit Paraphen auf jeder Seite.",
        steps: [
          "Öffne Pdfino und gehe zu „PDF unterschreiben“.",
          "Zeichne deine Unterschrift oder wähle eine von bis zu fünf gespeicherten Unterschriften.",
          "Wähle das PDF, das du unterschreiben willst.",
          "Ziehe die Unterschrift in einer Live-Vorschau der Seite an die richtige Stelle und wähle, welche Seiten sie bekommen.",
          "Sichere das unterschriebene PDF und teile es.",
        ],
        points: [
          "Bis zu fünf gespeicherte Unterschriften",
          "Mehrere Seiten auf einmal unterschreiben",
          "Direkt nach dem Scannen eines Papierdokuments unterschreiben",
          "Nichts wird hochgeladen, kein Konto nötig",
        ],
      },
      tips: {
        heading: "Tipps für eine saubere Unterschrift",
        items: [
          "Drehe das iPhone vor dem Unterschreiben quer, dann hast du mehr Platz.",
          "Unterschreibe langsam. Eine ruhige Linie sieht mehr nach deiner Unterschrift mit dem Stift aus.",
          "Zoome in die Seite, bevor du die Unterschrift platzierst, damit sie genau auf der Zeile sitzt.",
          "Wenn das Formular auch deinen Namen und das Datum verlangt, fülle diese zuerst aus und unterschreibe zuletzt.",
          "Behalte die ursprüngliche, nicht unterschriebene Datei, indem du sie vor dem Unterschreiben dupliziert.",
        ],
      },
      faqs: [
        {
          question: "Kann ich ein PDF auf dem iPhone kostenlos unterschreiben?",
          answer:
            "Ja. „Markieren“ gehört zu iOS. Öffne das PDF in „Vorschau“ oder „Dateien“, tippe auf „Markieren“, dann auf die Taste „Hinzufügen“ und auf „Unterschrift hinzufügen“.",
        },
        {
          question: "Wie unterschreibe ich ein PDF aus einer E-Mail?",
          answer:
            "Öffne den Anhang in Mail und tippe auf die Taste „Markieren“, oder sichere ihn zuerst in „Dateien“. Füge dann deine Unterschrift hinzu und antworte mit der unterschriebenen Kopie.",
        },
        {
          question: "Ist eine auf dem iPhone gezeichnete Unterschrift rechtlich gültig?",
          answer:
            "In vielen Ländern wird eine gezeichnete Unterschrift für alltägliche Vereinbarungen akzeptiert, aber die Regeln hängen vom Land und vom Dokument ab. Frag im Zweifel bei der Person nach, die dir das PDF geschickt hat, was sie akzeptiert. Manche offiziellen Formulare müssen ausgedruckt und von Hand unterschrieben werden.",
        },
        {
          question: "Kann ich meine Unterschrift für das nächste Mal speichern?",
          answer:
            "Ja. iOS behält die Unterschriften, die du in „Markieren“ erstellst. Pdfino speichert bis zu fünf eigene, die du direkt platzieren kannst.",
        },
        {
          question: "Kann ich mehrere Seiten auf einmal unterschreiben?",
          answer:
            "Mit „Markieren“ setzt du die Unterschrift Seite für Seite. In „PDF unterschreiben“ von Pdfino wählst du die Seiten aus, und die Unterschrift wird auf jeder davon platziert.",
        },
      ],
      related: ["fill-pdf-form-iphone", "scan-document-iphone", "password-protect-pdf-iphone"],
    },
    {
      id: "compress-pdf-iphone",
      slug: "pdf-verkleinern-iphone",
      name: "PDF verkleinern",
      title: "PDF verkleinern auf dem iPhone (Dateigröße reduzieren)",
      description:
        "PDF zu groß für die E-Mail? PDF verkleinern auf dem iPhone mit dem Regler in „Vorschau“, oder mehrere auf einmal komprimieren und die Größen vergleichen.",
      h1: "PDF verkleinern auf dem iPhone",
      summary: "Verkleinere ein PDF, das zu groß für E-Mail oder Upload ist, mit „Vorschau“ oder mit fünf Qualitätsstufen in Pdfino.",
      intro: [
        "E-Mail-Limits, Upload-Formulare und Messenger lehnen Dateien ab einer bestimmten Größe ab, und gescannte PDFs sind oft die größten Übeltäter. Beim Komprimieren werden die Bilder im PDF kleiner, sodass die Datei deutlich schrumpft und trotzdem lesbar bleibt.",
        "iOS 26 kann in „Vorschau“ jetzt eine einfache Version davon. Wenn du PDFs regelmäßig komprimierst oder die endgültige Größe vor dem Senden wissen willst, gibt es unten einen schnelleren Weg.",
      ],
      builtIn: {
        heading: "Dateigröße mit „Vorschau“ reduzieren",
        intro: "Die App „Vorschau“ in iOS 26 hat in den Exportoptionen einen Schieberegler für die Größe.",
        steps: [
          OPEN_IN_PREVIEW,
          "Tippe auf die Taste „Aktionsmenü“ neben dem Dateinamen und dann auf „Exportieren“.",
          "Wähle PDF als Format.",
          "Bewege den Schieberegler in Richtung kleinerer Dateigröße.",
          "Sichere die exportierte Kopie und prüfe ihre Größe in „Dateien“, bevor du sie sendest.",
        ],
        note:
          "In älteren iOS-Versionen gibt es keine eingebaute Option zum Komprimieren von PDFs. Dann hilft nur ein Update auf iOS 26 oder eine App.",
      },
      pdfino: {
        heading: "Der schnellere Weg mit Pdfino",
        intro:
          "„PDF komprimieren“ ist das, wofür Pdfino ursprünglich gebaut wurde. Es zeigt dir die echte Größe vorher und nachher, damit du weißt, dass die Datei durchgeht, bevor du auf Senden tippst.",
        steps: [
          "Öffne Pdfino und gehe zu „PDF komprimieren“.",
          "Wähle ein PDF oder gleich mehrere auf einmal.",
          "Wähle eine Qualitätsstufe, von „Maximale Qualität“ bis „Extreme Komprimierung“.",
          "Komprimiere, prüfe die Größen vorher und nachher und teile oder sichere dann die kleineren Dateien.",
        ],
        points: [
          "Fünf Qualitätsstufen",
          "Mehrere PDFs auf einmal komprimieren",
          "Echte Dateigrößen vorher und nachher",
          "Bitte Siri, ein PDF zu komprimieren",
        ],
      },
      tips: {
        heading: "Tipps für ein kleineres PDF",
        items: [
          "Beginne mit einer mittleren Einstellung. Geh nur dann stärker, wenn die Datei immer noch zu groß ist.",
          "Scans und PDFs mit vielen Fotos schrumpfen am stärksten. PDFs nur mit Text sind schon klein.",
          "Zoome nach dem Komprimieren ins Kleingedruckte, um zu prüfen, ob es noch scharf ist.",
          "Entferne zuerst Seiten, die du nicht brauchst. Weniger Seiten ergeben eine kleinere Datei.",
          "Behalte das Original, bis die kleinere Kopie dort angekommen ist, wo sie hin soll.",
        ],
      },
      faqs: [
        {
          question: "Kann ich ein PDF auf dem iPhone ohne App verkleinern?",
          answer:
            "Mit iOS 26 ja. Öffne das PDF in „Vorschau“, tippe auf das Aktionsmenü, dann auf „Exportieren“, wähle PDF und verkleinere die Datei mit dem Schieberegler.",
        },
        {
          question: "Warum ist mein PDF so groß?",
          answer:
            "Meistens wegen der Bilder. Eine gescannte Seite ist ein komplettes Foto des Papiers, ein Scan mit zehn Seiten enthält also zehn Fotos. Das Komprimieren macht diese Bilder leichter.",
        },
        {
          question: "Verschlechtert das Komprimieren eines PDFs die Qualität?",
          answer:
            "Stärkere Komprimierung macht Bilder weicher. Eine ausgewogene Einstellung hält Text meist gut lesbar und senkt die Größe trotzdem stark. Prüfe das Ergebnis, bevor du es sendest.",
        },
        {
          question: "Kann ich mehrere PDFs auf einmal komprimieren?",
          answer: "Ja, in Pdfino. Wähle mehrere PDFs aus, und alle werden mit der gewählten Qualitätsstufe komprimiert.",
        },
        {
          question: "Werden meine Dateien zum Komprimieren hochgeladen?",
          answer: "Weder mit „Vorschau“ noch mit Pdfino. Beide komprimieren das PDF auf deinem iPhone.",
        },
      ],
      related: ["merge-pdf-iphone", "remove-pages-pdf-iphone", "scan-document-iphone"],
    },
    {
      id: "merge-pdf-iphone",
      slug: "pdf-zusammenfuegen-iphone",
      name: "PDFs zusammenfügen",
      title: "PDF zusammenfügen auf dem iPhone: so geht es",
      description:
        "PDF zusammenfügen auf dem iPhone mit „Dateien“ oder „Vorschau“, Schritt für Schritt. Dazu ein schnellerer Weg mit eigener Reihenfolge.",
      h1: "PDF zusammenfügen auf dem iPhone",
      summary: "Füge mehrere PDFs mit „Dateien“ oder „Vorschau“ zu einer Datei zusammen oder ziehe sie in Pdfino in die richtige Reihenfolge.",
      intro: [
        "Bewerbungen, Spesenabrechnungen und Schulformulare verlangen oft ein einziges PDF, während du drei oder vier hast. Du kannst sie auf dem iPhone ohne Computer zusammenfügen.",
        "Hier sind die beiden eingebauten Wege und danach ein schnellerer, bei dem du die Reihenfolge festlegst, bevor du zusammenführst.",
      ],
      builtIn: {
        heading: "Mit der App „Dateien“ zusammenfügen",
        intro: "„Dateien“ kann mehrere ausgewählte Dateien zu einem neuen PDF machen.",
        steps: [
          "Öffne „Dateien“ und gehe zu dem Ordner mit deinen PDFs. Verschiebe sie zuerst in einen Ordner, wenn sie verstreut liegen.",
          "Tippe auf die Taste „Mehr“ (die drei Punkte) und dann auf „Auswählen“.",
          "Wähle die PDFs in der Reihenfolge aus, in der sie zusammengefügt werden sollen.",
          "Tippe unten rechts auf die Taste „Mehr“ und dann auf die Option, die aus den Dateien ein PDF erstellt.",
          "Ein neues PDF erscheint im selben Ordner. Zum Umbenennen halte den Finger darauf und tippe auf „Umbenennen“.",
        ],
        note: "„Dateien“ fügt die ausgewählten Dateien in einer eigenen Reihenfolge zusammen. Nummeriere sie daher vorher mit 1, 2, 3, wenn die Reihenfolge wichtig ist.",
      },
      alternative: {
        heading: "Seiten aus einem anderen PDF in „Vorschau“ hinzufügen",
        intro: "Mit iOS 26 kannst du in „Vorschau“ auch eine zweite Datei in ein geöffnetes PDF einfügen.",
        steps: [
          OPEN_IN_PREVIEW,
          "Wenn du keine Seitenminiaturen siehst, tippe auf die Seitenzahl.",
          "Lege den Finger auf die Miniatur der Seite, nach der die neuen Seiten folgen sollen.",
          "Tippe auf „Aus Datei einfügen“ und wähle dann das PDF oder Bild aus, das du hinzufügen willst.",
        ],
      },
      pdfino: {
        heading: "Der schnellere Weg mit Pdfino",
        intro: "„PDFs zusammenführen“ zeigt jede Datei mit ihrer Seitenzahl und lässt dich sie in die gewünschte Reihenfolge ziehen, bevor etwas zusammengeführt wird.",
        steps: [
          "Öffne Pdfino und gehe zu „PDFs zusammenführen“.",
          "Füge zwei oder mehr PDFs hinzu.",
          "Ziehe die Dateien in die richtige Reihenfolge. Bei jeder siehst du, wie viele Seiten sie mitbringt.",
          "Tippe auf „Zusammenführen“ und sichere oder teile dann das zusammengeführte PDF.",
        ],
        points: [
          "Reihenfolge per Ziehen festlegen",
          "Seitenzahl bei jeder Datei sichtbar",
          "Das zusammengeführte PDF gleich danach komprimieren",
          "Auf deinem iPhone verarbeitet",
        ],
      },
      tips: {
        heading: "Tipps zum Zusammenfügen",
        items: [
          "Prüfe die Seitenreihenfolge in der fertigen Datei, bevor du sie sendest.",
          "Ein zusammengefügtes PDF kann groß werden. Komprimiere es, wenn eine E-Mail oder ein Upload es ablehnt.",
          "Entferne leere oder doppelte Seiten vor dem Zusammenfügen, damit du sie nicht mitschleppst.",
          "Gib der zusammengefügten Datei einen klaren Namen, zum Beispiel den Namen des Formulars und deinen Nachnamen.",
        ],
      },
      faqs: [
        {
          question: "Kann ich PDFs auf dem iPhone ohne App zusammenfügen?",
          answer:
            "Ja. Wähle in „Dateien“ die PDFs aus, tippe auf die Taste „Mehr“ und nimm die Option, die ein PDF erstellt. Mit iOS 26 kannst du in „Vorschau“ auch „Aus Datei einfügen“ nutzen.",
        },
        {
          question: "Wie bestimme ich die Reihenfolge zusammengefügter PDFs?",
          answer:
            "In „Dateien“ folgt die Reihenfolge der Sortierung der Dateien, deshalb hilft es, sie mit Nummern umzubenennen. In Pdfino ziehst du die Dateien in die gewünschte Reihenfolge.",
        },
        {
          question: "Kann ich Fotos und PDFs zusammenfügen?",
          answer:
            "„Dateien“ kann aus einer Mischung von Bildern und PDFs ein PDF erstellen, und auch „Aus Datei einfügen“ in „Vorschau“ nimmt Bilder an. In Pdfino wandelst du die Fotos mit „Bilder zu PDF“ in ein PDF um und führst dann zusammen.",
        },
        {
          question: "Gibt es eine Grenze, wie viele PDFs ich zusammenfügen kann?",
          answer: "Es gibt keine feste Zahl. Sehr große Dateien brauchen länger und ergeben ein größeres PDF, das du danach komprimieren kannst.",
        },
      ],
      related: ["compress-pdf-iphone", "remove-pages-pdf-iphone", "photo-to-pdf-iphone"],
    },
    {
      id: "photo-to-pdf-iphone",
      slug: "foto-in-pdf-umwandeln-iphone",
      name: "Foto in PDF umwandeln",
      title: "Foto in PDF umwandeln auf dem iPhone: so geht es",
      description:
        "Foto in PDF umwandeln auf dem iPhone mit „Dateien“ oder „Drucken“, Schritt für Schritt. Dazu ein schnellerer Weg, viele Fotos in Reihenfolge zu bringen.",
      h1: "Foto in PDF umwandeln auf dem iPhone",
      summary: "Wandle ein Bild oder viele Fotos in ein PDF um, in der Reihenfolge, die du wählst.",
      intro: [
        "Viele Formulare und Portale akzeptieren nur PDFs, während das Dokument, das du brauchst, ein Foto in deiner Mediathek ist. Ein Bild auf dem iPhone in ein PDF umzuwandeln, dauert nur ein paar Tipper.",
        "Hier sind zwei eingebaute Wege und danach ein schnellerer für mehrere Fotos auf einmal.",
      ],
      builtIn: {
        heading: "Mit der App „Dateien“ umwandeln",
        intro: "„Dateien“ kann aus Bildern ein PDF erstellen, aber die Fotos müssen zuerst in „Dateien“ liegen.",
        steps: [
          "Wähle in „Fotos“ die Bilder aus, tippe auf die Taste „Teilen“ und wähle „In ‚Dateien‘ sichern“. Suche einen Ordner aus.",
          "Öffne „Dateien“ und gehe zu diesem Ordner.",
          "Bei einem einzelnen Bild halte den Finger darauf und wähle im Menü die Option, die daraus ein PDF erstellt.",
          "Bei mehreren Bildern tippe auf die Taste „Mehr“, dann auf „Auswählen“, wähle die Bilder aus, tippe unten auf die Taste „Mehr“ und dann auf die Option, die ein PDF erstellt.",
          "Das neue PDF erscheint im selben Ordner, bereit zum Umbenennen und Teilen.",
        ],
      },
      alternative: {
        heading: "Mit „Drucken“ umwandeln",
        intro: "Die Druckvorschau lässt sich auch ohne Drucker als PDF sichern.",
        steps: [
          "Wähle in „Fotos“ die Bilder aus und tippe auf die Taste „Teilen“.",
          "Tippe auf „Drucken“.",
          "Spreize in der Druckvorschau zwei Finger auf der ersten Seite auseinander, um sie als PDF zu öffnen.",
          "Tippe auf die Taste „Teilen“ und wähle „In ‚Dateien‘ sichern“ oder sende sie weiter.",
        ],
      },
      pdfino: {
        heading: "Der schnellere Weg mit Pdfino",
        intro: "„Bilder zu PDF“ holt Bilder direkt aus deiner Mediathek, es gibt also keinen Umweg über „Dateien“.",
        steps: [
          "Öffne Pdfino und gehe zu „Bilder zu PDF“.",
          "Wähle die Bilder aus deiner Mediathek aus.",
          "Ziehe sie in die gewünschte Reihenfolge. Jedes wird eine Seite.",
          "Tippe auf „PDF erstellen“ und sichere oder teile es dann.",
        ],
        points: [
          "Fotos direkt aus deiner Mediathek wählen",
          "Seiten per Ziehen ordnen",
          "Funktioniert mit JPEG, PNG und HEIC",
          "„PDF scannen“ importiert Fotos ebenfalls, mit Filtern",
        ],
      },
      tips: {
        heading: "Tipps für ein gutes Foto-PDF",
        items: [
          "Wenn das Foto eine Papierseite zeigt, ergibt ein Scan eine flachere, sauberere Seite als ein normales Bild.",
          "Schneide Tisch und Hintergrund weg, bevor du umwandelst.",
          "Viele Fotos ergeben ein großes PDF. Komprimiere es, bevor du es hochlädst.",
          "Bringe die Seiten vor dem Umwandeln in die richtige Reihenfolge. Das geht schneller, als sie danach umzusortieren.",
        ],
      },
      faqs: [
        {
          question: "Wie speichere ich ein Bild auf dem iPhone als PDF?",
          answer:
            "Sichere das Bild in „Dateien“, halte den Finger darauf und tippe auf die Option, die ein PDF erstellt. Du kannst auch „Drucken“ im Menü „Teilen“ nutzen und die Finger auf der Vorschau spreizen, um ein PDF zu erhalten.",
        },
        {
          question: "Kann ich mehrere Fotos in ein PDF packen?",
          answer:
            "Ja. Wähle sie in „Dateien“ gemeinsam aus und nimm die Option, die ein PDF erstellt, oder wähle sie alle in „Bilder zu PDF“ von Pdfino und ziehe sie in Reihenfolge.",
        },
        {
          question: "Verringert das Umwandeln eines Fotos in ein PDF die Qualität?",
          answer: "Nein, das Bild wird unverändert in das PDF gelegt. Ist die Datei danach zu groß, komprimiere das PDF.",
        },
        {
          question: "Kann ich ein PDF wieder in Bilder umwandeln?",
          answer: "Ja. Das Werkzeug „PDF zu Bildern“ in Pdfino exportiert die Seiten als PNG oder JPEG.",
        },
      ],
      related: ["scan-document-iphone", "merge-pdf-iphone", "compress-pdf-iphone"],
    },
    {
      id: "fill-pdf-form-iphone",
      slug: "pdf-ausfuellen-iphone",
      name: "PDF-Formular ausfüllen",
      title: "PDF ausfüllen auf dem iPhone: Formulare einfach erledigen",
      description:
        "PDF ausfüllen auf dem iPhone mit „Vorschau“ und „Automatisch ausfüllen“, Schritt für Schritt, und was hilft, wenn ein Formular sich nicht ausfüllen lässt.",
      h1: "PDF ausfüllen auf dem iPhone",
      summary: "Fülle PDF-Formulare mit „Automatisch ausfüllen“ aus und löse das Problem bei Formularen, in die du nicht tippen kannst.",
      intro: [
        "Ein PDF-Formular kommt per E-Mail, und du musst es heute ausgefüllt zurückschicken. Auf dem iPhone kannst du hineintippen, es unterschreiben und zurücksenden, ohne etwas auszudrucken.",
        "Es gibt zwei Arten von PDF-Formularen. Ausfüllbare Formulare haben echte Felder, auf die du tippen kannst. Flache Formulare sind nur ein Bild eines Formulars, deshalb setzt du Textfelder darüber. Beide sind unten beschrieben.",
      ],
      builtIn: {
        heading: "Formular mit „Vorschau“ und „Automatisch ausfüllen“ ausfüllen",
        intro: "In iOS 26 füllt „Vorschau“ Formulare aus und kann deine Angaben aus deiner Kontaktkarte vorschlagen.",
        steps: [
          OPEN_IN_PREVIEW,
          "Tippe auf die Taste „Formular ausfüllen“.",
          "Tippe auf ein Feld und gib Text ein, oder tippe auf einen Vorschlag von „Automatisch ausfüllen“ über der Tastatur. „Automatisch ausfüllen“ nutzt „Meine Karte“ in „Kontakte“.",
          "Für ein Feld, das keinen Text annimmt, tippe auf die Taste „Hinzufügen“, wähle „Formulartextfeld hinzufügen“ und ziehe das Feld an die richtige Stelle.",
          "Zum Unterschreiben tippe auf die Taste „Hinzufügen“ und wähle „Unterschrift hinzufügen“.",
          "Tippe auf „Fertig“ und teile dann das ausgefüllte PDF.",
        ],
        note: "Fülle zuerst deine eigene „Meine Karte“ in „Kontakte“ aus. „Automatisch ausfüllen“ kann dann deinen Namen, deine Adresse, Telefonnummer und E-Mail in die passenden Felder setzen.",
      },
      pdfino: {
        heading: "Der schnellere Weg mit Pdfino",
        intro:
          "„Formulare ausfüllen“ in Pdfino findet jedes ausfüllbare Feld im PDF und zählt mit, was schon erledigt ist, damit bei einem langen Formular nichts untergeht.",
        steps: [
          "Öffne Pdfino und gehe zu „Formulare ausfüllen“.",
          "Wähle das PDF-Formular. Pdfino zeigt dir, wie viele Felder es gefunden hat.",
          "Fülle die Felder direkt auf der Seite aus und sieh zu, wie die Zahl der ausgefüllten Felder steigt.",
          "Sichere das Formular und unterschreibe es dann mit „PDF unterschreiben“ oder sperre es mit „PDF schützen“.",
        ],
        points: [
          "Findet jedes ausfüllbare Feld",
          "Zeigt, wie viele Felder ausgefüllt sind",
          "„PDF reduzieren“ fixiert die Antworten",
          "In derselben App unterschreiben und schützen",
        ],
      },
      tips: {
        heading: "Wenn sich ein PDF-Formular auf dem iPhone nicht ausfüllen lässt",
        items: [
          "Das Formular ist wahrscheinlich flach, ohne echte Felder. Nutze „Formulartextfeld hinzufügen“ in „Markieren“ oder „Vorschau“ und setze deinen Text auf die Linien. Pdfino sagt dir, wenn es keine Formularfelder findet.",
          "Das Formular ist gesperrt. Verlangt das PDF ein Passwort oder blockiert es das Bearbeiten, brauchst du das Passwort von der Person, die es geschickt hat. „PDF entsperren“ in Pdfino hebt die Sperre auf, sobald du dieses Passwort eingibst.",
          "Das Formular wurde in einer Ansicht geöffnet, die es nur anzeigt, etwa einer Webvorschau. Sichere es zuerst in „Dateien“ und öffne es dann in „Vorschau“.",
          "Eingetippte Antworten verschwinden in einer anderen App. Reduziere das PDF vor dem Senden, damit jeder Reader dieselben Antworten zeigt.",
        ],
      },
      faqs: [
        {
          question: "Warum kann ich ein PDF-Formular auf meinem iPhone nicht ausfüllen?",
          answer:
            "Meistens hat das Formular keine ausfüllbaren Felder, es gibt also nichts zum Antippen. Setze stattdessen mit „Formulartextfeld hinzufügen“ Textfelder darüber. Ist das PDF passwortgeschützt, brauchst du zuerst das Passwort.",
        },
        {
          question: "Woran erkenne ich, ob ein PDF-Formular ausfüllbar ist?",
          answer:
            "Tippe auf ein leeres Feld. Erscheint ein Cursor und öffnet sich die Tastatur, ist es ausfüllbar. „Formulare ausfüllen“ in Pdfino sagt dir außerdem, wie viele Felder es gefunden hat.",
        },
        {
          question: "Kann „Automatisch ausfüllen“ PDF-Formulare auf dem iPhone ausfüllen?",
          answer: "Ja. Tippe auf die Taste „Automatisch ausfüllen“ oder „Formular ausfüllen“, tippe auf ein Feld und wähle einen Vorschlag. Es nutzt die Angaben auf deiner „Meine Karte“ in „Kontakte“.",
        },
        {
          question: "Kann ich das Formular nach dem Ausfüllen unterschreiben?",
          answer: "Ja. Nutze die Taste „Hinzufügen“ und „Unterschrift hinzufügen“ in „Vorschau“ oder „Markieren“, oder „PDF unterschreiben“ in Pdfino.",
        },
        {
          question: "Kann Pdfino den Text ändern, der schon auf einem PDF steht?",
          answer:
            "Nein. Pdfino füllt Formularfelder aus, versieht PDFs mit Anmerkungen und fügt Unterschriften und Wasserzeichen hinzu, aber den vorhandenen Text eines PDFs bearbeitet es nicht.",
        },
      ],
      related: ["sign-pdf-iphone", "password-protect-pdf-iphone", "scan-document-iphone"],
    },
    {
      id: "password-protect-pdf-iphone",
      slug: "pdf-mit-passwort-schuetzen-iphone",
      name: "PDF mit Passwort schützen",
      title: "PDF mit Passwort schützen auf dem iPhone: so geht es",
      description:
        "PDF mit Passwort schützen auf dem iPhone mit „Vorschau“, Schritt für Schritt. Dazu: ein bekanntes Passwort entfernen und festlegen, was andere tun dürfen.",
      h1: "PDF mit Passwort schützen auf dem iPhone",
      summary: "Sperre ein PDF mit einem Passwort, bevor du es teilst, und entsperre eines, dessen Passwort du kennst.",
      intro: [
        "Kontoauszüge, Verträge und Ausweiskopien sollten nicht als offene Dateien unterwegs sein. Mit einem Passwort auf dem PDF können nur Personen es öffnen, denen du das Passwort gibst.",
        "In iOS 26 kann „Vorschau“ ein PDF sperren. Unten stehen diese Schritte und dazu, wie du ein Passwort entfernst, das du kennst.",
      ],
      builtIn: {
        heading: "PDF mit „Vorschau“ sperren",
        intro: "„Vorschau“ in iOS 26 hat für PDFs die Option „Sperren“.",
        steps: [
          OPEN_IN_PREVIEW,
          "Wenn du zusätzlich eine offene Kopie behalten willst, tippe zuerst auf die Taste „Aktionsmenü“ und dann auf „Duplizieren“.",
          "Tippe auf die Taste „Aktionsmenü“ neben dem Dateinamen und dann auf „Sperren“.",
          "Aktiviere „Passwort erforderlich“ und gib in die Felder „Passwort“ und „Bestätigen“ dasselbe Passwort ein.",
          "Tippe auf „Fertig“. Das PDF fragt jetzt bei jedem Öffnen nach dem Passwort.",
        ],
        note: "Sende das Passwort auf einem anderen Weg als die Datei, zum Beispiel das PDF per E-Mail und das Passwort per Textnachricht.",
      },
      pdfino: {
        heading: "Der schnellere Weg mit Pdfino",
        intro: "„PDF schützen“ setzt das Passwort auf einem Bildschirm, und „PDF entsperren“ nimmt es wieder ab, wenn du es kennst.",
        steps: [
          "Öffne Pdfino und gehe zu „PDF schützen“.",
          "Wähle das PDF.",
          "Gib ein Passwort ein. Die Stärkeanzeige sagt dir, wenn es schwach ist.",
          "Sichere das geschützte PDF und teile es.",
        ],
        points: [
          "Anzeige der Passwortstärke",
          "„PDF entsperren“ entfernt ein Passwort, das du kennst",
          "„Berechtigungen festlegen“ schränkt Drucken und Kopieren ein",
          "„Metadaten entfernen“ vor dem Teilen",
        ],
      },
      tips: {
        heading: "Tipps für ein sicheres PDF-Passwort",
        items: [
          "Nimm ein langes Passwort, etwa drei oder vier zufällige Wörter.",
          "Speichere das Passwort in deinem Passwortmanager. Ein vergessenes PDF-Passwort lässt sich nicht wiederherstellen.",
          "Schreibe das Passwort nie in dieselbe E-Mail wie die Datei.",
          "Um ein Passwort zu entfernen, öffne das PDF mit dem Passwort und nutze dann „PDF entsperren“ in Pdfino. Kein Werkzeug sollte behaupten, ein Passwort zu knacken, das du nicht kennst.",
        ],
      },
      faqs: [
        {
          question: "Kann ich ein PDF auf dem iPhone kostenlos mit einem Passwort schützen?",
          answer: "Ja, mit iOS 26. Öffne das PDF in „Vorschau“, tippe auf das Aktionsmenü, dann auf „Sperren“, aktiviere „Passwort erforderlich“ und gib das Passwort ein.",
        },
        {
          question: "Wie entferne ich ein Passwort von einem PDF auf dem iPhone?",
          answer:
            "Du brauchst das aktuelle Passwort. Öffne in Pdfino „PDF entsperren“, wähle die Datei und gib das Passwort ein, um eine entsperrte Kopie zu sichern. Pdfino kann kein PDF öffnen, dessen Passwort du nicht kennst.",
        },
        {
          question: "Funktioniert das Passwort auch auf einem Computer?",
          answer: "Ja. Das Passwort steckt im PDF selbst, daher fragt jedes PDF-Programm danach.",
        },
        {
          question: "Kann ich verhindern, dass andere mein PDF drucken oder kopieren?",
          answer: "Das Werkzeug „Berechtigungen festlegen“ in Pdfino setzt diese Einschränkungen. Bedenke, dass manche Programme sie nicht beachten.",
        },
      ],
      related: ["sign-pdf-iphone", "fill-pdf-form-iphone", "compress-pdf-iphone"],
    },
    {
      id: "remove-pages-pdf-iphone",
      slug: "pdf-seiten-loeschen-iphone",
      name: "Seiten aus einem PDF löschen",
      title: "PDF-Seiten löschen auf dem iPhone: so geht es",
      description:
        "PDF-Seiten löschen und umsortieren auf dem iPhone mit „Vorschau“, Schritt für Schritt. Dazu ein schnellerer Weg für viele Seiten auf einmal.",
      h1: "PDF-Seiten löschen auf dem iPhone",
      summary: "Lösche, ordne um oder behalte nur die Seiten, die du brauchst, mit „Vorschau“ oder Pdfino.",
      intro: [
        "Eine leere Seite vom Scanner, ein Deckblatt, das keiner braucht, eine Seite an der falschen Stelle. All das kannst du auf deinem iPhone beheben, ohne den Rest des Dokuments anzufassen.",
        "Hier ist der eingebaute Weg in „Vorschau“ und danach ein schnellerer, wenn viele Seiten wegsollen.",
      ],
      builtIn: {
        heading: "Seiten mit „Vorschau“ löschen",
        intro: "In iOS 26 kannst du in „Vorschau“ Seiten über die Miniaturen löschen, bewegen und drehen.",
        steps: [
          OPEN_IN_PREVIEW,
          "Wenn du keine Seitenminiaturen siehst, tippe auf die Seitenzahl.",
          "Lege den Finger auf die Miniatur der Seite, die du entfernen willst.",
          "Tippe auf „Seite löschen“.",
          "Um stattdessen eine Seite zu bewegen, lege den Finger auf ihre Miniatur, bis das Menü erscheint, und ziehe sie dann vor oder hinter eine andere Seite.",
        ],
      },
      pdfino: {
        heading: "Der schnellere Weg mit Pdfino",
        intro:
          "„Seiten löschen“ zeigt jede Seite in einem Raster. Tippe alle Seiten an, die weg sollen, und Pdfino sagt dir, wie viele gelöscht werden und wie viele übrig bleiben.",
        steps: [
          "Öffne Pdfino und gehe zu „Seiten löschen“.",
          "Wähle das PDF.",
          "Tippe jede Seite an, die du entfernen willst.",
          "Prüfe die Zahl der verbleibenden Seiten und sichere dann das neue PDF.",
        ],
        points: [
          "Viele Seiten in einem Durchgang entfernen",
          "„Seiten extrahieren“ behält nur die gewählten Seiten",
          "„Seiten neu anordnen“ per Ziehen",
          "Seiten auch drehen, zuschneiden und ersetzen",
        ],
      },
      tips: {
        heading: "Tipps zum Bearbeiten von Seiten",
        items: [
          "Dupliziere das PDF zuerst, falls du die entfernten Seiten später noch brauchen könntest.",
          "Wenn du von fünfzig Seiten nur zwei brauchst, extrahiere sie, statt die anderen 48 zu löschen.",
          "Nach dem Entfernen von Seiten ist die Datei oft kleiner. Komprimiere sie, wenn sie immer noch zu groß ist.",
          "Pdfino bearbeitet Seiten, nicht die Wörter darauf. Vorhandenen Text in einem PDF kann es nicht ändern.",
        ],
      },
      faqs: [
        {
          question: "Wie lösche ich eine Seite aus einem PDF auf dem iPhone?",
          answer:
            "Öffne das PDF in „Vorschau“, blende die Miniaturen durch Tippen auf die Seitenzahl ein, lege den Finger auf die Seite und tippe auf „Seite löschen“.",
        },
        {
          question: "Kann ich mehrere Seiten auf einmal löschen?",
          answer: "In „Vorschau“ entfernst du Seiten einzeln. In „Seiten löschen“ von Pdfino wählst du alle aus und entfernst sie gemeinsam.",
        },
        {
          question: "Wie ordne ich PDF-Seiten auf dem iPhone neu an?",
          answer:
            "Lege in „Vorschau“ den Finger auf eine Miniatur und ziehe sie an ihre neue Stelle. „Seiten neu anordnen“ in Pdfino funktioniert genauso und zeigt, woher jede Seite kam.",
        },
        {
          question: "Kann ich eine gelöschte Seite wiederherstellen?",
          answer: "Pdfino sichert das Ergebnis als neues PDF, deine Originaldatei behält also jede Seite.",
        },
      ],
      related: ["merge-pdf-iphone", "compress-pdf-iphone", "scan-document-iphone"],
    },
  ],
};
