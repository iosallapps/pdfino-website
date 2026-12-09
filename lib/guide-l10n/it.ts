import type { GuideLocaleContent } from "@/lib/guideLocales";

// Italian guides. Same facts and structure as lib/guides.ts (English), written for Italian
// searches measured with Google Suggest on 2026-12-09 ("scansionare documenti iphone",
// "firmare pdf iphone", "comprimere pdf iphone", "unire pdf iphone",
// "trasformare foto in pdf iphone", "compilare pdf iphone", "proteggere pdf con password",
// "eliminare pagine pdf iphone").
// Apple's labels are quoted as Apple writes them in the Italian iPhone User Guide for iOS 26
// (Anteprima, File, Note, Menu Azioni, Inserimento automatico). Pdfino's tool names come from
// the app's Localizable.xcstrings. The Files action that creates a PDF is not named in
// Apple's guide, so the steps describe it instead of quoting it.

const OPEN_IN_PREVIEW = "Apri l’app Anteprima e apri il tuo PDF. Se è in File, cercalo prima lì.";

export const it: GuideLocaleContent = {
  ui: {
    guides: "Guide",
    eyebrow: "Guida per iPhone",
    updated: "Aggiornato il {date}, per iOS 26 e versioni successive",
    questions: "Domande",
    moreGuides: "Altre guide PDF per iPhone",
    allGuides: "Tutte le guide",
    readGuide: "Leggi la guida",
    language: "Lingua",
    skip: "Vai al contenuto principale",
    menu: "Apri il menu",
    getApp: "Scarica l’app",
    badgeAlt: "Scarica dall’App Store",
    homeLabel: "Pdfino, home",
    ctaTitle: "39 strumenti PDF **nella tua tasca.**",
    ctaLead: "Download gratuito. Nessun account da creare.",
    footerBlurb: "Strumenti PDF per iPhone e iPad. I tuoi documenti restano sul tuo dispositivo.",
    legal: "Note legali",
    support: "Supporto",
    privacy: "Informativa sulla privacy",
    terms: "Condizioni d’uso",
  },
  index: {
    title: "Guide PDF per iPhone: scansionare, firmare, comprimere",
    description:
      "Guide passo passo per i PDF su iPhone: scansionare, firmare, comprimere, unire, compilare moduli, foto in PDF, password ed eliminare pagine.",
    h1: "Guide PDF per **iPhone.**",
    lead: "Passaggi chiari per le operazioni PDF più cercate. Ogni guida mostra prima il metodo gratuito integrato in iOS, poi quello più veloce con Pdfino.",
  },
  guides: [
    {
      id: "scan-document-iphone",
      slug: "scansionare-documenti-iphone",
      name: "Scansionare un documento in PDF",
      title: "Scansionare documenti su iPhone in PDF, passo passo",
      description:
        "Scansionare documenti su iPhone in PDF con le app Note e Anteprima, passo passo. Più un metodo più veloce con filtri, pulizia delle pagine e OCR.",
      h1: "Come scansionare documenti su iPhone in PDF",
      summary: "Trasforma la carta in un PDF pulito di più pagine usando la fotocamera, con Note, Anteprima o Pdfino.",
      intro: [
        "Non serve uno scanner per trasformare una lettera, uno scontrino o un contratto firmato in PDF. La fotocamera di iPhone trova i bordi della pagina, la raddrizza e salva il risultato come PDF, che puoi inviare via email o caricare.",
        "Qui sotto trovi i due metodi integrati in iOS 26, poi un modo più veloce se scansioni spesso e vuoi pulire, firmare o comprimere il file subito dopo.",
      ],
      builtIn: {
        heading: "Scansionare con l’app Note",
        intro: "Note è presente su ogni iPhone e il suo scanner salva ogni scansione come PDF dentro una nota.",
        steps: [
          "Apri Note e crea una nuova nota, oppure apri la nota in cui deve finire la scansione.",
          "Tocca il pulsante Allegati (la graffetta), poi tocca “Scansiona documenti”.",
          "Tieni iPhone sopra la pagina. La acquisisce da solo quando trova i bordi. Per scattare tu, disattiva l’acquisizione automatica e tocca il pulsante di scatto, poi trascina gli angoli e tocca Salva.",
          "Scansiona le pagine successive allo stesso modo. Usa le opzioni Flash e Filtri se la luce è scarsa.",
          "Tocca Fine. La scansione viene salvata nella nota come PDF.",
          "Per portare il PDF fuori da Note, apri la scansione, tocca il pulsante Condividi e scegli “Salva su File”, Mail o Messaggi.",
        ],
      },
      alternative: {
        heading: "Scansionare con l’app Anteprima",
        intro:
          "Da iOS 26, iPhone ha un’app Anteprima per i PDF, che scansiona direttamente in un file PDF invece che in una nota. È comodo quando la scansione deve finire in File.",
        steps: [
          "Apri l’app Anteprima.",
          "Tocca “Scansiona documenti”.",
          "Inquadra la pagina sullo schermo. Viene acquisita in automatico, oppure tocca Automatico per passare a Manuale e usa il pulsante di scatto.",
          "Scansiona altre pagine se serve, poi tocca una miniatura per ritagliare, ruotare o regolare i colori.",
          "Tocca Fine. Anteprima crea il PDF, che puoi rinominare, spostare o condividere.",
        ],
      },
      pdfino: {
        heading: "Il modo più veloce con Pdfino",
        intro:
          "Pdfino usa lo stesso scanner della fotocamera di iPhone, poi tiene tutto il lavoro in un unico posto: controlli le pagine, scegli un aspetto e concludi il documento senza saltare da un’app all’altra.",
        steps: [
          "Apri Pdfino e vai su Scansiona PDF.",
          "Tocca Scansiona documento, oppure importa da Foto le immagini che hai già scattato.",
          "Controlla le pagine: ruota o elimina quelle che vuoi, aggiungine altre e applica uno dei quattro filtri (Originale, B&N, Migliora o Alto contrasto) a tutte le pagine insieme.",
          "Crea il PDF, poi usa le azioni rapide qui sotto per comprimerlo, ritagliarlo, firmarlo, aggiungere una filigrana, proteggerlo, unirlo ad altri o estrarne il testo.",
        ],
        points: [
          "Quattro filtri per la carta sbiadita o con ombre",
          "Dalla scansione direttamente a comprimere, firmare o proteggere",
          "OCR PDF rende ricercabile il testo scansionato",
          "Elaborato su iPhone, niente viene caricato",
        ],
      },
      tips: {
        heading: "Consigli per una scansione più nitida",
        items: [
          "Appoggia la pagina su una superficie scura e piana, così i bordi risaltano.",
          "Scansiona con luce naturale uniforme ed evita la tua ombra sulla carta.",
          "Tieni il telefono dritto sopra la pagina, non inclinato.",
          "Per il testo che vuoi cercare o copiare più tardi, esegui l’OCR sul PDF finito.",
          "Una scansione di molte pagine può diventare pesante. Comprimila prima di inviarla via email.",
        ],
      },
      faqs: [
        {
          question: "iPhone ha uno scanner di documenti integrato?",
          answer:
            "Sì. L’app Note ne ha uno sotto Allegati, poi “Scansiona documenti”. Su iOS 26 anche l’app Anteprima ha un pulsante “Scansiona documenti” che salva la scansione come file PDF.",
        },
        {
          question: "Come scansiono gratis un documento in PDF su iPhone?",
          answer:
            "Usa Note o Anteprima. Entrambe salvano le scansioni come PDF e sono incluse in iOS. Anche Pdfino si scarica gratis, se vuoi filtri e strumenti per i passaggi successivi, come comprimere e firmare, nello stesso posto.",
        },
        {
          question: "Dove finiscono le scansioni di Note?",
          answer:
            "Restano dentro la nota, come PDF. Apri la scansione e usa il pulsante Condividi per salvarla in File o inviarla.",
        },
        {
          question: "Posso rendere ricercabile un PDF scansionato?",
          answer:
            "Una scansione con la fotocamera è un’immagine della pagina. Per cercarne o copiarne il testo devi eseguire il riconoscimento del testo. In Pdfino lo strumento OCR PDF aggiunge un livello di testo ricercabile ed Estrai testo ti dà il testo vero e proprio.",
        },
        {
          question: "Posso scansionare più pagine in un unico PDF?",
          answer:
            "Sì. In Note, Anteprima e Pdfino continui a scansionare una pagina dopo l’altra prima di toccare Fine, e finiscono tutte in un unico PDF.",
        },
      ],
      related: ["photo-to-pdf-iphone", "compress-pdf-iphone", "sign-pdf-iphone"],
    },
    {
      id: "sign-pdf-iphone",
      slug: "firmare-pdf-iphone",
      name: "Firmare un PDF",
      title: "Come firmare un PDF su iPhone (gratis, metodo integrato)",
      description:
        "Firma un PDF su iPhone gratis con Annota in Anteprima o File, passo passo. Più un modo più veloce per mettere le firme salvate su qualsiasi pagina.",
      h1: "Come firmare un PDF su iPhone",
      summary: "Aggiungi la tua firma scritta a mano a qualsiasi PDF con Annota, oppure tieni pronte le firme salvate in Pdfino.",
      intro: [
        "Qualcuno ti ha mandato un PDF da firmare e di stampanti nemmeno l’ombra. Buone notizie: iPhone può mettere la tua firma scritta a mano sul documento in meno di un minuto, e puoi rimandarlo subito indietro.",
        "Ecco il metodo gratuito integrato in iOS, seguito da una routine più rapida se firmi spesso dei documenti.",
      ],
      builtIn: {
        heading: "Firmare con Annota (integrato in iOS)",
        intro:
          "Annota è disponibile ovunque iOS apra un PDF, inclusi Anteprima, File e gli allegati di Mail. Questi passaggi usano Anteprima su iOS 26.",
        steps: [
          OPEN_IN_PREVIEW,
          "Tocca il pulsante Annota per mostrare la barra degli strumenti di modifica.",
          "Tocca il pulsante Aggiungi (il segno più), poi tocca “Aggiungi firma”.",
          "Firma con il dito. Tocca Cancella per riprovare, poi tocca Fine.",
          "Trascina la firma sulla riga della firma e pizzica o trascina i suoi angoli per ridimensionarla.",
          "Tocca Fine, poi usa il pulsante Condividi per inviare il PDF firmato tramite Mail, Messaggi o AirDrop.",
        ],
        note:
          "iOS ricorda le firme che crei. La volta dopo, “Aggiungi firma” ti lascia sceglierne una, e “Aggiungi o rimuovi firma” serve a gestire l’elenco.",
      },
      pdfino: {
        heading: "Il modo più veloce con Pdfino",
        intro:
          "Firma PDF in Pdfino è pensato per i documenti con più pagine da firmare, come i contratti con le sigle su ogni pagina.",
        steps: [
          "Apri Pdfino e vai su Firma PDF.",
          "Disegna la tua firma, oppure scegline una tra le firme salvate (fino a cinque).",
          "Scegli il PDF da firmare.",
          "Trascina la firma al suo posto su un’anteprima in tempo reale della pagina e scegli quali pagine la ricevono.",
          "Salva il PDF firmato e condividilo.",
        ],
        points: [
          "Fino a cinque firme salvate",
          "Firma più pagine in un colpo solo",
          "Firma subito dopo aver scansionato un documento cartaceo",
          "Niente viene caricato, nessun account da creare",
        ],
      },
      tips: {
        heading: "Consigli per una firma pulita",
        items: [
          "Gira iPhone in orizzontale prima di firmare per avere uno spazio più ampio.",
          "Firma lentamente. Un tratto regolare somiglia di più alla tua firma a penna.",
          "Ingrandisci la pagina prima di mettere la firma, così cade proprio sulla riga.",
          "Se il modulo chiede anche nome e data, compilali prima e firma per ultimo.",
          "Conserva il file originale non firmato duplicandolo prima di firmare.",
        ],
      },
      faqs: [
        {
          question: "Posso firmare un PDF su iPhone gratis?",
          answer:
            "Sì. Annota fa parte di iOS. Apri il PDF in Anteprima o File, tocca Annota, poi il pulsante Aggiungi e “Aggiungi firma”.",
        },
        {
          question: "Come firmo un PDF ricevuto come allegato di un’email?",
          answer:
            "Apri l’allegato in Mail e tocca il pulsante Annota, oppure salvalo prima in File. Poi aggiungi la tua firma e rispondi con la copia firmata.",
        },
        {
          question: "Una firma disegnata su iPhone ha valore legale?",
          answer:
            "In molti paesi una firma disegnata è accettata per gli accordi di tutti i giorni, ma le regole dipendono dal paese e dal documento. In caso di dubbio, chiedi a chi ti ha mandato il PDF che cosa accetta. Alcuni moduli ufficiali vanno stampati e firmati a mano.",
        },
        {
          question: "Posso salvare la mia firma per la volta successiva?",
          answer:
            "Sì. iOS conserva le firme che crei in Annota. Pdfino ne conserva fino a cinque tutte sue, pronte da posizionare.",
        },
        {
          question: "Posso firmare più di una pagina alla volta?",
          answer:
            "Con Annota metti la firma pagina per pagina. In Firma PDF di Pdfino scegli le pagine da firmare e la firma viene inserita su ciascuna.",
        },
      ],
      related: ["fill-pdf-form-iphone", "scan-document-iphone", "password-protect-pdf-iphone"],
    },
    {
      id: "compress-pdf-iphone",
      slug: "comprimere-pdf-iphone",
      name: "Comprimere un PDF",
      title: "Come comprimere un PDF su iPhone (ridurne le dimensioni)",
      description:
        "PDF troppo grande per l’email? Comprimere un PDF su iPhone con il cursore di esportazione di Anteprima, o più file insieme vedendo prima e dopo.",
      h1: "Come comprimere un PDF su iPhone",
      summary: "Riduci un PDF troppo grande da inviare o caricare, con Anteprima o con cinque livelli di qualità in Pdfino.",
      intro: [
        "I limiti delle email, i moduli di caricamento e le app di messaggistica rifiutano i file oltre una certa dimensione, e i PDF scansionati sono spesso i peggiori. Comprimere il PDF alleggerisce le immagini al suo interno, così il file diventa molto più piccolo restando leggibile.",
        "iOS 26 ora ne sa fare una versione base in Anteprima. Se comprimi PDF di frequente, o devi conoscere la dimensione finale prima di inviare, più sotto c’è un modo più veloce.",
      ],
      builtIn: {
        heading: "Ridurre le dimensioni con Anteprima",
        intro: "L’app Anteprima su iOS 26 ha un cursore delle dimensioni nelle opzioni di esportazione.",
        steps: [
          OPEN_IN_PREVIEW,
          "Tocca il pulsante Menu Azioni accanto al nome del file, poi tocca Esporta.",
          "Scegli PDF come formato.",
          "Sposta il cursore verso dimensioni del file più piccole.",
          "Salva la copia esportata, poi controlla le sue dimensioni in File prima di inviarla.",
        ],
        note:
          "Sulle versioni di iOS precedenti non c’è un’opzione integrata per comprimere i PDF. Aggiornare a iOS 26 o usare un’app è la strada giusta.",
      },
      pdfino: {
        heading: "Il modo più veloce con Pdfino",
        intro:
          "Comprimi PDF è ciò per cui Pdfino è nato. Ti mostra la dimensione reale prima e dopo, così sai che il file passerà prima di premere Invia.",
        steps: [
          "Apri Pdfino e vai su Comprimi PDF.",
          "Scegli un PDF oppure un intero gruppo.",
          "Scegli un livello di qualità, da Qualità massima a Compressione estrema.",
          "Comprimi, controlla le dimensioni prima e dopo, poi condividi o salva i file più piccoli.",
        ],
        points: [
          "Cinque livelli di qualità",
          "Compressione di più PDF insieme",
          "Dimensioni reali prima e dopo",
          "Chiedi a Siri di comprimere un PDF",
        ],
      },
      tips: {
        heading: "Consigli per un PDF più piccolo",
        items: [
          "Parti da un’impostazione intermedia. Passa a una più forte solo se il file è ancora troppo grande.",
          "Le scansioni e i PDF pieni di foto si riducono di più. I PDF di solo testo sono già piccoli.",
          "Ingrandisci i caratteri piccoli dopo la compressione per verificare che siano ancora nitidi.",
          "Elimina prima le pagine che non ti servono. Meno pagine significano un file più piccolo.",
          "Tieni l’originale finché la copia più piccola non è arrivata dove deve andare.",
        ],
      },
      faqs: [
        {
          question: "Posso comprimere un PDF su iPhone senza un’app?",
          answer:
            "Su iOS 26, sì. Apri il PDF in Anteprima, tocca il Menu Azioni, tocca Esporta, scegli PDF e usa il cursore per ridurre le dimensioni del file.",
        },
        {
          question: "Perché il mio PDF è così grande?",
          answer:
            "Di solito per colpa delle immagini. Una pagina scansionata è una foto intera della carta, quindi una scansione di dieci pagine contiene dieci foto. La compressione rende leggere quelle immagini.",
        },
        {
          question: "Comprimere un PDF abbassa la qualità?",
          answer:
            "Una compressione più forte rende le immagini più sfocate. Un’impostazione equilibrata di solito mantiene il testo facile da leggere e riduce molto le dimensioni. Controlla il risultato prima di inviarlo.",
        },
        {
          question: "Posso comprimere più PDF alla volta?",
          answer:
            "Sì, in Pdfino. Scegli un gruppo di PDF e vengono tutti compressi con il livello di qualità che selezioni.",
        },
        {
          question: "I miei file vengono caricati online per comprimerli?",
          answer: "Non con Anteprima e non con Pdfino. Entrambi comprimono il PDF sul tuo iPhone.",
        },
      ],
      related: ["merge-pdf-iphone", "remove-pages-pdf-iphone", "scan-document-iphone"],
    },
    {
      id: "merge-pdf-iphone",
      slug: "unire-pdf-iphone",
      name: "Unire PDF",
      title: "Come unire PDF su iPhone",
      description:
        "Unire più PDF in uno solo su iPhone con l’app File o Anteprima, passo passo. Più un modo più veloce per unirli nell’ordine esatto che vuoi.",
      h1: "Come unire file PDF su iPhone",
      summary: "Combina più PDF in un unico file con File o Anteprima, oppure trascinali in ordine in Pdfino.",
      intro: [
        "Candidature, note spese e moduli scolastici chiedono spesso un solo PDF, mentre tu ne hai tre o quattro. Puoi unirli sul tuo iPhone, senza computer.",
        "Ecco i due metodi integrati, poi uno più veloce che ti lascia scegliere l’ordine prima di unire.",
      ],
      builtIn: {
        heading: "Unire con l’app File",
        intro: "File può trasformare più file selezionati in un nuovo PDF.",
        steps: [
          "Apri File e vai nella cartella con i tuoi PDF. Se sono sparsi, spostali prima in un’unica cartella.",
          "Tocca il pulsante Altro (i tre puntini), poi tocca Seleziona.",
          "Seleziona i PDF nell’ordine in cui vuoi unirli.",
          "Tocca il pulsante Altro in basso a destra, poi l’opzione che crea un PDF.",
          "Un nuovo PDF compare nella stessa cartella. Per rinominarlo, tienilo premuto e tocca Rinomina.",
        ],
        note:
          "File unisce i file selezionati secondo il proprio ordine, quindi se l’ordine conta chiamali prima 1, 2, 3.",
      },
      alternative: {
        heading: "Aggiungere pagine da un altro PDF in Anteprima",
        intro: "Su iOS 26 puoi anche inserire un secondo file in un PDF aperto in Anteprima.",
        steps: [
          OPEN_IN_PREVIEW,
          "Se non vedi le miniature delle pagine, tocca il numero di pagine.",
          "Tieni premuta la miniatura della pagina dopo la quale devono andare le nuove pagine.",
          "Tocca “Inserisci da file”, poi scegli il PDF o l’immagine da aggiungere.",
        ],
      },
      pdfino: {
        heading: "Il modo più veloce con Pdfino",
        intro:
          "Unisci PDF mostra ogni file con il suo numero di pagine e ti lascia trascinarli nell’ordine che vuoi prima di unire qualsiasi cosa.",
        steps: [
          "Apri Pdfino e vai su Unisci PDF.",
          "Aggiungi due o più PDF.",
          "Trascina i file nell’ordine giusto. Ognuno mostra quante pagine porta.",
          "Tocca Unisci, poi salva o condividi il PDF risultante.",
        ],
        points: [
          "Trascina per decidere l’ordine",
          "Numero di pagine mostrato per ogni file",
          "Comprimi il PDF unito subito dopo",
          "Elaborato su iPhone",
        ],
      },
      tips: {
        heading: "Consigli per unire i PDF",
        items: [
          "Controlla l’ordine delle pagine nel file finito prima di inviarlo.",
          "Un PDF unito può diventare grande. Comprimilo se un’email o un caricamento lo rifiuta.",
          "Elimina le pagine vuote o doppie prima di unire, così non te le porti dietro.",
          "Dai al file unito un nome chiaro, come il nome del modulo e il tuo cognome.",
        ],
      },
      faqs: [
        {
          question: "Posso unire PDF su iPhone senza un’app?",
          answer:
            "Sì. In File seleziona i PDF, tocca il pulsante Altro e scegli l’opzione che crea un PDF. Su iOS 26 puoi anche usare “Inserisci da file” in Anteprima.",
        },
        {
          question: "Come controllo l’ordine dei PDF uniti?",
          answer:
            "In File l’ordine segue il modo in cui i file sono ordinati, quindi rinominarli con dei numeri aiuta. In Pdfino trascini i file nell’ordine che vuoi.",
        },
        {
          question: "Posso unire foto e PDF insieme?",
          answer:
            "File può creare un unico PDF da un insieme di immagini e PDF, e “Inserisci da file” di Anteprima accetta anche le immagini. In Pdfino trasforma le foto in PDF con Immagini in PDF, poi unisci.",
        },
        {
          question: "C’è un limite al numero di PDF che posso unire?",
          answer: "Non c’è un numero fisso. I file molto grandi richiedono più tempo e producono un PDF più pesante, che puoi comprimere dopo.",
        },
      ],
      related: ["compress-pdf-iphone", "remove-pages-pdf-iphone", "photo-to-pdf-iphone"],
    },
    {
      id: "photo-to-pdf-iphone",
      slug: "trasformare-foto-in-pdf-iphone",
      name: "Convertire una foto in PDF",
      title: "Come trasformare una foto in PDF su iPhone",
      description:
        "Trasforma foto e immagini in PDF su iPhone con l’app File o Stampa, passo passo. Più un modo più veloce per mettere in ordine tante foto.",
      h1: "Come trasformare una foto in PDF su iPhone",
      summary: "Trasforma una singola immagine o un intero gruppo di foto in un PDF, nell’ordine che scegli.",
      intro: [
        "Molti moduli e portali accettano solo PDF, mentre il documento che ti serve è una foto nella tua libreria. Trasformare un’immagine in PDF su iPhone richiede pochi tocchi.",
        "Ecco due metodi integrati, poi uno più veloce per più foto insieme.",
      ],
      builtIn: {
        heading: "Convertire con l’app File",
        intro: "File può creare un PDF da immagini, ma le foto devono prima essere in File.",
        steps: [
          "In Foto, seleziona le immagini, tocca il pulsante Condividi e scegli “Salva su File”. Scegli una cartella.",
          "Apri File e vai in quella cartella.",
          "Per una sola immagine, tienila premuta e scegli dal menu l’opzione che crea un PDF.",
          "Per più immagini, tocca il pulsante Altro, tocca Seleziona, seleziona le immagini, poi tocca il pulsante Altro in basso e scegli l’opzione che crea un PDF.",
          "Il nuovo PDF compare nella stessa cartella, pronto da rinominare e condividere.",
        ],
      },
      alternative: {
        heading: "Convertire con Stampa",
        intro: "L’anteprima di stampa può essere salvata come PDF senza una stampante.",
        steps: [
          "In Foto, seleziona le immagini e tocca il pulsante Condividi.",
          "Tocca Stampa.",
          "Nell’anteprima di stampa, allarga due dita sulla prima pagina per aprirla come PDF.",
          "Tocca il pulsante Condividi e scegli “Salva su File” oppure invialo.",
        ],
      },
      pdfino: {
        heading: "Il modo più veloce con Pdfino",
        intro: "Immagini in PDF prende le immagini direttamente dalla tua libreria, senza passare da File.",
        steps: [
          "Apri Pdfino e vai su Immagini in PDF.",
          "Scegli le immagini dalla tua libreria.",
          "Trascinale nell’ordine che vuoi. Ognuna diventa una pagina.",
          "Tocca Crea PDF, poi salvalo o condividilo.",
        ],
        points: [
          "Scegli le foto direttamente dalla libreria",
          "Trascina le pagine in ordine",
          "Funziona con JPEG, PNG e HEIC",
          "Anche Scansiona PDF importa foto, con i filtri",
        ],
      },
      tips: {
        heading: "Consigli per un buon PDF di foto",
        items: [
          "Se la foto è di una pagina di carta, scansionarla dà una pagina più piatta e pulita di una foto normale.",
          "Ritaglia via il tavolo e lo sfondo prima di convertire.",
          "Molte foto fanno un PDF pesante. Comprimilo prima di caricarlo.",
          "Metti le pagine in ordine prima di convertire. È più veloce che riordinarle dopo.",
        ],
      },
      faqs: [
        {
          question: "Come salvo un’immagine come PDF su iPhone?",
          answer:
            "Salva l’immagine in File, poi tienila premuta e scegli l’opzione che crea un PDF. Puoi anche usare Stampa dal menu Condividi e allargare le dita sull’anteprima per ottenere un PDF.",
        },
        {
          question: "Posso mettere più foto in un unico PDF?",
          answer:
            "Sì. Selezionale insieme in File e scegli l’opzione che crea un PDF, oppure sceglile tutte in Immagini in PDF di Pdfino e trascinale in ordine.",
        },
        {
          question: "Trasformare una foto in PDF riduce la qualità?",
          answer:
            "No, l’immagine viene inserita nel PDF così com’è. Se dopo il file è troppo grande, comprimi il PDF.",
        },
        {
          question: "Posso trasformare di nuovo un PDF in immagini?",
          answer: "Sì. Lo strumento PDF in immagini di Pdfino esporta le pagine come PNG o JPEG.",
        },
      ],
      related: ["scan-document-iphone", "merge-pdf-iphone", "compress-pdf-iphone"],
    },
    {
      id: "fill-pdf-form-iphone",
      slug: "compilare-pdf-iphone",
      name: "Compilare un modulo PDF",
      title: "Come compilare un PDF su iPhone (moduli)",
      description:
        "Compilare un PDF su iPhone con Anteprima e l’inserimento automatico, passo passo, e che cosa fare quando un modulo PDF non ti lascia scrivere.",
      h1: "Come compilare un PDF su iPhone",
      summary: "Scrivi nei moduli PDF con l’inserimento automatico e risolvi i moduli che non ti lasciano scrivere.",
      intro: [
        "Ti arriva un modulo PDF via email e devi rimandarlo compilato oggi stesso. Su iPhone puoi scriverci dentro, firmarlo e restituirlo senza stampare nulla.",
        "Ci sono due tipi di moduli PDF. I moduli compilabili hanno veri campi che puoi toccare. I moduli piatti sono solo l’immagine di un modulo, quindi ci metti sopra delle caselle di testo. Qui sotto trovi entrambi i casi.",
      ],
      builtIn: {
        heading: "Compilare un modulo con Anteprima e l’inserimento automatico",
        intro: "Su iOS 26 Anteprima compila i moduli e può suggerire i tuoi dati dalla tua scheda contatto.",
        steps: [
          OPEN_IN_PREVIEW,
          "Tocca il pulsante “Compilazione modulo”.",
          "Tocca un campo e scrivi, oppure tocca un suggerimento di “Inserimento automatico” sopra la tastiera. L’inserimento automatico usa “La mia scheda” in Contatti.",
          "Per un campo che non accetta testo, tocca il pulsante Aggiungi, scegli “Aggiungi casella per modulo testo” e trascina la casella al suo posto.",
          "Per firmare, tocca il pulsante Aggiungi e scegli “Aggiungi firma”.",
          "Tocca Fine, poi condividi il PDF compilato.",
        ],
        note:
          "Completa prima la tua “La mia scheda” in Contatti. L’inserimento automatico potrà poi mettere nome, indirizzo, telefono ed email nei campi giusti.",
      },
      pdfino: {
        heading: "Il modo più veloce con Pdfino",
        intro:
          "Compila moduli in Pdfino trova ogni campo compilabile del PDF e tiene il conto di quelli fatti, così su un modulo lungo non ti sfugge niente.",
        steps: [
          "Apri Pdfino e vai su Compila moduli.",
          "Scegli il modulo PDF. Pdfino indica quanti campi ha trovato.",
          "Compila i campi sulla pagina stessa e guarda salire il conteggio dei campi compilati.",
          "Salva il modulo, poi firmalo con Firma PDF o bloccalo con Proteggi PDF.",
        ],
        points: [
          "Trova ogni campo compilabile",
          "Mostra quanti campi sono compilati",
          "Appiattisci PDF blocca le risposte al loro posto",
          "Firma e proteggi nella stessa app",
        ],
      },
      tips: {
        heading: "Se non riesci a compilare un modulo PDF su iPhone",
        items: [
          "Il modulo è probabilmente piatto, senza veri campi. Usa “Aggiungi casella per modulo testo” in Annota o Anteprima e metti il testo sulle righe. Pdfino ti avvisa quando non trova campi del modulo.",
          "Il modulo è bloccato. Se il PDF chiede una password o impedisce le modifiche, ti serve la password di chi l’ha inviato. Sblocca PDF di Pdfino la rimuove una volta inserita quella password.",
          "Il modulo si è aperto in un visualizzatore che si limita a mostrarlo, come un’anteprima web. Salvalo prima in File, poi aprilo in Anteprima.",
          "Le risposte scritte spariscono in un’altra app. Appiattisci il PDF prima di inviarlo, così ogni lettore mostra le stesse risposte.",
        ],
      },
      faqs: [
        {
          question: "Perché non riesco a compilare un modulo PDF sul mio iPhone?",
          answer:
            "Di solito il modulo non ha campi compilabili, quindi non c’è niente da toccare. Aggiungi invece delle caselle di testo sopra con “Aggiungi casella per modulo testo”. Se il PDF è protetto da password, ti serve prima la password.",
        },
        {
          question: "Come faccio a sapere se un modulo PDF è compilabile?",
          answer:
            "Tocca un campo vuoto. Se compare un cursore e si apre la tastiera, è compilabile. Anche Compila moduli di Pdfino ti dice quanti campi ha trovato.",
        },
        {
          question: "L’inserimento automatico compila i moduli PDF su iPhone?",
          answer:
            "Sì. Tocca il pulsante “Inserimento automatico” o “Compilazione modulo”, tocca un campo e scegli un suggerimento. Usa i dati di “La mia scheda” in Contatti.",
        },
        {
          question: "Posso firmare il modulo dopo averlo compilato?",
          answer:
            "Sì. Usa il pulsante Aggiungi e “Aggiungi firma” in Anteprima o Annota, oppure Firma PDF di Pdfino.",
        },
        {
          question: "Pdfino può cambiare il testo già stampato in un PDF?",
          answer:
            "No. Pdfino compila i campi dei moduli, annota e aggiunge firme e filigrane, ma non modifica il testo esistente di un PDF.",
        },
      ],
      related: ["sign-pdf-iphone", "password-protect-pdf-iphone", "scan-document-iphone"],
    },
    {
      id: "password-protect-pdf-iphone",
      slug: "proteggere-pdf-con-password-iphone",
      name: "Proteggere un PDF con password",
      title: "Come proteggere un PDF con password su iPhone",
      description:
        "Proteggere un PDF con password su iPhone usando Anteprima, passo passo. Più come togliere una password che conosci e limitare cosa si può fare col file.",
      h1: "Come proteggere un PDF con password su iPhone",
      summary: "Blocca un PDF con una password prima di condividerlo e sbloccane uno di cui conosci la password.",
      intro: [
        "Estratti conto, contratti e scansioni di documenti d’identità non dovrebbero viaggiare come file aperti. Con una password sul PDF, solo le persone a cui la dai possono aprirlo.",
        "Su iOS 26 Anteprima può bloccare un PDF. Qui sotto trovi quei passaggi, più come togliere una password che conosci.",
      ],
      builtIn: {
        heading: "Bloccare un PDF con Anteprima",
        intro: "Anteprima su iOS 26 ha un’opzione Blocca per i PDF.",
        steps: [
          OPEN_IN_PREVIEW,
          "Per tenere anche una copia non protetta, tocca prima il pulsante Menu Azioni e poi Duplica.",
          "Tocca il pulsante Menu Azioni accanto al nome del file, poi tocca Blocca.",
          "Attiva “Richiedi password” e inserisci la stessa password nei campi Password e Verifica.",
          "Tocca Fine. Ora il PDF chiede la password ogni volta che lo apri.",
        ],
        note:
          "Invia la password con un canale diverso da quello del file, per esempio il PDF via email e la password con un messaggio di testo.",
      },
      pdfino: {
        heading: "Il modo più veloce con Pdfino",
        intro: "Proteggi PDF aggiunge la password in una sola schermata, e Sblocca PDF la toglie quando la conosci.",
        steps: [
          "Apri Pdfino e vai su Proteggi PDF.",
          "Scegli il PDF.",
          "Scrivi una password. L’indicatore di robustezza ti dice se è debole.",
          "Salva il PDF protetto e condividilo.",
        ],
        points: [
          "Indicatore di robustezza della password",
          "Sblocca PDF toglie una password che conosci",
          "Imposta permessi limita stampa e copia",
          "Rimuovi metadati prima di condividere",
        ],
      },
      tips: {
        heading: "Consigli per una password PDF sicura",
        items: [
          "Usa una password lunga, per esempio tre o quattro parole casuali.",
          "Salva la password nel tuo gestore di password. Una password di PDF dimenticata non si può recuperare.",
          "Non mettere mai la password nella stessa email del file.",
          "Per togliere una password, apri il PDF con quella password, poi usa Sblocca PDF in Pdfino. Nessuno strumento dovrebbe dichiarare di poter scoprire una password che non conosci.",
        ],
      },
      faqs: [
        {
          question: "Posso proteggere un PDF con password su iPhone gratis?",
          answer: "Sì, su iOS 26. Apri il PDF in Anteprima, tocca il Menu Azioni, tocca Blocca, attiva “Richiedi password” e inserisci la password.",
        },
        {
          question: "Come tolgo la password da un PDF su iPhone?",
          answer:
            "Ti serve la password attuale. In Pdfino apri Sblocca PDF, scegli il file e inserisci la password per salvare una copia sbloccata. Pdfino non può aprire un PDF di cui non conosci la password.",
        },
        {
          question: "La password funzionerà anche su un computer?",
          answer: "Sì. La password è salvata nel PDF stesso, quindi qualsiasi lettore di PDF la chiederà.",
        },
        {
          question: "Posso impedire che altri stampino o copino il mio PDF?",
          answer: "Lo strumento Imposta permessi di Pdfino imposta queste restrizioni. Tieni presente che alcuni lettori non le rispettano.",
        },
      ],
      related: ["sign-pdf-iphone", "fill-pdf-form-iphone", "compress-pdf-iphone"],
    },
    {
      id: "remove-pages-pdf-iphone",
      slug: "eliminare-pagine-pdf-iphone",
      name: "Eliminare pagine da un PDF",
      title: "Come eliminare pagine da un PDF su iPhone",
      description:
        "Elimina e riordina le pagine di un PDF su iPhone con Anteprima, passo passo. Più un modo più veloce per toglierne molte insieme o tenerne solo alcune.",
      h1: "Come eliminare pagine da un PDF su iPhone",
      summary: "Elimina, riordina o tieni solo le pagine che ti servono, con Anteprima o Pdfino.",
      intro: [
        "Una pagina bianca dello scanner, un frontespizio che non serve a nessuno, una pagina al posto sbagliato. Puoi sistemare tutto sul tuo iPhone senza toccare il resto del documento.",
        "Ecco il metodo integrato in Anteprima, poi uno più rapido quando le pagine da togliere sono tante.",
      ],
      builtIn: {
        heading: "Eliminare pagine con Anteprima",
        intro: "Anteprima su iOS 26 ti permette di eliminare, spostare e ruotare le pagine dalle miniature.",
        steps: [
          OPEN_IN_PREVIEW,
          "Se non vedi le miniature delle pagine, tocca il numero di pagine.",
          "Tieni premuta la miniatura della pagina che vuoi togliere.",
          "Tocca “Elimina pagina”.",
          "Per spostare una pagina invece, tieni premuta la sua miniatura finché non compare il menu, poi trascinala sopra o sotto un’altra pagina.",
        ],
      },
      pdfino: {
        heading: "Il modo più veloce con Pdfino",
        intro:
          "Elimina pagine mostra ogni pagina in una griglia. Tocca tutte le pagine che vuoi eliminare e Pdfino ti dice quante verranno eliminate e quante resteranno.",
        steps: [
          "Apri Pdfino e vai su Elimina pagine.",
          "Scegli il PDF.",
          "Tocca ogni pagina che vuoi togliere.",
          "Controlla il numero di pagine rimaste, poi salva il nuovo PDF.",
        ],
        points: [
          "Togli molte pagine in un colpo solo",
          "Estrai pagine tiene solo le pagine che scegli",
          "Riordina pagine trascinando",
          "Ruota, ritaglia e sostituisci anche le pagine",
        ],
      },
      tips: {
        heading: "Consigli per modificare le pagine",
        items: [
          "Duplica prima il PDF se potresti aver bisogno più tardi delle pagine tolte.",
          "Se di cinquanta pagine te ne servono solo due, estraile invece di eliminare le altre 48.",
          "Dopo aver tolto delle pagine il file spesso è più piccolo. Comprimilo se è ancora troppo grande.",
          "Pdfino modifica le pagine, non le parole che contengono. Non può cambiare il testo esistente di un PDF.",
        ],
      },
      faqs: [
        {
          question: "Come elimino una pagina da un PDF su iPhone?",
          answer:
            "Apri il PDF in Anteprima, mostra le miniature toccando il numero di pagine, tieni premuta la pagina e tocca “Elimina pagina”.",
        },
        {
          question: "Posso eliminare più pagine alla volta?",
          answer: "In Anteprima togli le pagine una alla volta. In Elimina pagine di Pdfino le selezioni tutte e le togli insieme.",
        },
        {
          question: "Come riordino le pagine di un PDF su iPhone?",
          answer:
            "In Anteprima, tieni premuta una miniatura e trascinala al suo nuovo posto. Riordina pagine di Pdfino funziona allo stesso modo e mostra da dove arriva ogni pagina.",
        },
        {
          question: "Posso annullare l’eliminazione di una pagina?",
          answer: "Pdfino salva il risultato come nuovo PDF, quindi il file originale conserva tutte le pagine.",
        },
      ],
      related: ["merge-pdf-iphone", "compress-pdf-iphone", "scan-document-iphone"],
    },
  ],
};
