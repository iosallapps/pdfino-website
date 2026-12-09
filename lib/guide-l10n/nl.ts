import type { GuideLocaleContent } from "@/lib/guideLocales";

// Dutch guides. Same facts and structure as lib/guides.ts (English), written for Dutch
// searches measured with Google Suggest on 2026-12-09 ("document scannen iphone",
// "pdf ondertekenen iphone", "pdf verkleinen iphone", "pdf samenvoegen iphone",
// "foto naar pdf iphone", "pdf invullen iphone", "pdf beveiligen met wachtwoord",
// "pdf pagina verwijderen iphone"). Apple's labels are quoted as Apple writes them in the Dutch
// iPhone User Guide for iOS 26 (Voorvertoning, Bestanden, Notities) and the iOS runtime strings.
// Pdfino's tool names come from the app's Localizable.xcstrings.

const OPEN_IN_PREVIEW = "Open de Voorvertoning-app en open je pdf. Staat het bestand in Bestanden, zoek het dan eerst daar.";

export const nl: GuideLocaleContent = {
  ui: {
    guides: "Handleidingen",
    eyebrow: "Handleiding voor de iPhone",
    updated: "Bijgewerkt op {date}, voor iOS 26 en nieuwer",
    questions: "Veelgestelde vragen",
    moreGuides: "Meer pdf-handleidingen voor de iPhone",
    allGuides: "Alle handleidingen",
    readGuide: "Lees de handleiding",
    language: "Taal",
    skip: "Ga naar de hoofdinhoud",
    menu: "Menu openen",
    getApp: "Download de app",
    badgeAlt: "Download in de App Store",
    homeLabel: "Pdfino, startpagina",
    ctaTitle: "39 pdf-tools **in je broekzak.**",
    ctaLead: "Gratis te downloaden. Geen account nodig.",
    footerBlurb: "Pdf-tools voor iPhone en iPad. Je documenten blijven op je apparaat.",
    legal: "Juridisch",
    support: "Support",
    privacy: "Privacybeleid",
    terms: "Gebruiksvoorwaarden",
  },
  index: {
    title: "Pdf-handleidingen voor iPhone: scannen, ondertekenen",
    description:
      "Stap-voor-stap handleidingen voor pdf's op de iPhone: scannen, ondertekenen, verkleinen, samenvoegen, invullen, foto's omzetten, wachtwoord instellen.",
    h1: "Pdf-handleidingen voor de **iPhone.**",
    lead: "Duidelijke stappen voor de pdf-klussen waar de meeste mensen naar zoeken. Elke handleiding laat eerst de gratis manier in iOS zien en daarna de snellere manier met Pdfino.",
  },
  guides: [
    {
      id: "scan-document-iphone",
      slug: "document-scannen-iphone",
      name: "Een document scannen naar pdf",
      title: "Document scannen met de iPhone: zo maak je een pdf",
      description:
        "Document scannen met de iPhone en bewaren als pdf, met Notities en Voorvertoning, stap voor stap. Plus een snellere manier met filters, opschonen en OCR.",
      h1: "Document scannen met de iPhone: zo maak je een pdf",
      summary: "Maak van papier een nette pdf met meerdere pagina's, met de camera en Notities, Voorvertoning of Pdfino.",
      intro: [
        "Je hebt geen scanner nodig om van een brief, een bonnetje of een getekend contract een pdf te maken. De camera van je iPhone vindt de randen van de pagina, trekt die recht en bewaart het resultaat als pdf die je kunt mailen of uploaden.",
        "Hieronder staan de twee manieren die in iOS 26 zijn ingebouwd, en daarna een snellere werkwijze als je vaak scant en het bestand meteen wilt opschonen, ondertekenen of verkleinen.",
      ],
      builtIn: {
        heading: "Scannen met de Notities-app",
        intro: "Notities staat op elke iPhone, en de scanner daarin bewaart elke scan als pdf in een notitie.",
        steps: [
          "Open Notities en maak een nieuwe notitie, of open de notitie waarin de scan moet komen.",
          "Tik op de bijlagenknop (de paperclip) en tik op ‘Scan documenten’.",
          "Houd je iPhone boven de pagina. De pagina wordt vanzelf vastgelegd zodra de iPhone de randen vindt. Wil je zelf de foto maken, schakel dan het automatisch vastleggen uit en tik op de sluiterknop. Sleep daarna de hoeken op hun plek en tik op ‘Bewaar’.",
          "Scan de volgende pagina's op dezelfde manier. Gebruik ‘Flits’ en ‘Filters’ als het licht slecht is.",
          "Tik op ‘Gereed’. De scan wordt als pdf in de notitie bewaard.",
          "Om de pdf uit Notities te halen, open je de scan, tik je op de deelknop en kies je ‘Bewaar in Bestanden’, Mail of Berichten.",
        ],
      },
      alternative: {
        heading: "Scannen met de Voorvertoning-app",
        intro:
          "Sinds iOS 26 heeft de iPhone een Voorvertoning-app voor pdf's. Die scant rechtstreeks naar een pdf-bestand in plaats van naar een notitie. Handig als de scan in Bestanden moet komen.",
        steps: [
          "Open de Voorvertoning-app.",
          "Tik op ‘Scan documenten’.",
          "Zet de pagina in beeld. Die wordt automatisch vastgelegd, of tik op ‘Automatisch’ om over te schakelen naar ‘Handmatig’ en gebruik de sluiterknop.",
          "Scan zo nodig meer pagina's en tik dan op een miniatuur om bij te snijden, te draaien of de kleuren aan te passen.",
          "Tik op ‘Gereed’. Voorvertoning maakt de pdf, die je een andere naam kunt geven, kunt verplaatsen of delen.",
        ],
      },
      pdfino: {
        heading: "De snellere manier met Pdfino",
        intro:
          "Pdfino gebruikt dezelfde camerascanner van de iPhone en houdt daarna alles op één plek: pagina's controleren, een uitstraling kiezen en het document afmaken zonder tussen apps te wisselen.",
        steps: [
          "Open Pdfino en ga naar PDF scannen.",
          "Tik op Scan document, of importeer foto's die je al hebt gemaakt uit Foto's.",
          "Controleer de pagina's: draai of verwijder een pagina, voeg pagina's toe en pas een van de vier filters (Origineel, Z/W, Verbeteren of Hoog contrast) in één keer op alle pagina's toe.",
          "Maak de pdf en gebruik daaronder de snelle acties om hem te comprimeren, bij te snijden, te ondertekenen, van een watermerk te voorzien, te beveiligen, samen te voegen of de tekst eruit te halen.",
        ],
        points: [
          "Vier filters voor vergeeld of beschaduwd papier",
          "Van scan direct naar comprimeren, ondertekenen of beveiligen",
          "OCR op PDF maakt gescande tekst doorzoekbaar",
          "Verwerkt op je iPhone, er wordt niets geüpload",
        ],
      },
      tips: {
        heading: "Tips voor een scherpere scan",
        items: [
          "Leg de pagina op een donker, vlak oppervlak, zodat de randen goed afsteken.",
          "Scan bij gelijkmatig daglicht en vermijd je eigen schaduw op het papier.",
          "Houd de telefoon recht boven de pagina in plaats van schuin.",
          "Wil je de tekst later doorzoeken of kopiëren, voer dan OCR uit op de afgewerkte pdf.",
          "Een scan met veel pagina's kan groot worden. Verklein hem voordat je hem mailt.",
        ],
      },
      faqs: [
        {
          question: "Heeft de iPhone een ingebouwde documentscanner?",
          answer:
            "Ja. De Notities-app heeft er een onder de bijlagenknop, met ‘Scan documenten’. Op iOS 26 heeft de Voorvertoning-app ook een knop ‘Scan documenten’, die de scan als pdf-bestand bewaart.",
        },
        {
          question: "Hoe scan ik gratis een document naar pdf op de iPhone?",
          answer:
            "Gebruik Notities of Voorvertoning. Beide bewaren scans als pdf en zitten bij iOS. Pdfino is ook gratis te downloaden, als je filters en vervolgtools zoals comprimeren en ondertekenen op één plek wilt.",
        },
        {
          question: "Waar komen scans uit Notities terecht?",
          answer:
            "Ze blijven als pdf in de notitie. Open de scan en gebruik de deelknop om hem in Bestanden te bewaren of te versturen.",
        },
        {
          question: "Kan ik een gescande pdf doorzoekbaar maken?",
          answer:
            "Een camerascan is een foto van de pagina. Om de tekst te doorzoeken of te kopiëren, heb je tekstherkenning nodig. In Pdfino voegt de tool OCR op PDF een doorzoekbare tekstlaag toe en geeft Tekst extraheren je de tekst zelf.",
        },
        {
          question: "Kan ik meerdere pagina's in één pdf scannen?",
          answer:
            "Ja. In Notities, Voorvertoning en Pdfino scan je pagina na pagina door voordat je op Gereed tikt, en ze komen allemaal in één pdf.",
        },
      ],
      related: ["photo-to-pdf-iphone", "compress-pdf-iphone", "sign-pdf-iphone"],
    },
    {
      id: "sign-pdf-iphone",
      slug: "pdf-ondertekenen-iphone",
      name: "Een pdf ondertekenen",
      title: "Pdf ondertekenen op de iPhone (gratis, ingebouwd)",
      description:
        "Pdf ondertekenen op de iPhone, gratis met Markeringen in Voorvertoning, stap voor stap. Plus een snellere manier om bewaarde handtekeningen te plaatsen.",
      h1: "Pdf ondertekenen op de iPhone",
      summary: "Zet je handgeschreven handtekening met Markeringen op elke pdf, of houd bewaarde handtekeningen klaar in Pdfino.",
      intro: [
        "Iemand heeft je een pdf gestuurd om te ondertekenen en er is geen printer in de buurt. Goed nieuws: je iPhone kan je handgeschreven handtekening in minder dan een minuut op het document zetten, en je kunt het meteen terugsturen.",
        "Hier is de gratis manier die in iOS is ingebouwd, gevolgd door een snellere routine als je vaak documenten ondertekent.",
      ],
      builtIn: {
        heading: "Ondertekenen met Markeringen (ingebouwd in iOS)",
        intro:
          "Markeringen is beschikbaar overal waar iOS een pdf opent, ook in Voorvertoning, Bestanden en bijlagen in Mail. Deze stappen gebruiken Voorvertoning op iOS 26.",
        steps: [
          OPEN_IN_PREVIEW,
          "Tik op de markeringsknop om de markeringsknoppenbalk te tonen.",
          "Tik op de knop met het plusteken en tik op ‘Voeg handtekening toe’.",
          "Zet je handtekening met je vinger. Tik op ‘Wis’ om het opnieuw te proberen en tik dan op ‘Gereed’.",
          "Sleep de handtekening naar de handtekeningregel en maak hem groter of kleiner door aan de hoeken te slepen of te knijpen.",
          "Tik op ‘Gereed’ en gebruik dan de deelknop om de getekende pdf te versturen via Mail, Berichten of AirDrop.",
        ],
        note:
          "iOS onthoudt de handtekeningen die je maakt. De volgende keer kun je bij ‘Voeg handtekening toe’ er een kiezen, en met ‘Voeg handtekening toe of verwijder’ beheer je de lijst.",
      },
      pdfino: {
        heading: "De snellere manier met Pdfino",
        intro:
          "PDF digitaal ondertekenen in Pdfino is gemaakt voor documenten met meerdere pagina's om te tekenen, zoals contracten met paraaf op elke pagina.",
        steps: [
          "Open Pdfino en ga naar PDF digitaal ondertekenen.",
          "Teken je handtekening, of kies een van maximaal vijf bewaarde handtekeningen.",
          "Kies de pdf die je wilt ondertekenen.",
          "Sleep de handtekening op een live voorvertoning van de pagina op zijn plek en kies op welke pagina's hij komt.",
          "Bewaar de getekende pdf en deel hem.",
        ],
        points: [
          "Maximaal vijf bewaarde handtekeningen",
          "Meerdere pagina's in één keer ondertekenen",
          "Meteen ondertekenen na het scannen van een papieren document",
          "Er wordt niets geüpload, geen account nodig",
        ],
      },
      tips: {
        heading: "Tips voor een nette handtekening",
        items: [
          "Draai de iPhone horizontaal voordat je tekent, dan heb je meer ruimte.",
          "Teken langzaam. Een rustige lijn lijkt meer op je handtekening met pen.",
          "Zoom in op de pagina voordat je de handtekening plaatst, zodat hij precies op de regel staat.",
          "Moet je ook je naam en de datum invullen, doe dat dan eerst en onderteken als laatste.",
          "Bewaar het originele, niet-ondertekende bestand door het te dupliceren voordat je tekent.",
        ],
      },
      faqs: [
        {
          question: "Kan ik gratis een pdf ondertekenen op de iPhone?",
          answer:
            "Ja. Markeringen is onderdeel van iOS. Open de pdf in Voorvertoning of Bestanden, tik op Markeringen, dan op de knop met het plusteken en op ‘Voeg handtekening toe’.",
        },
        {
          question: "Hoe onderteken ik een pdf-bijlage uit een e-mail?",
          answer:
            "Open de bijlage in Mail en tik op de markeringsknop, of bewaar hem eerst in Bestanden. Voeg dan je handtekening toe en beantwoord de e-mail met de getekende kopie.",
        },
        {
          question: "Is een handtekening die je op de iPhone tekent juridisch geldig?",
          answer:
            "In veel landen wordt een getekende handtekening geaccepteerd voor alledaagse afspraken, maar de regels hangen af van het land en het document. Vraag bij twijfel aan de afzender van de pdf wat die accepteert. Sommige officiële formulieren moeten worden afgedrukt en met de hand ondertekend.",
        },
        {
          question: "Kan ik mijn handtekening bewaren voor de volgende keer?",
          answer:
            "Ja. iOS bewaart de handtekeningen die je in Markeringen maakt. Pdfino bewaart er maximaal vijf van zichzelf, klaar om te plaatsen.",
        },
        {
          question: "Kan ik meer dan één pagina tegelijk ondertekenen?",
          answer:
            "Met Markeringen plaats je de handtekening pagina voor pagina. In PDF digitaal ondertekenen van Pdfino kies je de pagina's om te tekenen en wordt de handtekening op elk daarvan geplaatst.",
        },
      ],
      related: ["fill-pdf-form-iphone", "scan-document-iphone", "password-protect-pdf-iphone"],
    },
    {
      id: "compress-pdf-iphone",
      slug: "pdf-verkleinen-iphone",
      name: "Een pdf verkleinen",
      title: "Pdf verkleinen op de iPhone (bestandsgrootte beperken)",
      description:
        "Pdf te groot om te mailen? Pdf verkleinen op de iPhone met de schuifknop in Voorvertoning, of comprimeer meerdere pdf's en zie de grootte voor en na.",
      h1: "Pdf verkleinen op de iPhone",
      summary: "Maak een pdf kleiner die te groot is om te mailen of te uploaden, met Voorvertoning of met vijf kwaliteitsniveaus in Pdfino.",
      intro: [
        "Mailgrenzen, uploadformulieren en berichten-apps weigeren bestanden boven een bepaalde grootte, en gescande pdf's zijn vaak de grootste boosdoeners. Door te comprimeren worden de afbeeldingen in de pdf kleiner, zodat het bestand flink slinkt en toch leesbaar blijft.",
        "iOS 26 kan hiervan nu een eenvoudige versie in Voorvertoning. Comprimeer je regelmatig pdf's, of wil je de uiteindelijke grootte weten voordat je verstuurt, dan is er hieronder een snellere manier.",
      ],
      builtIn: {
        heading: "Bestandsgrootte beperken met Voorvertoning",
        intro: "De Voorvertoning-app op iOS 26 heeft een schuifknop voor de grootte in de exportopties.",
        steps: [
          OPEN_IN_PREVIEW,
          "Tik op de taakmenuknop naast de bestandsnaam en tik op ‘Exporteer’.",
          "Kies PDF als structuur.",
          "Verschuif de schuifknop naar een kleinere bestandsgrootte.",
          "Bewaar de geëxporteerde kopie en controleer de grootte in Bestanden voordat je hem verstuurt.",
        ],
        note:
          "Op oudere iOS-versies is er geen ingebouwde optie om pdf's te comprimeren. Dan helpt alleen updaten naar iOS 26 of een app gebruiken.",
      },
      pdfino: {
        heading: "De snellere manier met Pdfino",
        intro:
          "PDF comprimeren is waarvoor Pdfino oorspronkelijk is gemaakt. Het laat je de echte grootte voor en na zien, zodat je weet dat het bestand erdoor komt voordat je op verzenden tikt.",
        steps: [
          "Open Pdfino en ga naar PDF comprimeren.",
          "Kies één pdf of meteen een hele reeks.",
          "Kies een kwaliteitsniveau, van Maximale kwaliteit tot Extreme compressie.",
          "Comprimeer, bekijk de groottes voor en na en deel of bewaar de kleinere bestanden.",
        ],
        points: [
          "Vijf kwaliteitsniveaus",
          "Meerdere pdf's tegelijk comprimeren",
          "Echte bestandsgroottes voor en na",
          "Vraag Siri om een pdf te comprimeren",
        ],
      },
      tips: {
        heading: "Tips voor een kleinere pdf",
        items: [
          "Begin met een middelste instelling. Ga alleen sterker als het bestand nog te groot is.",
          "Scans en pdf's met veel foto's worden het kleinst. Pdf's met alleen tekst zijn al klein.",
          "Zoom na het comprimeren in op de kleine lettertjes om te zien of ze nog scherp zijn.",
          "Verwijder eerst pagina's die je niet nodig hebt. Minder pagina's geeft een kleiner bestand.",
          "Bewaar het origineel totdat de kleinere kopie is aangekomen waar hij moet zijn.",
        ],
      },
      faqs: [
        {
          question: "Kan ik een pdf op de iPhone verkleinen zonder app?",
          answer:
            "Op iOS 26 wel. Open de pdf in Voorvertoning, tik op het taakmenu, tik op ‘Exporteer’, kies PDF en gebruik de schuifknop om de bestandsgrootte te beperken.",
        },
        {
          question: "Waarom is mijn pdf zo groot?",
          answer:
            "Meestal door afbeeldingen. Een gescande pagina is een complete foto van het papier, dus een scan van tien pagina's bevat tien foto's. Comprimeren maakt die afbeeldingen lichter.",
        },
        {
          question: "Gaat de kwaliteit omlaag als ik een pdf comprimeer?",
          answer:
            "Sterkere compressie maakt afbeeldingen zachter. Een gebalanceerde instelling houdt tekst meestal goed leesbaar en verkleint het bestand toch flink. Controleer het resultaat voordat je het verstuurt.",
        },
        {
          question: "Kan ik meerdere pdf's tegelijk comprimeren?",
          answer: "Ja, in Pdfino. Kies een reeks pdf's en ze worden allemaal gecomprimeerd met het kwaliteitsniveau dat je kiest.",
        },
        {
          question: "Worden mijn bestanden geüpload om ze te comprimeren?",
          answer: "Niet met Voorvertoning en niet met Pdfino. Beide comprimeren de pdf op je iPhone.",
        },
      ],
      related: ["merge-pdf-iphone", "remove-pages-pdf-iphone", "scan-document-iphone"],
    },
    {
      id: "merge-pdf-iphone",
      slug: "pdf-samenvoegen-iphone",
      name: "Pdf's samenvoegen",
      title: "Pdf samenvoegen op de iPhone: zo doe je dat",
      description:
        "Pdf samenvoegen op de iPhone met Bestanden of Voorvertoning, stap voor stap. Plus een snellere manier om samen te voegen in de volgorde die je wilt.",
      h1: "Pdf samenvoegen op de iPhone",
      summary: "Voeg meerdere pdf's samen tot één bestand met Bestanden of Voorvertoning, of sleep ze op volgorde in Pdfino.",
      intro: [
        "Sollicitaties, declaraties en schoolformulieren vragen vaak om één pdf, terwijl je er drie of vier hebt. Je kunt ze op je iPhone samenvoegen zonder computer.",
        "Hier zijn de twee ingebouwde manieren, en daarna een snellere waarbij je de volgorde bepaalt voordat je samenvoegt.",
      ],
      builtIn: {
        heading: "Samenvoegen met de Bestanden-app",
        intro: "Bestanden kan meerdere geselecteerde bestanden omzetten in één nieuwe pdf.",
        steps: [
          "Open Bestanden en ga naar de map met je pdf's. Zet ze eerst in één map als ze verspreid staan.",
          "Tik op de knop ‘Meer’ (de drie stippen) en tik op ‘Selecteer’.",
          "Selecteer de pdf's in de volgorde waarin ze moeten worden samengevoegd.",
          "Tik rechtsonder op de knop ‘Meer’ en tik op de optie die een pdf maakt.",
          "Er verschijnt een nieuwe pdf in dezelfde map. Geef hem een andere naam door je vinger erop te houden en op ‘Wijzig naam’ te tikken.",
        ],
        note: "Bestanden voegt de geselecteerde bestanden samen in zijn eigen volgorde, dus geef ze eerst de namen 1, 2, 3 als de volgorde ertoe doet.",
      },
      alternative: {
        heading: "Pagina's uit een andere pdf toevoegen in Voorvertoning",
        intro: "Op iOS 26 kun je in Voorvertoning ook een tweede bestand in een geopende pdf invoegen.",
        steps: [
          OPEN_IN_PREVIEW,
          "Zie je geen paginaminiaturen, tik dan op het aantal pagina's.",
          "Houd je vinger op de miniatuur van de pagina waarna de nieuwe pagina's moeten komen.",
          "Tik op ‘Voeg in uit bestand’ en kies de pdf of afbeelding die je wilt toevoegen.",
        ],
      },
      pdfino: {
        heading: "De snellere manier met Pdfino",
        intro: "PDF's samenvoegen toont elk bestand met het aantal pagina's en laat je ze in de gewenste volgorde slepen voordat er iets wordt samengevoegd.",
        steps: [
          "Open Pdfino en ga naar PDF's samenvoegen.",
          "Voeg twee of meer pdf's toe.",
          "Sleep de bestanden in de juiste volgorde. Bij elk bestand zie je hoeveel pagina's het meebrengt.",
          "Tik op Samenvoegen en bewaar of deel de samengevoegde pdf.",
        ],
        points: [
          "Slepen om de volgorde te bepalen",
          "Aantal pagina's bij elk bestand zichtbaar",
          "De samengevoegde pdf meteen daarna comprimeren",
          "Verwerkt op je iPhone",
        ],
      },
      tips: {
        heading: "Tips voor het samenvoegen",
        items: [
          "Controleer de paginavolgorde in het eindbestand voordat je het verstuurt.",
          "Een samengevoegde pdf kan groot worden. Comprimeer hem als een e-mail of upload hem weigert.",
          "Verwijder lege of dubbele pagina's vóór het samenvoegen, zodat je ze niet meesleept.",
          "Geef het samengevoegde bestand een duidelijke naam, zoals de naam van het formulier en je achternaam.",
        ],
      },
      faqs: [
        {
          question: "Kan ik pdf's op de iPhone samenvoegen zonder app?",
          answer:
            "Ja. Selecteer in Bestanden de pdf's, tik op de knop ‘Meer’ en kies de optie die een pdf maakt. Op iOS 26 kun je in Voorvertoning ook ‘Voeg in uit bestand’ gebruiken.",
        },
        {
          question: "Hoe bepaal ik de volgorde van samengevoegde pdf's?",
          answer:
            "In Bestanden volgt de volgorde hoe de bestanden zijn gesorteerd, dus het helpt om ze met cijfers een andere naam te geven. In Pdfino sleep je de bestanden in de gewenste volgorde.",
        },
        {
          question: "Kan ik foto's en pdf's samen samenvoegen?",
          answer:
            "Bestanden kan van een mix van afbeeldingen en pdf's één pdf maken, en ‘Voeg in uit bestand’ van Voorvertoning accepteert ook afbeeldingen. Zet in Pdfino de foto's met Afbeeldingen naar PDF om in een pdf en voeg ze dan samen.",
        },
        {
          question: "Is er een limiet aan het aantal pdf's dat ik kan samenvoegen?",
          answer: "Er is geen vast aantal. Zeer grote bestanden duren langer en geven een grotere pdf, die je daarna kunt comprimeren.",
        },
      ],
      related: ["compress-pdf-iphone", "remove-pages-pdf-iphone", "photo-to-pdf-iphone"],
    },
    {
      id: "photo-to-pdf-iphone",
      slug: "foto-naar-pdf-iphone",
      name: "Een foto omzetten naar pdf",
      title: "Foto naar pdf op de iPhone: zo zet je hem om",
      description:
        "Foto naar pdf omzetten op de iPhone met de Bestanden-app of Druk af, stap voor stap. Plus een snellere manier om veel foto's op volgorde te zetten.",
      h1: "Foto naar pdf op de iPhone",
      summary: "Zet één afbeelding of een hele reeks foto's om in een pdf, in de volgorde die jij kiest.",
      intro: [
        "Veel formulieren en portalen accepteren alleen pdf's, terwijl het document dat je nodig hebt een foto in je bibliotheek is. Een afbeelding omzetten naar pdf op de iPhone kost een paar tikken.",
        "Hier zijn twee ingebouwde manieren, en daarna een snellere voor meerdere foto's tegelijk.",
      ],
      builtIn: {
        heading: "Omzetten met de Bestanden-app",
        intro: "Bestanden kan van afbeeldingen een pdf maken, maar de foto's moeten eerst in Bestanden staan.",
        steps: [
          "Selecteer in Foto's de afbeeldingen, tik op de deelknop en kies ‘Bewaar in Bestanden’. Kies een map.",
          "Open Bestanden en ga naar die map.",
          "Houd bij één afbeelding je vinger erop en kies in het menu de optie die er een pdf van maakt.",
          "Tik bij meerdere afbeeldingen op de knop ‘Meer’, tik op ‘Selecteer’, selecteer de afbeeldingen, tik onderaan op de knop ‘Meer’ en tik op de optie die een pdf maakt.",
          "De nieuwe pdf verschijnt in dezelfde map, klaar om een andere naam te krijgen en te delen.",
        ],
      },
      alternative: {
        heading: "Omzetten met Druk af",
        intro: "De afdrukvoorvertoning kun je zonder printer als pdf bewaren.",
        steps: [
          "Selecteer in Foto's de afbeeldingen en tik op de deelknop.",
          "Tik op ‘Druk af’.",
          "Beweeg in de afdrukvoorvertoning twee vingers uit elkaar op de eerste pagina om hem als pdf te openen.",
          "Tik op de deelknop en kies ‘Bewaar in Bestanden’ of verstuur hem.",
        ],
      },
      pdfino: {
        heading: "De snellere manier met Pdfino",
        intro: "Afbeeldingen naar PDF haalt afbeeldingen rechtstreeks uit je bibliotheek, dus je hoeft niet via Bestanden.",
        steps: [
          "Open Pdfino en ga naar Afbeeldingen naar PDF.",
          "Kies de afbeeldingen uit je bibliotheek.",
          "Sleep ze in de gewenste volgorde. Elke afbeelding wordt een pagina.",
          "Tik op PDF maken en bewaar of deel hem.",
        ],
        points: [
          "Foto's rechtstreeks uit je bibliotheek kiezen",
          "Pagina's op volgorde slepen",
          "Werkt met JPEG, PNG en HEIC",
          "PDF scannen importeert ook foto's, met filters",
        ],
      },
      tips: {
        heading: "Tips voor een goede foto-pdf",
        items: [
          "Is de foto van een papieren pagina, dan geeft scannen een vlakkere, schonere pagina dan een gewone foto.",
          "Snij tafel en achtergrond weg voordat je omzet.",
          "Veel foto's geven een grote pdf. Comprimeer hem voordat je hem uploadt.",
          "Zet de pagina's op volgorde vóór het omzetten. Dat is sneller dan achteraf herschikken.",
        ],
      },
      faqs: [
        {
          question: "Hoe bewaar ik een afbeelding als pdf op de iPhone?",
          answer:
            "Bewaar de afbeelding in Bestanden, houd je vinger erop en tik op de optie die een pdf maakt. Je kunt ook Druk af in het deelmenu gebruiken en je vingers uit elkaar bewegen op de voorvertoning om een pdf te krijgen.",
        },
        {
          question: "Kan ik meerdere foto's in één pdf zetten?",
          answer:
            "Ja. Selecteer ze samen in Bestanden en kies de optie die een pdf maakt, of kies ze allemaal in Afbeeldingen naar PDF van Pdfino en sleep ze op volgorde.",
        },
        {
          question: "Gaat de kwaliteit omlaag als ik een foto naar pdf omzet?",
          answer: "Nee, de afbeelding wordt ongewijzigd in de pdf geplaatst. Is het bestand daarna te groot, comprimeer dan de pdf.",
        },
        {
          question: "Kan ik een pdf weer omzetten naar afbeeldingen?",
          answer: "Ja. De tool PDF naar afbeeldingen van Pdfino exporteert de pagina's als PNG of JPEG.",
        },
      ],
      related: ["scan-document-iphone", "merge-pdf-iphone", "compress-pdf-iphone"],
    },
    {
      id: "fill-pdf-form-iphone",
      slug: "pdf-invullen-iphone",
      name: "Een pdf-formulier invullen",
      title: "Pdf invullen op de iPhone: formulieren zonder printer",
      description:
        "Pdf invullen op de iPhone met Voorvertoning en Vul automatisch in, stap voor stap, en wat je doet als je niet in een pdf-formulier kunt typen.",
      h1: "Pdf invullen op de iPhone",
      summary: "Typ in pdf-formulieren met Vul automatisch in en los de formulieren op waarin je niet kunt typen.",
      intro: [
        "Er komt een pdf-formulier binnen per e-mail en je moet het vandaag ingevuld terugsturen. Op de iPhone kun je erin typen, het ondertekenen en terugsturen zonder iets af te drukken.",
        "Er zijn twee soorten pdf-formulieren. Invulbare formulieren hebben echte velden waarop je kunt tikken. Platte formulieren zijn alleen een afbeelding van een formulier, dus je zet er tekstvakken op. Beide komen hieronder aan bod.",
      ],
      builtIn: {
        heading: "Een formulier invullen met Voorvertoning en Vul automatisch in",
        intro: "Op iOS 26 vult Voorvertoning formulieren in en kan het je gegevens voorstellen vanuit je contactkaart.",
        steps: [
          OPEN_IN_PREVIEW,
          "Tik op de formulierinvulknop.",
          "Tik op een veld en typ, of tik op een suggestie voor automatisch invullen boven het toetsenbord. Vul automatisch in gebruikt je ‘Mijn kaart’ in Contacten.",
          "Voor een veld dat geen tekst accepteert, tik je op de knop met het plusteken, kies je ‘Voeg tekstvormvak toe’ en sleep je het vak op zijn plek.",
          "Om te ondertekenen tik je op de knop met het plusteken en kies je ‘Voeg handtekening toe’.",
          "Tik op ‘Gereed’ en deel daarna de ingevulde pdf.",
        ],
        note: "Vul eerst je eigen ‘Mijn kaart’ in Contacten in. Vul automatisch in kan dan je naam, adres, telefoonnummer en e-mailadres in de juiste velden zetten.",
      },
      pdfino: {
        heading: "De snellere manier met Pdfino",
        intro:
          "Formulieren invullen in Pdfino vindt elk invulbaar veld in de pdf en houdt bij wat al klaar is, zodat je bij een lang formulier niets mist.",
        steps: [
          "Open Pdfino en ga naar Formulieren invullen.",
          "Kies het pdf-formulier. Pdfino laat zien hoeveel velden het heeft gevonden.",
          "Vul de velden in op de pagina zelf en zie hoe het aantal ingevulde velden oploopt.",
          "Bewaar het formulier en onderteken het dan met PDF digitaal ondertekenen of vergrendel het met PDF beveiligen.",
        ],
        points: [
          "Vindt elk invulbaar veld",
          "Laat zien hoeveel velden zijn ingevuld",
          "PDF afvlakken zet de antwoorden vast",
          "Ondertekenen en beveiligen in dezelfde app",
        ],
      },
      tips: {
        heading: "Als je een pdf-formulier op de iPhone niet kunt invullen",
        items: [
          "Het formulier is waarschijnlijk plat, zonder echte velden. Gebruik ‘Voeg tekstvormvak toe’ in Markeringen of Voorvertoning en zet je tekst op de regels. Pdfino meldt het als het geen formuliervelden vindt.",
          "Het formulier is vergrendeld. Vraagt de pdf om een wachtwoord of blokkeert hij bewerken, dan heb je het wachtwoord nodig van degene die hem stuurde. PDF ontgrendelen in Pdfino haalt de vergrendeling weg zodra je dat wachtwoord invoert.",
          "Het formulier is geopend in een viewer die het alleen toont, zoals een webvoorbeeld. Bewaar het eerst in Bestanden en open het dan in Voorvertoning.",
          "Getypte antwoorden verdwijnen in een andere app. Vlak de pdf af voordat je hem verstuurt, zodat elke lezer dezelfde antwoorden toont.",
        ],
      },
      faqs: [
        {
          question: "Waarom kan ik een pdf-formulier niet invullen op mijn iPhone?",
          answer:
            "Meestal heeft het formulier geen invulbare velden, dus er valt niets aan te tikken. Zet in plaats daarvan tekstvakken erbovenop met ‘Voeg tekstvormvak toe’. Is de pdf met een wachtwoord beveiligd, dan heb je eerst het wachtwoord nodig.",
        },
        {
          question: "Hoe weet ik of een pdf-formulier invulbaar is?",
          answer:
            "Tik op een leeg veld. Verschijnt er een cursor en opent het toetsenbord, dan is het invulbaar. Formulieren invullen van Pdfino laat ook zien hoeveel velden het heeft gevonden.",
        },
        {
          question: "Kan Vul automatisch in pdf-formulieren invullen op de iPhone?",
          answer: "Ja. Tik op de knop voor automatisch invullen of de formulierinvulknop, tik op een veld en kies een suggestie. Het gebruikt de gegevens op je ‘Mijn kaart’ in Contacten.",
        },
        {
          question: "Kan ik het formulier ondertekenen na het invullen?",
          answer: "Ja. Gebruik de knop met het plusteken en ‘Voeg handtekening toe’ in Voorvertoning of Markeringen, of PDF digitaal ondertekenen van Pdfino.",
        },
        {
          question: "Kan Pdfino de tekst wijzigen die al op een pdf staat?",
          answer:
            "Nee. Pdfino vult formuliervelden in, annoteert en voegt handtekeningen en watermerken toe, maar de bestaande tekst van een pdf bewerkt het niet.",
        },
      ],
      related: ["sign-pdf-iphone", "password-protect-pdf-iphone", "scan-document-iphone"],
    },
    {
      id: "password-protect-pdf-iphone",
      slug: "pdf-beveiligen-met-wachtwoord-iphone",
      name: "Een pdf met wachtwoord beveiligen",
      title: "Pdf beveiligen met wachtwoord op de iPhone",
      description:
        "Pdf beveiligen met een wachtwoord op de iPhone met Voorvertoning, stap voor stap. Plus een bekend wachtwoord verwijderen en instellen wat anderen mogen.",
      h1: "Pdf beveiligen met wachtwoord op de iPhone",
      summary: "Vergrendel een pdf met een wachtwoord voordat je hem deelt, en ontgrendel er een als je het wachtwoord kent.",
      intro: [
        "Bankafschriften, contracten en scans van een identiteitsbewijs horen niet als open bestanden rond te gaan. Met een wachtwoord op de pdf kunnen alleen mensen die je het wachtwoord geeft hem openen.",
        "Op iOS 26 kan Voorvertoning een pdf vergrendelen. Hieronder staan die stappen, plus hoe je een wachtwoord verwijdert dat je kent.",
      ],
      builtIn: {
        heading: "Een pdf vergrendelen met Voorvertoning",
        intro: "Voorvertoning op iOS 26 heeft een optie ‘Vergrendel’ voor pdf's.",
        steps: [
          OPEN_IN_PREVIEW,
          "Wil je ook een open kopie houden, tik dan eerst op de taakmenuknop en tik op ‘Dupliceer’.",
          "Tik op de taakmenuknop naast de bestandsnaam en tik op ‘Vergrendel’.",
          "Schakel ‘Vraag om wachtwoord’ in en typ hetzelfde wachtwoord in de velden ‘Wachtwoord’ en ‘Verifieer’.",
          "Tik op ‘Gereed’. De pdf vraagt nu elke keer om het wachtwoord als je hem opent.",
        ],
        note: "Stuur het wachtwoord via een ander kanaal dan het bestand, bijvoorbeeld de pdf per e-mail en het wachtwoord per sms.",
      },
      pdfino: {
        heading: "De snellere manier met Pdfino",
        intro: "PDF beveiligen zet het wachtwoord op één scherm, en PDF ontgrendelen haalt het er weer af als je het kent.",
        steps: [
          "Open Pdfino en ga naar PDF beveiligen.",
          "Kies de pdf.",
          "Typ een wachtwoord. De sterktemeter laat weten of het zwak is.",
          "Bewaar de beveiligde pdf en deel hem.",
        ],
        points: [
          "Meter voor wachtwoordsterkte",
          "PDF ontgrendelen verwijdert een wachtwoord dat je kent",
          "Rechten instellen beperkt afdrukken en kopiëren",
          "Metadata verwijderen voordat je deelt",
        ],
      },
      tips: {
        heading: "Tips voor een veilig pdf-wachtwoord",
        items: [
          "Gebruik een lang wachtwoord, zoals drie of vier willekeurige woorden.",
          "Bewaar het wachtwoord in je wachtwoordbeheerder. Een vergeten pdf-wachtwoord kan niet worden hersteld.",
          "Zet het wachtwoord nooit in dezelfde e-mail als het bestand.",
          "Om een wachtwoord te verwijderen, open je de pdf met dat wachtwoord en gebruik je PDF ontgrendelen in Pdfino. Geen enkele tool hoort te beweren dat hij een wachtwoord kraakt dat je niet kent.",
        ],
      },
      faqs: [
        {
          question: "Kan ik gratis een pdf met een wachtwoord beveiligen op de iPhone?",
          answer: "Ja, op iOS 26. Open de pdf in Voorvertoning, tik op het taakmenu, tik op ‘Vergrendel’, schakel ‘Vraag om wachtwoord’ in en voer het wachtwoord in.",
        },
        {
          question: "Hoe verwijder ik een wachtwoord van een pdf op de iPhone?",
          answer:
            "Je hebt het huidige wachtwoord nodig. Open in Pdfino PDF ontgrendelen, kies het bestand en voer het wachtwoord in om een ontgrendelde kopie te bewaren. Pdfino kan geen pdf openen waarvan je het wachtwoord niet kent.",
        },
        {
          question: "Werkt het wachtwoord ook op een computer?",
          answer: "Ja. Het wachtwoord zit in de pdf zelf, dus elk pdf-programma vraagt ernaar.",
        },
        {
          question: "Kan ik voorkomen dat mensen mijn pdf afdrukken of kopiëren?",
          answer: "De tool Rechten instellen van Pdfino stelt die beperkingen in. Houd er rekening mee dat sommige programma's ze negeren.",
        },
      ],
      related: ["sign-pdf-iphone", "fill-pdf-form-iphone", "compress-pdf-iphone"],
    },
    {
      id: "remove-pages-pdf-iphone",
      slug: "pdf-pagina-verwijderen-iphone",
      name: "Pagina's uit een pdf verwijderen",
      title: "Pdf pagina verwijderen op de iPhone: zo doe je dat",
      description:
        "Pdf pagina verwijderen en herschikken op de iPhone met Voorvertoning, stap voor stap. Plus een snellere manier om veel pagina's tegelijk te verwijderen.",
      h1: "Pdf pagina verwijderen op de iPhone",
      summary: "Verwijder, herschik of bewaar alleen de pagina's die je nodig hebt, met Voorvertoning of Pdfino.",
      intro: [
        "Een lege pagina van de scanner, een voorblad dat niemand nodig heeft, een pagina op de verkeerde plek. Dat los je allemaal op je iPhone op zonder de rest van het document aan te raken.",
        "Hier is de ingebouwde manier in Voorvertoning, en daarna een snellere als er veel pagina's weg moeten.",
      ],
      builtIn: {
        heading: "Pagina's verwijderen met Voorvertoning",
        intro: "Met Voorvertoning op iOS 26 verwijder, verplaats en draai je pagina's via de miniaturen.",
        steps: [
          OPEN_IN_PREVIEW,
          "Zie je geen paginaminiaturen, tik dan op het aantal pagina's.",
          "Houd je vinger op de miniatuur van de pagina die je wilt verwijderen.",
          "Tik op ‘Verwijder pagina’.",
          "Om een pagina juist te verplaatsen, houd je je vinger op de miniatuur totdat het menu verschijnt en sleep je hem boven of onder een andere pagina.",
        ],
      },
      pdfino: {
        heading: "De snellere manier met Pdfino",
        intro:
          "Pagina's verwijderen toont elke pagina in een raster. Tik alle pagina's aan die weg moeten en Pdfino laat zien hoeveel er worden verwijderd en hoeveel er overblijven.",
        steps: [
          "Open Pdfino en ga naar Pagina's verwijderen.",
          "Kies de pdf.",
          "Tik elke pagina aan die je wilt verwijderen.",
          "Controleer het aantal resterende pagina's en bewaar dan de nieuwe pdf.",
        ],
        points: [
          "Veel pagina's in één keer verwijderen",
          "Pagina's extraheren bewaart alleen de pagina's die je kiest",
          "Pagina's herschikken door te slepen",
          "Ook pagina's draaien, bijsnijden en vervangen",
        ],
      },
      tips: {
        heading: "Tips voor het bewerken van pagina's",
        items: [
          "Dupliceer de pdf eerst als je de verwijderde pagina's later misschien nog nodig hebt.",
          "Heb je maar twee pagina's van de vijftig nodig, extraheer ze dan in plaats van de andere 48 te verwijderen.",
          "Na het verwijderen van pagina's is het bestand vaak kleiner. Comprimeer het als het nog te groot is.",
          "Pdfino bewerkt pagina's, niet de woorden erop. Bestaande tekst in een pdf kan het niet wijzigen.",
        ],
      },
      faqs: [
        {
          question: "Hoe verwijder ik een pagina uit een pdf op de iPhone?",
          answer:
            "Open de pdf in Voorvertoning, toon de miniaturen door op het aantal pagina's te tikken, houd je vinger op de pagina en tik op ‘Verwijder pagina’.",
        },
        {
          question: "Kan ik meerdere pagina's tegelijk verwijderen?",
          answer: "In Voorvertoning verwijder je pagina's één voor één. In Pagina's verwijderen van Pdfino selecteer je ze allemaal en verwijder je ze samen.",
        },
        {
          question: "Hoe herschik ik pdf-pagina's op de iPhone?",
          answer:
            "Houd in Voorvertoning je vinger op een miniatuur en sleep hem naar zijn nieuwe plek. Pagina's herschikken in Pdfino werkt hetzelfde en laat zien waar elke pagina vandaan kwam.",
        },
        {
          question: "Kan ik een verwijderde pagina ongedaan maken?",
          answer: "Pdfino bewaart het resultaat als een nieuwe pdf, dus je originele bestand houdt elke pagina.",
        },
      ],
      related: ["merge-pdf-iphone", "compress-pdf-iphone", "scan-document-iphone"],
    },
  ],
};
