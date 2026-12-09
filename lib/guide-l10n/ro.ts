import type { GuideLocaleContent } from "@/lib/guideLocales";

// Romanian guides. Same facts and structure as lib/guides.ts (English), written for Romanian
// searches measured with Google Suggest on 2026-12-09 ("scanare documente iphone",
// "semnare pdf", "comprimare pdf", "unire pdf iphone", "transformare poze in pdf iphone",
// "completare formular pdf", "protejare pdf cu parola", "stergere pagini pdf").
// Apple's labels are quoted as Apple writes them in the Romanian iPhone User Guide for iOS 26
// (Previzualizare, Fișiere, Notițe) and the iOS runtime strings. Pdfino's tool names come from
// the app's Localizable.xcstrings.

const OPEN_IN_PREVIEW = "Deschide aplicația Previzualizare și deschide PDF-ul. Dacă fișierul e în Fișiere, caută-l întâi acolo.";

export const ro: GuideLocaleContent = {
  ui: {
    guides: "Ghiduri",
    eyebrow: "Ghid pentru iPhone",
    updated: "Actualizat pe {date}, pentru iOS 26 și versiunile ulterioare",
    questions: "Întrebări",
    moreGuides: "Alte ghiduri PDF pentru iPhone",
    allGuides: "Toate ghidurile",
    readGuide: "Citește ghidul",
    language: "Limba",
    skip: "Sari la conținutul principal",
    menu: "Deschide meniul",
    getApp: "Descarcă aplicația",
    badgeAlt: "Descarcă din App Store",
    homeLabel: "Pdfino, pagina principală",
    ctaTitle: "Ia 39 de instrumente PDF **în buzunar.**",
    ctaLead: "Gratuit la descărcare. Fără cont de creat.",
    footerBlurb: "Instrumente PDF pentru iPhone și iPad. Documentele tale rămân pe dispozitiv.",
    legal: "Legal",
    support: "Suport",
    privacy: "Politica de confidențialitate",
    terms: "Termeni de utilizare",
  },
  index: {
    title: "Ghiduri PDF pentru iPhone: scanare, semnare, comprimare",
    description:
      "Ghiduri pas cu pas pentru PDF pe iPhone: scanare documente, semnare, comprimare, unire, completare formulare, poze în PDF, parolă și ștergere pagini.",
    h1: "Ghiduri PDF pentru **iPhone.**",
    lead: "Pași clari pentru lucrurile pe care oamenii le caută cel mai des. Fiecare ghid arată întâi metoda gratuită din iOS, apoi calea mai rapidă cu Pdfino.",
  },
  guides: [
    {
      id: "scan-document-iphone",
      slug: "scanare-documente-iphone",
      name: "Scanare documente în PDF",
      title: "Scanare documente pe iPhone în PDF, pas cu pas",
      description:
        "Scanare documente pe iPhone în PDF cu aplicațiile Notițe și Previzualizare, pas cu pas. Plus o cale mai rapidă, cu filtre, curățare pagini și OCR.",
      h1: "Cum scanezi documente în PDF pe iPhone",
      summary: "Transformă hârtia într-un PDF curat, cu mai multe pagini, folosind camera și Notițe, Previzualizare sau Pdfino.",
      intro: [
        "Nu ai nevoie de scaner ca să faci un PDF dintr-o scrisoare, un bon sau un contract semnat. Camera iPhone-ului găsește marginile paginii, o îndreaptă și salvează rezultatul ca PDF pe care îl poți trimite pe e-mail sau încărca.",
        "Mai jos găsești cele două metode incluse în iOS 26, apoi un flux mai rapid dacă scanezi des și vrei să cureți, să semnezi sau să comprimi fișierul imediat după.",
      ],
      builtIn: {
        heading: "Scanează cu aplicația Notițe",
        intro: "Notițe există pe orice iPhone, iar scanerul ei salvează fiecare scanare ca PDF în notiță.",
        steps: [
          "Deschide Notițe și creează o notiță nouă sau deschide notița în care vrei scanarea.",
          "Apasă pe butonul „Fișiere atașate” (agrafa), apoi pe „Scanați documente”.",
          "Ține iPhone-ul deasupra paginii. Pagina e capturată singură când telefonul găsește marginile. Ca să faci tu poza, oprește scanarea automată și apasă pe butonul de fotografiere, apoi trage de colțuri și apasă pe „Păstrați”.",
          "Scanează paginile următoare la fel. Folosește opțiunile „Bliț” și „Filtre” dacă lumina e slabă.",
          "Apasă pe „OK”. Scanarea e salvată în notiță ca PDF.",
          "Ca să scoți PDF-ul din Notițe, deschide scanarea, apasă pe butonul „Partajați” și alege „Salvați în Fișiere”, Mail sau Mesaje.",
        ],
      },
      alternative: {
        heading: "Scanează cu aplicația Previzualizare",
        intro:
          "Din iOS 26, iPhone-ul are aplicația Previzualizare pentru PDF-uri, iar ea scanează direct într-un fișier PDF, nu într-o notiță. E util când scanarea trebuie să ajungă în Fișiere.",
        steps: [
          "Deschide aplicația Previzualizare.",
          "Apasă pe „Scanați documente”.",
          "Încadrează pagina pe ecran. E capturată automat, sau apasă pe „Auto” ca să treci pe „Manual” și folosește butonul de fotografiere.",
          "Scanează mai multe pagini dacă ai nevoie, apoi apasă pe o miniatură ca să decupezi, să rotești sau să ajustezi culorile.",
          "Apasă pe „OK”. Previzualizare creează PDF-ul, pe care îl poți redenumi, muta sau partaja.",
        ],
      },
      pdfino: {
        heading: "Calea mai rapidă cu Pdfino",
        intro:
          "Pdfino folosește același scaner al camerei iPhone-ului, apoi ține toată treaba într-un singur loc: verifici paginile, alegi un aspect și termini documentul fără să sari între aplicații.",
        steps: [
          "Deschide Pdfino și intră în Scanează PDF.",
          "Apasă pe Scanează document sau importă poze pe care le-ai făcut deja, din Poze.",
          "Verifică paginile: rotește sau șterge orice pagină, adaugă pagini și aplică unul dintre cele patru filtre (Original, Alb-negru, Îmbunătățește sau Contrast ridicat) pe toate paginile odată.",
          "Creează PDF-ul, apoi folosește acțiunile rapide de dedesubt ca să îl comprimi, decupezi, semnezi, să adaugi un filigran, să îl protejezi, să îl îmbini sau să extragi textul din el.",
        ],
        points: [
          "Patru filtre pentru hârtie ștearsă sau cu umbre",
          "Din scanare direct la comprimare, semnare sau protejare",
          "OCR PDF face textul scanat căutabil",
          "Procesat pe iPhone, nimic încărcat",
        ],
      },
      tips: {
        heading: "Sfaturi pentru o scanare mai clară",
        items: [
          "Pune pagina pe o suprafață plată și închisă la culoare, ca marginile să iasă în evidență.",
          "Scanează la lumină naturală uniformă și ferește hârtia de propria umbră.",
          "Ține telefonul drept deasupra paginii, nu în unghi.",
          "Pentru textul pe care vrei să îl cauți sau să îl copiezi mai târziu, rulează OCR pe PDF-ul final.",
          "O scanare cu multe pagini poate ieși mare. Comprim-o înainte să o trimiți pe e-mail.",
        ],
      },
      faqs: [
        {
          question: "iPhone-ul are scaner de documente inclus?",
          answer:
            "Da. Aplicația Notițe are unul la „Fișiere atașate”, apoi „Scanați documente”. Pe iOS 26, aplicația Previzualizare are și ea butonul „Scanați documente”, care salvează scanarea ca fișier PDF.",
        },
        {
          question: "Cum scanez gratuit un document în PDF pe iPhone?",
          answer:
            "Folosește Notițe sau Previzualizare. Amândouă salvează scanările ca PDF și vin cu iOS. Pdfino e și el gratuit la descărcare, dacă vrei filtre și instrumente pentru pașii următori, ca comprimarea și semnarea, în același loc.",
        },
        {
          question: "Unde ajung scanările din Notițe?",
          answer: "Rămân în notiță, ca PDF. Deschide scanarea și folosește butonul „Partajați” ca să o salvezi în Fișiere sau să o trimiți.",
        },
        {
          question: "Pot face căutabil un PDF scanat?",
          answer:
            "O scanare cu camera e o poză a paginii. Ca să cauți sau să copiezi textul, trebuie rulată recunoașterea textului. În Pdfino, instrumentul OCR PDF adaugă un strat de text căutabil, iar Extrage text îți dă textul propriu-zis.",
        },
        {
          question: "Pot scana mai multe pagini într-un singur PDF?",
          answer:
            "Da. În Notițe, Previzualizare și Pdfino scanezi pagină după pagină înainte să apeși pe OK, și toate ajung într-un singur PDF.",
        },
      ],
      related: ["photo-to-pdf-iphone", "compress-pdf-iphone", "sign-pdf-iphone"],
    },
    {
      id: "sign-pdf-iphone",
      slug: "semnare-pdf-iphone",
      name: "Semnare PDF",
      title: "Semnare PDF pe iPhone, gratuit, cu metoda inclusă",
      description:
        "Semnare PDF pe iPhone gratuit, cu Marcaj în Previzualizare sau Fișiere, pas cu pas. Plus o cale mai rapidă de a pune semnături salvate pe orice pagină.",
      h1: "Cum semnezi un PDF pe iPhone",
      summary: "Adaugă semnătura ta de mână pe orice PDF cu Marcaj, sau ține semnături salvate la îndemână în Pdfino.",
      intro: [
        "Cineva ți-a trimis un PDF de semnat și nu ai nicio imprimantă prin preajmă. Vestea bună: iPhone-ul poate pune semnătura ta de mână pe document în mai puțin de un minut, iar tu îl poți trimite imediat înapoi.",
        "Iată metoda gratuită inclusă în iOS, urmată de o rutină mai rapidă dacă semnezi des documente.",
      ],
      builtIn: {
        heading: "Semnează cu Marcaj (inclus în iOS)",
        intro:
          "Marcaj e disponibil oriunde iOS deschide un PDF, inclusiv în Previzualizare, Fișiere și atașamentele din Mail. Pașii de mai jos folosesc Previzualizare pe iOS 26.",
        steps: [
          OPEN_IN_PREVIEW,
          "Apasă pe butonul „Marcaj” ca să afișezi bara de instrumente Marcaj.",
          "Apasă pe butonul „Adăugați” (plusul), apoi pe „Adăugați o semnătură”.",
          "Semnează cu degetul. Apasă pe „Degajați” ca să încerci din nou, apoi pe „OK”.",
          "Trage semnătura pe linia de semnătură și ciupește sau trage de colțurile ei ca să o redimensionezi.",
          "Apasă pe „OK”, apoi folosește butonul „Partajați” ca să trimiți PDF-ul semnat prin Mail, Mesaje sau AirDrop.",
        ],
        note:
          "iOS ține minte semnăturile pe care le creezi. Data viitoare, „Adăugați o semnătură” te lasă să alegi una, iar „Adăugați sau eliminați o semnătură” gestionează lista.",
      },
      pdfino: {
        heading: "Calea mai rapidă cu Pdfino",
        intro:
          "Semnează electronic PDF din Pdfino e făcut pentru documente cu mai multe pagini de semnat, cum sunt contractele cu inițiale pe fiecare pagină.",
        steps: [
          "Deschide Pdfino și intră în Semnează electronic PDF.",
          "Desenează-ți semnătura sau alege una dintre cele până la cinci semnături salvate.",
          "Alege PDF-ul pe care vrei să îl semnezi.",
          "Trage semnătura la locul ei pe o previzualizare a paginii și alege ce pagini o primesc.",
          "Salvează PDF-ul semnat și partajează-l.",
        ],
        points: [
          "Până la cinci semnături salvate",
          "Semnezi mai multe pagini dintr-o dată",
          "Semnezi imediat după ce scanezi un document de hârtie",
          "Nimic încărcat, fără cont de creat",
        ],
      },
      tips: {
        heading: "Sfaturi pentru o semnătură curată",
        items: [
          "Întoarce iPhone-ul pe orizontală înainte să semnezi, ca să ai o suprafață mai lată.",
          "Semnează încet. O linie sigură seamănă mai mult cu semnătura ta cu pixul.",
          "Mărește pagina înainte să plasezi semnătura, ca să stea fix pe linie.",
          "Dacă formularul îți cere și numele și data, completează-le întâi și semnează la final.",
          "Păstrează fișierul original nesemnat: fă-i un duplicat înainte să semnezi.",
        ],
      },
      faqs: [
        {
          question: "Pot semna gratuit un PDF pe iPhone?",
          answer:
            "Da. Marcaj face parte din iOS. Deschide PDF-ul în Previzualizare sau Fișiere, apasă pe „Marcaj”, apoi pe butonul „Adăugați” și pe „Adăugați o semnătură”.",
        },
        {
          question: "Cum semnez un PDF primit ca atașament pe e-mail?",
          answer:
            "Deschide atașamentul în Mail și apasă pe butonul „Marcaj”, sau salvează-l întâi în Fișiere. Apoi adaugă semnătura și răspunde cu copia semnată.",
        },
        {
          question: "O semnătură desenată pe iPhone e valabilă legal?",
          answer:
            "În multe locuri, o semnătură desenată e acceptată pentru acorduri obișnuite, dar regulile depind de țară și de document. Dacă nu ești sigur, întreabă-l pe cel care ți-a trimis PDF-ul ce acceptă. Unele formulare oficiale trebuie tipărite și semnate de mână.",
        },
        {
          question: "Îmi pot salva semnătura pentru data viitoare?",
          answer: "Da. iOS păstrează semnăturile create în Marcaj. Pdfino păstrează până la cinci semnături proprii, gata de plasat.",
        },
        {
          question: "Pot semna mai multe pagini deodată?",
          answer:
            "Cu Marcaj plasezi semnătura pagină cu pagină. În Semnează electronic PDF din Pdfino alegi paginile de semnat și semnătura e pusă pe fiecare dintre ele.",
        },
      ],
      related: ["fill-pdf-form-iphone", "scan-document-iphone", "password-protect-pdf-iphone"],
    },
    {
      id: "compress-pdf-iphone",
      slug: "comprimare-pdf-iphone",
      name: "Comprimare PDF",
      title: "Comprimare PDF pe iPhone: micșorează fișierul",
      description:
        "PDF prea mare pentru e-mail? Micșorează PDF-ul pe iPhone cu glisorul de export din Previzualizare, sau comprimă mai multe și vezi mărimea înainte și după.",
      h1: "Cum comprimi un PDF pe iPhone",
      summary: "Micșorează un PDF prea mare pentru e-mail sau încărcare, cu Previzualizare sau cu cinci niveluri de calitate în Pdfino.",
      intro: [
        "Limitele de e-mail, formularele de încărcare și aplicațiile de mesagerie resping fișierele peste o anumită mărime, iar PDF-urile scanate sunt adesea cele mai grele. Comprimarea micșorează pozele din PDF, așa că fișierul devine mult mai mic și rămâne lizibil.",
        "iOS 26 poate face acum o versiune simplă a acestui lucru în Previzualizare. Dacă micșorezi PDF-uri des sau trebuie să știi mărimea finală înainte să trimiți, mai jos e o cale mai rapidă.",
      ],
      builtIn: {
        heading: "Micșorează fișierul cu Previzualizare",
        intro: "Aplicația Previzualizare din iOS 26 are un glisor de mărime în opțiunile de export.",
        steps: [
          OPEN_IN_PREVIEW,
          "Apasă pe butonul meniului de acțiuni de lângă numele fișierului, apoi pe „Exportați”.",
          "Alege PDF ca format.",
          "Mută glisorul spre o mărime mai mică a fișierului.",
          "Salvează copia exportată, apoi verifică-i mărimea în Fișiere înainte să o trimiți.",
        ],
        note:
          "Pe versiunile mai vechi de iOS nu există o opțiune inclusă de comprimare pentru PDF. Soluția e actualizarea la iOS 26 sau o aplicație.",
      },
      pdfino: {
        heading: "Calea mai rapidă cu Pdfino",
        intro:
          "Comprimă PDF e lucrul pentru care Pdfino a fost creat la început. Îți arată mărimea reală înainte și după, ca să știi că fișierul trece înainte să apeși pe trimite.",
        steps: [
          "Deschide Pdfino și intră în Comprimă PDF.",
          "Alege un singur PDF sau un lot întreg.",
          "Alege un nivel de calitate, de la Calitate maximă la Comprimare extremă.",
          "Comprimă, verifică mărimile înainte și după, apoi partajează sau salvează fișierele mai mici.",
        ],
        points: [
          "Cinci niveluri de calitate",
          "Comprimare în lot pentru mai multe PDF-uri",
          "Mărimi reale înainte și după",
          "Cere-i lui Siri să comprime un PDF",
        ],
      },
      tips: {
        heading: "Sfaturi pentru un PDF mai mic",
        items: [
          "Începe cu o setare de mijloc. Mergi mai puternic doar dacă fișierul e tot prea mare.",
          "Scanările și PDF-urile cu multe poze se micșorează cel mai mult. PDF-urile doar cu text sunt deja mici.",
          "Mărește textul mărunt după comprimare, ca să vezi dacă e încă clar.",
          "Șterge întâi paginile de care nu ai nevoie. Mai puține pagini înseamnă un fișier mai mic.",
          "Păstrează originalul până când copia mai mică a ajuns unde trebuie.",
        ],
      },
      faqs: [
        {
          question: "Pot comprima un PDF pe iPhone fără aplicație?",
          answer:
            "Pe iOS 26, da. Deschide PDF-ul în Previzualizare, apasă pe meniul de acțiuni, apoi pe „Exportați”, alege PDF și folosește glisorul ca să micșorezi fișierul.",
        },
        {
          question: "De ce e PDF-ul meu atât de mare?",
          answer:
            "De obicei din cauza imaginilor. O pagină scanată e o poză întreagă a hârtiei, așa că o scanare de zece pagini conține zece poze. Comprimarea face imaginile mai ușoare.",
        },
        {
          question: "Comprimarea scade calitatea PDF-ului?",
          answer:
            "O comprimare mai puternică face imaginile mai puțin clare. O setare echilibrată păstrează de obicei textul ușor de citit și reduce mult mărimea. Verifică rezultatul înainte să îl trimiți.",
        },
        {
          question: "Pot comprima mai multe PDF-uri odată?",
          answer: "Da, în Pdfino. Alegi un lot de PDF-uri și toate sunt comprimate cu nivelul de calitate pe care îl alegi.",
        },
        {
          question: "Fișierele mele sunt încărcate undeva ca să fie comprimate?",
          answer: "Nu cu Previzualizare și nu cu Pdfino. Amândouă comprimă PDF-ul pe iPhone.",
        },
      ],
      related: ["merge-pdf-iphone", "remove-pages-pdf-iphone", "scan-document-iphone"],
    },
    {
      id: "merge-pdf-iphone",
      slug: "unire-pdf-iphone",
      name: "Unire PDF",
      title: "Unire PDF pe iPhone: combină mai multe fișiere",
      description:
        "Unire PDF pe iPhone cu aplicația Fișiere sau Previzualizare, pas cu pas. Plus o cale mai rapidă de a uni fișierele exact în ordinea dorită.",
      h1: "Cum unești fișiere PDF pe iPhone",
      summary: "Combină mai multe PDF-uri într-un singur fișier cu Fișiere sau Previzualizare, sau pune-le în ordine cu Pdfino.",
      intro: [
        "Dosarele de înscriere, deconturile și formularele de la școală cer adesea un singur PDF, iar tu ai trei sau patru. Le poți uni pe iPhone, fără calculator.",
        "Iată cele două metode incluse, apoi una mai rapidă, care te lasă să stabilești ordinea înainte de unire.",
      ],
      builtIn: {
        heading: "Unește cu aplicația Fișiere",
        intro: "Fișiere poate transforma mai multe fișiere selectate într-un singur PDF nou.",
        steps: [
          "Deschide Fișiere și intră în dosarul cu PDF-urile. Mută-le întâi într-un singur dosar dacă sunt împrăștiate.",
          "Apasă pe butonul „Mai mult” (cele trei puncte), apoi pe „Selectați”.",
          "Selectează PDF-urile în ordinea în care vrei să fie unite.",
          "Apasă pe butonul „Mai mult” din dreapta jos, apoi pe opțiunea care creează un PDF din fișierele selectate.",
          "Un PDF nou apare în același dosar. Redenumește-l ținând apăsat pe el, apoi apăsând pe „Redenumiți”.",
        ],
        note: "Fișiere unește fișierele selectate în ordinea lui, așa că denumește-le 1, 2, 3 înainte dacă ordinea contează.",
      },
      alternative: {
        heading: "Adaugă pagini din alt PDF în Previzualizare",
        intro: "Pe iOS 26 poți adăuga și un al doilea fișier într-un PDF deschis în Previzualizare.",
        steps: [
          OPEN_IN_PREVIEW,
          "Dacă nu vezi miniaturile paginilor, apasă pe numărul de pagini.",
          "Ține apăsat pe miniatura paginii după care trebuie să vină paginile noi.",
          "Apasă pe „Inserați dintr-un fișier”, apoi alege PDF-ul sau imaginea de adăugat.",
        ],
      },
      pdfino: {
        heading: "Calea mai rapidă cu Pdfino",
        intro: "Îmbină PDF-uri arată fiecare fișier cu numărul lui de pagini și te lasă să le tragi în ordinea dorită înainte să fie unite.",
        steps: [
          "Deschide Pdfino și intră în Îmbină PDF-uri.",
          "Adaugă două sau mai multe PDF-uri.",
          "Trage fișierele în ordinea corectă. Fiecare arată câte pagini aduce.",
          "Apasă pe Îmbină, apoi salvează sau partajează PDF-ul unit.",
        ],
        points: [
          "Tragi ca să stabilești ordinea",
          "Numărul de pagini afișat pentru fiecare fișier",
          "Comprimi PDF-ul unit imediat după",
          "Procesat pe iPhone",
        ],
      },
      tips: {
        heading: "Sfaturi pentru unire",
        items: [
          "Verifică ordinea paginilor în fișierul final înainte să îl trimiți.",
          "Un PDF unit poate ieși mare. Comprimă-l dacă un e-mail sau o încărcare îl respinge.",
          "Șterge paginile goale sau duplicate înainte de unire, ca să nu le cari după tine.",
          "Dă fișierului unit un nume clar, de exemplu numele formularului și numele tău de familie.",
        ],
      },
      faqs: [
        {
          question: "Pot uni PDF-uri pe iPhone fără aplicație?",
          answer:
            "Da. În Fișiere, selectează PDF-urile, apasă pe butonul „Mai mult” și alege opțiunea de creare a unui PDF. Pe iOS 26 poți folosi și „Inserați dintr-un fișier” în Previzualizare.",
        },
        {
          question: "Cum controlez ordinea PDF-urilor unite?",
          answer:
            "În Fișiere, ordinea urmează sortarea fișierelor, așa că ajută să le redenumești cu numere. În Pdfino tragi fișierele în ordinea dorită.",
        },
        {
          question: "Pot uni poze și PDF-uri împreună?",
          answer:
            "Fișiere poate crea un singur PDF dintr-un amestec de imagini și PDF-uri, iar „Inserați dintr-un fișier” din Previzualizare acceptă și imagini. În Pdfino, transformă pozele în PDF cu Imagini în PDF, apoi unește.",
        },
        {
          question: "Există o limită pentru câte PDF-uri pot uni?",
          answer: "Nu există un număr fix. Fișierele foarte mari durează mai mult și dau un PDF mai mare, pe care îl poți comprima apoi.",
        },
      ],
      related: ["compress-pdf-iphone", "remove-pages-pdf-iphone", "photo-to-pdf-iphone"],
    },
    {
      id: "photo-to-pdf-iphone",
      slug: "transformare-poza-in-pdf-iphone",
      name: "Transformare poză în PDF",
      title: "Transformare poză în PDF pe iPhone, pas cu pas",
      description:
        "Transformare poze în PDF pe iPhone cu aplicația Fișiere sau cu Tipărire, pas cu pas. Plus o cale mai rapidă de a pune multe poze în ordine.",
      h1: "Cum transformi o poză în PDF pe iPhone",
      summary: "Transformă o poză sau un set întreg de poze într-un PDF, în ordinea pe care o alegi.",
      intro: [
        "Multe formulare și portaluri acceptă doar PDF, iar documentul de care ai nevoie e o poză din galerie. Transformarea unei poze în PDF pe iPhone durează câteva atingeri.",
        "Iată două metode incluse, apoi una mai rapidă pentru mai multe poze odată.",
      ],
      builtIn: {
        heading: "Transformă cu aplicația Fișiere",
        intro: "Fișiere poate crea un PDF din imagini, dar pozele trebuie să fie întâi în Fișiere.",
        steps: [
          "În Poze, selectează pozele, apasă pe butonul „Partajați” și alege „Salvați în Fișiere”. Alege un dosar.",
          "Deschide Fișiere și intră în acel dosar.",
          "Pentru o singură poză, ține apăsat pe ea și alege din meniu opțiunea care creează un PDF.",
          "Pentru mai multe, apasă pe butonul „Mai mult”, apoi pe „Selectați”, selectează pozele, apasă pe butonul „Mai mult” din partea de jos și alege aceeași opțiune de creare a unui PDF.",
          "PDF-ul nou apare în același dosar, gata de redenumit și de partajat.",
        ],
      },
      alternative: {
        heading: "Transformă cu Tipărire",
        intro: "Previzualizarea de tipărire poate fi salvată ca PDF, fără imprimantă.",
        steps: [
          "În Poze, selectează pozele și apasă pe butonul „Partajați”.",
          "Apasă pe „Tipăriți”.",
          "În previzualizarea de tipărire, depărtează două degete pe prima pagină ca să o deschizi ca PDF.",
          "Apasă pe butonul „Partajați” și alege „Salvați în Fișiere” sau trimite-l.",
        ],
      },
      pdfino: {
        heading: "Calea mai rapidă cu Pdfino",
        intro: "Imagini în PDF ia pozele direct din galerie, așa că nu mai treci prin Fișiere.",
        steps: [
          "Deschide Pdfino și intră în Imagini în PDF.",
          "Alege imaginile din galerie.",
          "Trage-le în ordinea dorită. Fiecare devine o pagină.",
          "Apasă pe Creează PDF, apoi salvează-l sau partajează-l.",
        ],
        points: [
          "Alegi poze direct din galerie",
          "Tragi paginile în ordine",
          "Funcționează cu JPEG, PNG și HEIC",
          "Scanează PDF importă și poze, cu filtre",
        ],
      },
      tips: {
        heading: "Sfaturi pentru un PDF reușit din poze",
        items: [
          "Dacă poza e a unei pagini de hârtie, o scanare îți dă o pagină mai dreaptă și mai curată decât o poză obișnuită.",
          "Decupează masa și fundalul înainte de transformare.",
          "Multe poze fac un PDF mare. Comprimă-l înainte să îl încarci.",
          "Pune paginile în ordine înainte de transformare. E mai rapid decât să le reordonezi după.",
        ],
      },
      faqs: [
        {
          question: "Cum salvez o poză ca PDF pe iPhone?",
          answer:
            "Salvează poza în Fișiere, apoi ține apăsat pe ea și alege opțiunea care creează un PDF. Poți folosi și „Tipăriți” din meniul de partajare și să depărtezi degetele pe previzualizare ca să obții un PDF.",
        },
        {
          question: "Pot pune mai multe poze într-un singur PDF?",
          answer:
            "Da. Selectează-le împreună în Fișiere și creează un PDF din ele, sau alege-le pe toate în Imagini în PDF din Pdfino și trage-le în ordine.",
        },
        {
          question: "Transformarea unei poze în PDF îi scade calitatea?",
          answer: "Nu, poza e pusă în PDF așa cum e. Dacă fișierul iese prea mare după, comprimă PDF-ul.",
        },
        {
          question: "Pot transforma un PDF înapoi în imagini?",
          answer: "Da. Instrumentul PDF în imagini din Pdfino exportă paginile ca PNG sau JPEG.",
        },
      ],
      related: ["scan-document-iphone", "merge-pdf-iphone", "compress-pdf-iphone"],
    },
    {
      id: "fill-pdf-form-iphone",
      slug: "completare-formular-pdf-iphone",
      name: "Completare formular PDF",
      title: "Completare formular PDF pe iPhone, pas cu pas",
      description:
        "Completare formulare PDF pe iPhone cu Previzualizare și Auto-completare, pas cu pas, și ce faci când un formular PDF nu te lasă să scrii în el.",
      h1: "Cum completezi un formular PDF pe iPhone",
      summary: "Scrie în formulare PDF cu Auto-completare și rezolvă formularele care nu te lasă să scrii.",
      intro: [
        "Un formular PDF vine pe e-mail și trebuie să îl trimiți înapoi completat azi. Pe iPhone poți scrie în el, îl poți semna și îl poți returna fără să tipărești nimic.",
        "Există două tipuri de formulare PDF. Formularele completabile au câmpuri reale pe care poți apăsa. Formularele plate sunt doar o imagine a unui formular, așa că pui casete de text deasupra. Ambele sunt explicate mai jos.",
      ],
      builtIn: {
        heading: "Completează un formular cu Previzualizare și Auto-completare",
        intro: "Pe iOS 26, Previzualizare completează formulare și îți poate sugera datele de pe fișa ta de contact.",
        steps: [
          OPEN_IN_PREVIEW,
          "Apasă pe butonul „Completare formular”.",
          "Apasă pe un câmp și scrie, sau apasă pe o sugestie de Auto-completare de deasupra tastaturii. Auto-completare folosește „Fișa dvs.” din Contacte.",
          "Pentru un câmp care nu primește text, apasă pe butonul „Adăugați”, alege „Adăugați o casetă de text în formular” și trage caseta la locul ei.",
          "Ca să semnezi, apasă pe butonul „Adăugați” și alege „Adăugați o semnătură”.",
          "Apasă pe „OK”, apoi partajează PDF-ul completat.",
        ],
        note: "Completează-ți întâi „Fișa dvs.” din Contacte. Auto-completare poate pune apoi numele, adresa, telefonul și e-mailul tău în câmpurile potrivite.",
      },
      pdfino: {
        heading: "Calea mai rapidă cu Pdfino",
        intro:
          "Completează formulare din Pdfino găsește fiecare câmp completabil din PDF și ține socoteala celor completate, ca să nu scape nimic dintr-un formular lung.",
        steps: [
          "Deschide Pdfino și intră în Completează formulare.",
          "Alege formularul PDF. Pdfino îți spune câte câmpuri a găsit.",
          "Completează câmpurile direct pe pagină și urmărește cum crește numărul celor completate.",
          "Salvează formularul, apoi semnează-l cu Semnează electronic PDF sau blochează-l cu Protejează PDF.",
        ],
        points: [
          "Găsește fiecare câmp completabil",
          "Arată câte câmpuri sunt completate",
          "Aplatizează PDF fixează răspunsurile pe pagină",
          "Semnezi și protejezi în aceeași aplicație",
        ],
      },
      tips: {
        heading: "Dacă nu poți completa un formular PDF pe iPhone",
        items: [
          "Formularul e probabil plat, fără câmpuri reale. Folosește „Adăugați o casetă de text în formular” în Marcaj sau Previzualizare și pune textul pe linii. Pdfino îți spune când nu găsește câmpuri de formular.",
          "Formularul e blocat. Dacă PDF-ul cere o parolă sau blochează editarea, ai nevoie de parola de la cel care l-a trimis. Deblochează PDF din Pdfino o elimină după ce introduci acea parolă.",
          "Formularul s-a deschis într-un vizualizator care doar îl afișează, cum ar fi o previzualizare web. Salvează-l întâi în Fișiere, apoi deschide-l în Previzualizare.",
          "Răspunsurile scrise dispar în altă aplicație. Aplatizează PDF-ul înainte să îl trimiți, ca toți cei care îl deschid să vadă aceleași răspunsuri.",
        ],
      },
      faqs: [
        {
          question: "De ce nu pot completa un formular PDF pe iPhone?",
          answer:
            "De obicei formularul nu are câmpuri completabile, așa că nu ai pe ce apăsa. Pune în schimb casete de text deasupra, cu „Adăugați o casetă de text în formular”. Dacă PDF-ul e protejat cu parolă, ai nevoie întâi de parolă.",
        },
        {
          question: "Cum îmi dau seama dacă un formular PDF e completabil?",
          answer:
            "Apasă pe un câmp gol. Dacă apare cursorul și se deschide tastatura, e completabil. Completează formulare din Pdfino îți spune și câte câmpuri a găsit.",
        },
        {
          question: "Poate Auto-completare să completeze formulare PDF pe iPhone?",
          answer:
            "Da. Apasă pe butonul „Auto-completare” sau „Completare formular”, apasă pe un câmp și alege o sugestie. Folosește datele din „Fișa dvs.” din Contacte.",
        },
        {
          question: "Pot semna formularul după ce îl completez?",
          answer: "Da. Folosește butonul „Adăugați” și „Adăugați o semnătură” în Previzualizare sau Marcaj, sau Semnează electronic PDF din Pdfino.",
        },
        {
          question: "Poate Pdfino să schimbe textul deja tipărit într-un PDF?",
          answer:
            "Nu. Pdfino completează câmpuri de formular, adaugă adnotări, semnături și filigrane, dar nu editează textul existent al unui PDF.",
        },
      ],
      related: ["sign-pdf-iphone", "password-protect-pdf-iphone", "scan-document-iphone"],
    },
    {
      id: "password-protect-pdf-iphone",
      slug: "protejare-pdf-cu-parola-iphone",
      name: "Protejare PDF cu parolă",
      title: "Protejare PDF cu parolă pe iPhone, pas cu pas",
      description:
        "Pune parolă pe un PDF pe iPhone cu Previzualizare, pas cu pas. Plus cum scoți o parolă pe care o știi și cum setezi ce pot face alții cu fișierul.",
      h1: "Cum protejezi un PDF cu parolă pe iPhone",
      summary: "Blochează un PDF cu parolă înainte să îl trimiți și deblochează-l când știi parola.",
      intro: [
        "Extrasele de cont, contractele și actele de identitate scanate nu ar trebui să circule ca fișiere deschise. O parolă pe PDF înseamnă că îl pot deschide doar cei cărora le dai parola.",
        "Pe iOS 26, Previzualizare poate bloca un PDF. Mai jos găsești acești pași, plus cum scoți o parolă pe care o știi.",
      ],
      builtIn: {
        heading: "Blochează un PDF cu Previzualizare",
        intro: "Previzualizare din iOS 26 are opțiunea „Blocați” pentru PDF-uri.",
        steps: [
          OPEN_IN_PREVIEW,
          "Ca să păstrezi și o copie deschisă, apasă pe butonul meniului de acțiuni și pe „Duplicați” mai întâi.",
          "Apasă pe butonul meniului de acțiuni de lângă numele fișierului, apoi pe „Blocați”.",
          "Activează „Solicitare parolă” și scrie aceeași parolă în câmpurile „Parolă” și „Confirmare”.",
          "Apasă pe „OK”. De acum, PDF-ul cere parola de fiecare dată când se deschide.",
        ],
        note: "Trimite parola pe alt canal decât fișierul, de exemplu PDF-ul pe e-mail și parola prin mesaj.",
      },
      pdfino: {
        heading: "Calea mai rapidă cu Pdfino",
        intro: "Protejează PDF pune parola dintr-un singur ecran, iar Deblochează PDF o scoate din nou când o știi.",
        steps: [
          "Deschide Pdfino și intră în Protejează PDF.",
          "Alege PDF-ul.",
          "Scrie o parolă. Indicatorul de putere îți spune dacă e slabă.",
          "Salvează PDF-ul protejat și partajează-l.",
        ],
        points: [
          "Indicator de putere a parolei",
          "Deblochează PDF scoate o parolă pe care o știi",
          "Setează permisiunile limitează tipărirea și copierea",
          "Elimină metadatele înainte de partajare",
        ],
      },
      tips: {
        heading: "Sfaturi pentru o parolă de PDF sigură",
        items: [
          "Folosește o parolă lungă, de exemplu trei sau patru cuvinte la întâmplare.",
          "Salvează parola în managerul de parole. O parolă de PDF uitată nu poate fi recuperată.",
          "Nu pune niciodată parola în același e-mail cu fișierul.",
          "Ca să scoți o parolă, deschide PDF-ul cu ea, apoi folosește Deblochează PDF din Pdfino. Niciun instrument n-ar trebui să pretindă că sparge o parolă pe care nu o știi.",
        ],
      },
      faqs: [
        {
          question: "Pot pune gratuit parolă pe un PDF pe iPhone?",
          answer:
            "Da, pe iOS 26. Deschide PDF-ul în Previzualizare, apasă pe meniul de acțiuni, apoi pe „Blocați”, activează „Solicitare parolă” și introdu parola.",
        },
        {
          question: "Cum scot parola de pe un PDF pe iPhone?",
          answer:
            "Ai nevoie de parola actuală. În Pdfino, deschide Deblochează PDF, alege fișierul și introdu parola ca să salvezi o copie deblocată. Pdfino nu poate deschide un PDF a cărui parolă nu o știi.",
        },
        {
          question: "Parola funcționează și pe calculator?",
          answer: "Da. Parola e stocată în PDF, așa că orice cititor de PDF o cere.",
        },
        {
          question: "Pot împiedica pe alții să tipărească sau să copieze PDF-ul meu?",
          answer: "Instrumentul Setează permisiunile din Pdfino pune aceste restricții. Ține cont că unele cititoare nu le respectă.",
        },
      ],
      related: ["sign-pdf-iphone", "fill-pdf-form-iphone", "compress-pdf-iphone"],
    },
    {
      id: "remove-pages-pdf-iphone",
      slug: "stergere-pagini-pdf-iphone",
      name: "Ștergere pagini din PDF",
      title: "Ștergere pagini din PDF pe iPhone, pas cu pas",
      description:
        "Ștergere și reordonare pagini PDF pe iPhone cu Previzualizare, pas cu pas. Plus o cale rapidă de a elimina multe pagini odată sau de a păstra doar unele.",
      h1: "Cum ștergi pagini dintr-un PDF pe iPhone",
      summary: "Șterge, reordonează sau păstrează doar paginile de care ai nevoie, cu Previzualizare sau Pdfino.",
      intro: [
        "O pagină goală de la scaner, o copertă de care nu are nimeni nevoie, o pagină pusă greșit. Le poți rezolva pe toate pe iPhone, fără să atingi restul documentului.",
        "Iată metoda inclusă în Previzualizare, apoi una mai rapidă când ai multe pagini de eliminat.",
      ],
      builtIn: {
        heading: "Șterge pagini cu Previzualizare",
        intro: "Previzualizare din iOS 26 te lasă să ștergi, să muți și să rotești pagini din miniaturi.",
        steps: [
          OPEN_IN_PREVIEW,
          "Dacă nu vezi miniaturile paginilor, apasă pe numărul de pagini.",
          "Ține apăsat pe miniatura paginii pe care vrei să o elimini.",
          "Apasă pe „Ștergeți pagina”.",
          "Ca să muți o pagină, ține apăsat pe miniatura ei până apare meniul, apoi trage-o deasupra sau dedesubtul altei pagini.",
        ],
      },
      pdfino: {
        heading: "Calea mai rapidă cu Pdfino",
        intro:
          "Șterge pagini arată toate paginile într-o grilă. Apasă pe toate paginile de care vrei să scapi, iar Pdfino îți spune câte vor fi șterse și câte rămân.",
        steps: [
          "Deschide Pdfino și intră în Șterge pagini.",
          "Alege PDF-ul.",
          "Apasă pe fiecare pagină pe care vrei să o elimini.",
          "Verifică numărul paginilor care rămân, apoi salvează PDF-ul nou.",
        ],
        points: [
          "Elimini multe pagini dintr-o trecere",
          "Extrage paginile păstrează doar paginile alese",
          "Reordonează paginile prin tragere",
          "Rotești, decupezi și înlocuiești pagini",
        ],
      },
      tips: {
        heading: "Sfaturi pentru editarea paginilor",
        items: [
          "Fă un duplicat al PDF-ului întâi, dacă s-ar putea să ai nevoie mai târziu de paginile șterse.",
          "Dacă ai nevoie doar de două pagini din cincizeci, extrage-le în loc să le ștergi pe celelalte 48.",
          "După ce elimini pagini, fișierul e adesea mai mic. Comprimă-l dacă tot e prea mare.",
          "Pdfino editează paginile, nu cuvintele de pe ele. Nu poate schimba textul existent dintr-un PDF.",
        ],
      },
      faqs: [
        {
          question: "Cum șterg o pagină dintr-un PDF pe iPhone?",
          answer:
            "Deschide PDF-ul în Previzualizare, afișează miniaturile apăsând pe numărul de pagini, ține apăsat pe pagină și apasă pe „Ștergeți pagina”.",
        },
        {
          question: "Pot șterge mai multe pagini deodată?",
          answer: "În Previzualizare elimini paginile pe rând. În Șterge pagini din Pdfino le selectezi pe toate și le elimini împreună.",
        },
        {
          question: "Cum rearanjez paginile unui PDF pe iPhone?",
          answer:
            "În Previzualizare, ține apăsat pe o miniatură și trage-o la noul loc. Reordonează paginile din Pdfino funcționează la fel și arată de unde vine fiecare pagină.",
        },
        {
          question: "Pot anula ștergerea unei pagini?",
          answer: "Pdfino salvează rezultatul ca PDF nou, așa că fișierul original își păstrează toate paginile.",
        },
      ],
      related: ["merge-pdf-iphone", "compress-pdf-iphone", "scan-document-iphone"],
    },
  ],
};
