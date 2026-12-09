import type { GuideLocaleContent } from "@/lib/guideLocales";

// Polish guides. Same facts and structure as lib/guides.ts (English), written for Polish
// searches measured with Google Suggest on 2026-12-09 ("skanowanie dokumentów iphone",
// "jak podpisać pdf na iphone", "jak zmniejszyć pdf na iphone", "jak połączyć pliki pdf iphone",
// "zdjęcie do pdf iphone", "jak wypełnić pdf", "jak zabezpieczyć pdf hasłem", "jak usunąć stronę z pdf").
// Apple's labels are quoted as Apple writes them in the Polish iPhone User Guide for iOS 26
// (Podgląd, Pliki, Notatki) and the iOS runtime strings. Pdfino's tool names come from the app's
// Localizable.xcstrings. The Files action that creates a PDF is not in Apple's Polish strings, so
// the steps describe it instead of quoting it.

const OPEN_IN_PREVIEW = "Otwórz aplikację Podgląd i otwórz swój plik PDF. Jeśli jest w aplikacji Pliki, najpierw znajdź go tam.";

export const pl: GuideLocaleContent = {
  ui: {
    guides: "Poradniki",
    eyebrow: "Poradnik dla iPhone’a",
    updated: "Zaktualizowano {date}, dla iOS 26 i nowszych",
    questions: "Pytania",
    moreGuides: "Więcej poradników PDF na iPhone’a",
    allGuides: "Wszystkie poradniki",
    readGuide: "Czytaj poradnik",
    language: "Język",
    skip: "Przejdź do głównej treści",
    menu: "Otwórz menu",
    getApp: "Pobierz aplikację",
    badgeAlt: "Pobierz z App Store",
    homeLabel: "Pdfino, strona główna",
    ctaTitle: "Miej 39 narzędzi PDF **w kieszeni.**",
    ctaLead: "Pobierasz za darmo. Bez zakładania konta.",
    footerBlurb: "Narzędzia PDF na iPhone’a i iPada. Twoje dokumenty zostają na urządzeniu.",
    legal: "Informacje prawne",
    support: "Pomoc",
    privacy: "Polityka prywatności",
    terms: "Warunki korzystania",
  },
  index: {
    title: "Poradniki PDF na iPhone: skanowanie, podpis, kompresja",
    description:
      "Poradniki krok po kroku do PDF na iPhone: skanowanie, podpisywanie, kompresja, łączenie, formularze, zdjęcia do PDF, hasło i usuwanie stron.",
    h1: "Poradniki PDF na **iPhone’a.**",
    lead: "Jasne kroki do zadań z PDF, których ludzie szukają najczęściej. Każdy poradnik pokazuje najpierw darmowy sposób wbudowany w iOS, a potem szybszy sposób z Pdfino.",
  },
  guides: [
    {
      id: "scan-document-iphone",
      slug: "skanowanie-dokumentow-iphone",
      name: "Skanowanie dokumentu do PDF",
      title: "Skanowanie dokumentów iPhone: jak zrobić PDF",
      description:
        "Skanowanie dokumentów na iPhonie do PDF w aplikacjach Notatki i Podgląd, krok po kroku. Plus szybszy sposób z filtrami, porządkowaniem stron i OCR.",
      h1: "Skanowanie dokumentów na iPhonie: jak zrobić PDF",
      summary: "Zamień papier w czysty, wielostronicowy PDF za pomocą aparatu, w Notatkach, Podglądzie lub Pdfino.",
      intro: [
        "Nie potrzebujesz skanera, żeby zamienić list, paragon albo podpisaną umowę w PDF. Aparat iPhone’a znajduje krawędzie kartki, prostuje ją i zapisuje wynik jako PDF, który możesz wysłać e-mailem albo przesłać dalej.",
        "Poniżej znajdziesz dwa wbudowane sposoby, które dostajesz z iOS 26, a potem szybszy przebieg pracy, jeśli skanujesz często i chcesz zaraz potem uporządkować, podpisać albo skompresować plik.",
      ],
      builtIn: {
        heading: "Skanuj w aplikacji Notatki",
        intro: "Notatki są na każdym iPhonie, a ich skaner zapisuje każdy skan jako PDF w notatce.",
        steps: [
          "Otwórz Notatki i utwórz nową notatkę albo otwórz tę, w której ma się znaleźć skan.",
          "Stuknij w przycisk Załączniki (spinacz), a potem w Skanuj dokumenty.",
          "Ustaw iPhone’a nad kartką. Gdy wykryje krawędzie, sam zarejestruje stronę. Aby zrobić zdjęcie samodzielnie, wyłącz automatyczne przechwytywanie i stuknij w przycisk migawki, a potem przeciągnij narożniki i stuknij w Pozostaw.",
          "Zeskanuj kolejne strony w ten sam sposób. Jeśli światło jest słabe, skorzystaj z opcji Flesz i Filtry.",
          "Stuknij w Gotowe. Skan jest zachowany w notatce jako PDF.",
          "Aby wyciągnąć PDF z Notatek, otwórz skan, stuknij w przycisk Udostępnij i wybierz Zachowaj w Plikach, Pocztę albo Wiadomości.",
        ],
      },
      alternative: {
        heading: "Skanuj w aplikacji Podgląd",
        intro:
          "Od iOS 26 iPhone ma aplikację Podgląd do plików PDF i skanuje w niej prosto do pliku PDF, a nie do notatki. To wygodne, gdy skan ma trafić do aplikacji Pliki.",
        steps: [
          "Otwórz aplikację Podgląd.",
          "Stuknij w Skanuj dokumenty.",
          "Ustaw kartkę na ekranie. Zostanie zarejestrowana automatycznie albo stuknij w Autom., aby przełączyć na Ręczny, i użyj przycisku migawki.",
          "Zeskanuj kolejne strony, jeśli trzeba, a potem stuknij w miniaturkę, aby skadrować skan, obrócić go lub poprawić kolory.",
          "Stuknij w Gotowe. Podgląd tworzy PDF, który możesz przemianować, przenieść albo udostępnić.",
        ],
      },
      pdfino: {
        heading: "Szybszy sposób z Pdfino",
        intro:
          "Pdfino używa tego samego skanera aparatu w iPhonie, a potem trzyma całą pracę w jednym miejscu: sprawdzasz strony, wybierasz wygląd i kończysz dokument bez skakania między aplikacjami.",
        steps: [
          "Otwórz Pdfino i przejdź do Skanuj PDF.",
          "Stuknij w Skanuj dokument albo zaimportuj zdjęcia, które już masz w aplikacji Zdjęcia.",
          "Sprawdź strony: obróć lub usuń dowolną stronę, dodaj kolejne i zastosuj jeden z czterech filtrów (Oryginał, Czarno-białe, Popraw lub Wysoki kontrast) do wszystkich stron naraz.",
          "Utwórz PDF, a potem użyj szybkich akcji poniżej, żeby go skompresować, przyciąć, podpisać, dodać znak wodny, zabezpieczyć, połączyć albo wyciągnąć z niego tekst.",
        ],
        points: [
          "Cztery filtry na wyblakły papier lub cienie",
          "Ze skanu prosto do kompresji, podpisu lub zabezpieczenia",
          "OCR PDF robi z zeskanowanego tekstu tekst do przeszukiwania",
          "Przetwarzane na iPhonie, nic nie jest wysyłane",
        ],
      },
      tips: {
        heading: "Wskazówki na ostrzejszy skan",
        items: [
          "Połóż kartkę na ciemnej, płaskiej powierzchni, żeby krawędzie dobrze się odcinały.",
          "Skanuj przy równym świetle dziennym i nie rzucaj cienia na papier.",
          "Trzymaj telefon prosto nad kartką, a nie pod kątem.",
          "Jeśli chcesz później przeszukiwać lub kopiować tekst, uruchom OCR na gotowym PDF.",
          "Skan z wielu stron może być duży. Skompresuj go przed wysłaniem e-mailem.",
        ],
      },
      faqs: [
        {
          question: "Czy iPhone ma wbudowany skaner dokumentów?",
          answer:
            "Tak. Aplikacja Notatki ma go pod przyciskiem Załączniki, a potem Skanuj dokumenty. W iOS 26 aplikacja Podgląd też ma przycisk Skanuj dokumenty, który zachowuje skan jako plik PDF.",
        },
        {
          question: "Jak za darmo zeskanować dokument do PDF na iPhonie?",
          answer:
            "Użyj Notatek lub Podglądu. Obie aplikacje zapisują skany jako PDF i są w iOS. Pdfino też jest darmowe do pobrania, jeśli chcesz mieć filtry i kolejne narzędzia, takie jak kompresja i podpis, w jednym miejscu.",
        },
        {
          question: "Gdzie trafiają skany z Notatek?",
          answer:
            "Zostają w notatce jako PDF. Otwórz skan i użyj przycisku Udostępnij, żeby zachować go w Plikach albo go wysłać.",
        },
        {
          question: "Czy zeskanowany PDF może być przeszukiwalny?",
          answer:
            "Skan z aparatu to zdjęcie kartki. Żeby przeszukiwać lub kopiować jej tekst, trzeba uruchomić rozpoznawanie tekstu. W Pdfino narzędzie OCR PDF dodaje przeszukiwalną warstwę tekstu, a Wyodrębnij tekst daje sam tekst.",
        },
        {
          question: "Czy mogę zeskanować kilka stron do jednego PDF?",
          answer:
            "Tak. W Notatkach, Podglądzie i Pdfino skanujesz stronę po stronie, zanim stukniesz w Gotowe, a wszystkie trafiają do jednego PDF.",
        },
      ],
      related: ["photo-to-pdf-iphone", "compress-pdf-iphone", "sign-pdf-iphone"],
    },
    {
      id: "sign-pdf-iphone",
      slug: "podpisac-pdf-iphone",
      name: "Podpisywanie PDF",
      title: "Jak podpisać PDF na iPhone: darmowy sposób z iOS",
      description:
        "Jak podpisać PDF na iPhone za darmo, za pomocą Oznaczeń w Podglądzie lub Plikach, krok po kroku. Plus szybszy sposób na zapisane podpisy.",
      h1: "Jak podpisać PDF na iPhonie",
      summary: "Dodaj odręczny podpis do dowolnego PDF za pomocą Oznaczeń albo miej zapisane podpisy pod ręką w Pdfino.",
      intro: [
        "Ktoś przysłał ci PDF do podpisania, a drukarki nie ma w pobliżu. Dobra wiadomość: iPhone może nanieść twój odręczny podpis na dokument w niecałą minutę, a ty od razu odeślesz plik.",
        "Oto darmowy sposób wbudowany w iOS, a po nim szybszy schemat, jeśli podpisujesz dokumenty często.",
      ],
      builtIn: {
        heading: "Podpisz za pomocą Oznaczeń (wbudowane w iOS)",
        intro:
          "Oznaczenia są dostępne wszędzie tam, gdzie iOS otwiera PDF, w tym w Podglądzie, Plikach i załącznikach w Poczcie. Te kroki dotyczą Podglądu w iOS 26.",
        steps: [
          OPEN_IN_PREVIEW,
          "Stuknij w przycisk Oznaczenia, aby wyświetlić pasek narzędzi oznaczeń.",
          "Stuknij w przycisk Dodaj (plus), a potem w Dodaj podpis.",
          "Podpisz się palcem. Stuknij w Wymaż, żeby spróbować od nowa, a potem stuknij w OK.",
          "Przeciągnij podpis na linię podpisu i zmień jego wielkość, ściskając palce albo przeciągając narożniki.",
          "Stuknij w Gotowe, a potem użyj przycisku Udostępnij, aby wysłać podpisany PDF przez Pocztę, Wiadomości lub AirDrop.",
        ],
        note:
          "iOS zapamiętuje utworzone przez ciebie podpisy. Następnym razem Dodaj podpis pozwala wybrać jeden z nich, a Dodaj lub usuń podpis zarządza listą.",
      },
      pdfino: {
        heading: "Szybszy sposób z Pdfino",
        intro:
          "Podpisz PDF w Pdfino jest stworzone do dokumentów z wieloma stronami do podpisania, takich jak umowy z parafką na każdej stronie.",
        steps: [
          "Otwórz Pdfino i przejdź do Podpisz PDF.",
          "Narysuj swój podpis albo wybierz jeden z maksymalnie pięciu zapisanych podpisów.",
          "Wybierz PDF, który chcesz podpisać.",
          "Przeciągnij podpis na miejsce na podglądzie strony na żywo i wybierz, które strony go dostaną.",
          "Zapisz podpisany PDF i udostępnij go.",
        ],
        points: [
          "Do pięciu zapisanych podpisów",
          "Podpisz kilka stron naraz",
          "Podpisz zaraz po zeskanowaniu papierowego dokumentu",
          "Nic nie jest wysyłane, bez zakładania konta",
        ],
      },
      tips: {
        heading: "Wskazówki na czysty podpis",
        items: [
          "Obróć iPhone’a poziomo przed podpisaniem, żeby mieć szersze pole.",
          "Podpisuj się powoli. Równa linia bardziej przypomina twój podpis długopisem.",
          "Powiększ stronę, zanim umieścisz podpis, żeby leżał dokładnie na linii.",
          "Jeśli formularz wymaga też imienia i daty, wypełnij je najpierw, a podpisz się na końcu.",
          "Zachowaj oryginał bez podpisu, powielając plik przed podpisaniem.",
        ],
      },
      faqs: [
        {
          question: "Czy mogę podpisać PDF na iPhonie za darmo?",
          answer:
            "Tak. Oznaczenia są częścią iOS. Otwórz PDF w Podglądzie lub Plikach, stuknij w Oznaczenia, potem w przycisk Dodaj i w Dodaj podpis.",
        },
        {
          question: "Jak podpisać PDF z załącznika w e-mailu?",
          answer:
            "Otwórz załącznik w Poczcie i stuknij w przycisk Oznaczenia albo najpierw zachowaj go w Plikach. Potem dodaj podpis i odpowiedz z podpisaną kopią.",
        },
        {
          question: "Czy podpis narysowany na iPhonie jest ważny prawnie?",
          answer:
            "W wielu miejscach podpis narysowany na ekranie jest akceptowany w zwykłych umowach, ale przepisy zależą od kraju i dokumentu. W razie wątpliwości zapytaj osobę, która przysłała PDF, co akceptuje. Niektóre oficjalne formularze trzeba wydrukować i podpisać odręcznie.",
        },
        {
          question: "Czy mogę zapisać swój podpis na następny raz?",
          answer: "Tak. iOS zachowuje podpisy utworzone w Oznaczeniach. Pdfino przechowuje do pięciu własnych, gotowych do umieszczenia.",
        },
        {
          question: "Czy mogę podpisać kilka stron naraz?",
          answer:
            "W Oznaczeniach umieszczasz podpis strona po stronie. W narzędziu Podpisz PDF w Pdfino wybierasz strony do podpisania, a podpis trafia na każdą z nich.",
        },
      ],
      related: ["fill-pdf-form-iphone", "scan-document-iphone", "password-protect-pdf-iphone"],
    },
    {
      id: "compress-pdf-iphone",
      slug: "zmniejszyc-pdf-iphone",
      name: "Kompresowanie PDF",
      title: "Jak zmniejszyć PDF na iPhone (mniejszy plik)",
      description:
        "PDF za duży do wysłania e-mailem? Zmniejsz PDF na iPhone suwakiem eksportu w Podglądzie albo skompresuj kilka plików i zobacz rozmiar przed i po.",
      h1: "Jak zmniejszyć PDF na iPhonie",
      summary: "Zmniejsz PDF, który jest za duży do wysłania lub przesłania, w Podglądzie albo za pomocą pięciu poziomów jakości w Pdfino.",
      intro: [
        "Limity poczty, formularze przesyłania i komunikatory odrzucają pliki powyżej pewnego rozmiaru, a zeskanowane PDF-y są często najcięższe. Kompresja zmniejsza obrazy w środku PDF, więc plik staje się dużo mniejszy, a nadal da się go czytać.",
        "iOS 26 potrafi już zrobić prostą wersję tego w Podglądzie. Jeśli kompresujesz PDF-y regularnie albo musisz znać końcowy rozmiar przed wysłaniem, niżej jest szybszy sposób.",
      ],
      builtIn: {
        heading: "Zmniejsz rozmiar pliku w Podglądzie",
        intro: "Aplikacja Podgląd w iOS 26 ma suwak wielkości pliku w opcjach eksportu.",
        steps: [
          OPEN_IN_PREVIEW,
          "Stuknij w przycisk Menu czynności obok nazwy pliku, a potem w Eksportuj.",
          "Jako format wybierz PDF.",
          "Przesuń suwak w stronę mniejszego rozmiaru pliku.",
          "Zachowaj wyeksportowaną kopię, a potem sprawdź jej rozmiar w Plikach, zanim ją wyślesz.",
        ],
        note:
          "W starszych wersjach iOS nie ma wbudowanej opcji kompresji PDF. Najlepiej zaktualizować system do iOS 26 albo użyć aplikacji.",
      },
      pdfino: {
        heading: "Szybszy sposób z Pdfino",
        intro:
          "Kompresuj PDF to to, do czego Pdfino zostało stworzone na początku. Pokazuje prawdziwy rozmiar przed i po, więc wiesz, że plik przejdzie, zanim go wyślesz.",
        steps: [
          "Otwórz Pdfino i przejdź do Kompresuj PDF.",
          "Wybierz jeden PDF albo całą partię.",
          "Wybierz poziom jakości, od Maksymalna jakość do Ekstremalna kompresja.",
          "Skompresuj, sprawdź rozmiary przed i po, a potem udostępnij lub zapisz mniejsze pliki.",
        ],
        points: [
          "Pięć poziomów jakości",
          "Kompresja partii kilku PDF-ów",
          "Prawdziwe rozmiary plików przed i po",
          "Poproś Siri o skompresowanie PDF",
        ],
      },
      tips: {
        heading: "Wskazówki na mniejszy PDF",
        items: [
          "Zacznij od ustawienia pośredniego. Idź w mocniejszą kompresję tylko wtedy, gdy plik nadal jest za duży.",
          "Skany i PDF-y pełne zdjęć kurczą się najbardziej. PDF-y z samym tekstem są już małe.",
          "Po kompresji powiększ drobny druk, żeby sprawdzić, czy nadal jest ostry.",
          "Najpierw usuń strony, których nie potrzebujesz. Mniej stron to mniejszy plik.",
          "Zachowaj oryginał, dopóki mniejsza kopia nie dotrze tam, gdzie ma dotrzeć.",
        ],
      },
      faqs: [
        {
          question: "Czy mogę skompresować PDF na iPhonie bez aplikacji?",
          answer:
            "W iOS 26 tak. Otwórz PDF w Podglądzie, stuknij w Menu czynności, stuknij w Eksportuj, wybierz PDF i zmniejsz rozmiar pliku suwakiem.",
        },
        {
          question: "Dlaczego mój PDF jest taki duży?",
          answer:
            "Zwykle przez obrazy. Zeskanowana strona to pełne zdjęcie kartki, więc skan z dziesięciu stron niesie dziesięć zdjęć. Kompresja robi te obrazy lżejszymi.",
        },
        {
          question: "Czy kompresja PDF obniży jakość?",
          answer:
            "Mocniejsza kompresja zmiękcza obrazy. Wyważone ustawienie zwykle zachowuje czytelny tekst i mocno zmniejsza rozmiar. Sprawdź wynik, zanim go wyślesz.",
        },
        {
          question: "Czy mogę skompresować kilka PDF-ów naraz?",
          answer: "Tak, w Pdfino. Wybierz partię PDF-ów, a wszystkie zostaną skompresowane na wybranym przez ciebie poziomie jakości.",
        },
        {
          question: "Czy moje pliki są wysyłane na serwer do kompresji?",
          answer: "Nie w Podglądzie i nie w Pdfino. Oba kompresują PDF na twoim iPhonie.",
        },
      ],
      related: ["merge-pdf-iphone", "remove-pages-pdf-iphone", "scan-document-iphone"],
    },
    {
      id: "merge-pdf-iphone",
      slug: "polaczyc-pliki-pdf-iphone",
      name: "Łączenie PDF-ów",
      title: "Jak połączyć pliki PDF na iPhone krok po kroku",
      description:
        "Połącz kilka PDF-ów w jeden na iPhone w aplikacji Pliki lub Podgląd, krok po kroku. Plus szybszy sposób na łączenie w wybranej kolejności.",
      h1: "Jak połączyć pliki PDF na iPhonie",
      summary: "Połącz kilka PDF-ów w jeden plik w Plikach lub Podglądzie albo ułóż je przeciąganiem w Pdfino.",
      intro: [
        "Podania, rozliczenia kosztów i szkolne formularze często wymagają jednego PDF, a ty masz trzy albo cztery. Możesz je połączyć na iPhonie bez komputera.",
        "Oto dwa wbudowane sposoby, a potem szybszy, w którym ustawiasz kolejność przed połączeniem.",
      ],
      builtIn: {
        heading: "Połącz w aplikacji Pliki",
        intro: "Pliki mogą zamienić kilka zaznaczonych plików w jeden nowy PDF.",
        steps: [
          "Otwórz Pliki i przejdź do folderu z twoimi PDF-ami. Jeśli są rozrzucone, najpierw przenieś je do jednego folderu.",
          "Stuknij w przycisk Więcej (trzy kropki), a potem w Zaznacz.",
          "Zaznacz PDF-y w kolejności, w jakiej mają zostać połączone.",
          "Stuknij w przycisk Więcej w prawym dolnym rogu, a potem wybierz opcję, która tworzy PDF.",
          "Nowy PDF pojawi się w tym samym folderze. Zmień jego nazwę: dotknij go i przytrzymaj, a potem stuknij w Zmień nazwę.",
        ],
        note: "Pliki łączą zaznaczone pliki we własnej kolejności, więc jeśli kolejność ma znaczenie, najpierw nazwij je 1, 2, 3.",
      },
      alternative: {
        heading: "Dodaj strony z innego PDF w Podglądzie",
        intro: "W iOS 26 możesz też wstawić drugi plik do otwartego PDF w Podglądzie.",
        steps: [
          OPEN_IN_PREVIEW,
          "Jeśli nie widzisz miniaturek stron, stuknij w liczbę stron.",
          "Dotknij i przytrzymaj miniaturkę strony, po której mają się pojawić nowe strony.",
          "Stuknij we Wstaw z pliku, a potem wybierz PDF lub obrazek do dodania.",
        ],
      },
      pdfino: {
        heading: "Szybszy sposób z Pdfino",
        intro: "Połącz PDF-y pokazuje każdy plik z liczbą jego stron i pozwala przeciągnąć je w żądaną kolejność, zanim cokolwiek zostanie połączone.",
        steps: [
          "Otwórz Pdfino i przejdź do Połącz PDF-y.",
          "Dodaj co najmniej dwa PDF-y.",
          "Przeciągnij pliki we właściwą kolejność. Każdy pokazuje, ile stron wnosi.",
          "Stuknij w Połącz, a potem zapisz lub udostępnij połączony PDF.",
        ],
        points: [
          "Kolejność ustawiasz przeciąganiem",
          "Liczba stron widoczna przy każdym pliku",
          "Skompresuj połączony PDF zaraz potem",
          "Przetwarzane na iPhonie",
        ],
      },
      tips: {
        heading: "Wskazówki do łączenia",
        items: [
          "Sprawdź kolejność stron w gotowym pliku, zanim go wyślesz.",
          "Połączony PDF może być duży. Skompresuj go, jeśli e-mail lub przesyłanie go odrzuci.",
          "Przed łączeniem usuń puste lub zdublowane strony, żeby nie ciągnąć ich dalej.",
          "Nadaj połączonemu plikowi jasną nazwę, na przykład nazwę formularza i swoje nazwisko.",
        ],
      },
      faqs: [
        {
          question: "Czy mogę połączyć PDF-y na iPhonie bez aplikacji?",
          answer:
            "Tak. W Plikach zaznacz PDF-y, stuknij w przycisk Więcej i wybierz opcję, która tworzy PDF. W iOS 26 możesz też użyć Wstaw z pliku w Podglądzie.",
        },
        {
          question: "Jak ustawić kolejność łączonych PDF-ów?",
          answer:
            "W Plikach kolejność wynika z sortowania plików, więc pomaga zmiana nazw na numerowane. W Pdfino przeciągasz pliki w żądaną kolejność.",
        },
        {
          question: "Czy mogę połączyć zdjęcia i PDF-y?",
          answer:
            "Pliki potrafią utworzyć jeden PDF z mieszanki obrazów i PDF-ów, a Wstaw z pliku w Podglądzie też przyjmuje obrazy. W Pdfino zamień zdjęcia na PDF narzędziem Obrazy do PDF, a potem połącz.",
        },
        {
          question: "Czy jest limit liczby PDF-ów do połączenia?",
          answer: "Nie ma stałej liczby. Bardzo duże pliki trwają dłużej i dają większy PDF, który możesz potem skompresować.",
        },
      ],
      related: ["compress-pdf-iphone", "remove-pages-pdf-iphone", "photo-to-pdf-iphone"],
    },
    {
      id: "photo-to-pdf-iphone",
      slug: "zdjecie-do-pdf-iphone",
      name: "Zamiana zdjęcia na PDF",
      title: "Zdjęcie do PDF na iPhone: jak zamienić krok po kroku",
      description:
        "Zamień zdjęcia i obrazy w PDF na iPhone w aplikacji Pliki lub przez Drukuj, krok po kroku. Plus szybszy sposób na ułożenie wielu zdjęć w kolejności.",
      h1: "Zdjęcie do PDF na iPhonie: jak je zamienić",
      summary: "Zamień jedno zdjęcie albo cały zestaw zdjęć w PDF, w wybranej przez ciebie kolejności.",
      intro: [
        "Wiele formularzy i portali przyjmuje tylko PDF-y, a potrzebny dokument jest zdjęciem w twojej bibliotece. Zamiana zdjęcia na PDF na iPhonie to kilka stuknięć.",
        "Oto dwa wbudowane sposoby, a potem szybszy, gdy masz kilka zdjęć naraz.",
      ],
      builtIn: {
        heading: "Zamień w aplikacji Pliki",
        intro: "Pliki potrafią utworzyć PDF z obrazów, ale zdjęcia muszą się najpierw znaleźć w Plikach.",
        steps: [
          "W aplikacji Zdjęcia zaznacz zdjęcia, stuknij w przycisk Udostępnij i wybierz Zachowaj w Plikach. Wybierz folder.",
          "Otwórz Pliki i przejdź do tego folderu.",
          "Dla jednego zdjęcia dotknij go i przytrzymaj, a w menu wybierz opcję, która tworzy PDF.",
          "Dla kilku zdjęć stuknij w przycisk Więcej, stuknij w Zaznacz, zaznacz zdjęcia, a potem stuknij w przycisk Więcej u dołu i wybierz opcję, która tworzy PDF.",
          "Nowy PDF pojawi się w tym samym folderze, gotowy do zmiany nazwy i udostępnienia.",
        ],
      },
      alternative: {
        heading: "Zamień przez Drukuj",
        intro: "Podgląd wydruku można zapisać jako PDF bez drukarki.",
        steps: [
          "W aplikacji Zdjęcia zaznacz zdjęcia i stuknij w przycisk Udostępnij.",
          "Stuknij w Drukuj.",
          "W podglądzie wydruku rozsuń dwa palce na pierwszej stronie, aby otworzyć ją jako PDF.",
          "Stuknij w przycisk Udostępnij i wybierz Zachowaj w Plikach albo wyślij plik dalej.",
        ],
      },
      pdfino: {
        heading: "Szybszy sposób z Pdfino",
        intro: "Obrazy do PDF bierze zdjęcia prosto z twojej biblioteki, więc nie ma objazdu przez aplikację Pliki.",
        steps: [
          "Otwórz Pdfino i przejdź do Obrazy do PDF.",
          "Wybierz obrazy z biblioteki.",
          "Przeciągnij je w żądaną kolejność. Każdy z nich stanie się jedną stroną.",
          "Stuknij w Utwórz PDF, a potem zapisz lub udostępnij plik.",
        ],
        points: [
          "Wybierasz zdjęcia prosto z biblioteki",
          "Strony układasz przeciąganiem",
          "Działa z JPEG, PNG i HEIC",
          "Skanuj PDF też importuje zdjęcia, z filtrami",
        ],
      },
      tips: {
        heading: "Wskazówki na dobry PDF ze zdjęć",
        items: [
          "Jeśli zdjęcie przedstawia papierową kartkę, skan da bardziej płaską i czystszą stronę niż zwykłe zdjęcie.",
          "Przytnij stół i tło, zanim zamienisz zdjęcie na PDF.",
          "Dużo zdjęć daje duży PDF. Skompresuj go, zanim go prześlesz.",
          "Ułóż strony w kolejności przed zamianą. To szybsze niż zmiana kolejności potem.",
        ],
      },
      faqs: [
        {
          question: "Jak zapisać zdjęcie jako PDF na iPhonie?",
          answer:
            "Zachowaj zdjęcie w Plikach, potem dotknij go i przytrzymaj, a następnie wybierz opcję, która tworzy PDF. Możesz też użyć Drukuj z menu Udostępnij i rozsunąć palce na podglądzie, żeby dostać PDF.",
        },
        {
          question: "Czy mogę włożyć kilka zdjęć do jednego PDF?",
          answer:
            "Tak. Zaznacz je razem w Plikach i wybierz opcję, która tworzy PDF, albo wybierz wszystkie w narzędziu Obrazy do PDF w Pdfino i przeciągnij je w kolejność.",
        },
        {
          question: "Czy zamiana zdjęcia na PDF obniża jakość?",
          answer: "Nie, zdjęcie jest umieszczone w PDF takie, jakie jest. Jeśli plik potem jest za duży, skompresuj PDF.",
        },
        {
          question: "Czy mogę zamienić PDF z powrotem na obrazy?",
          answer: "Tak. Narzędzie PDF na obrazy w Pdfino eksportuje strony jako PNG lub JPEG.",
        },
      ],
      related: ["scan-document-iphone", "merge-pdf-iphone", "compress-pdf-iphone"],
    },
    {
      id: "fill-pdf-form-iphone",
      slug: "wypelnic-pdf-iphone",
      name: "Wypełnianie formularza PDF",
      title: "Jak wypełnić PDF na iPhone: formularze krok po kroku",
      description:
        "Jak wypełnić formularz PDF na iPhone w Podglądzie z funkcją Wypełnianie, krok po kroku, i co zrobić, gdy w formularzu PDF nie da się pisać.",
      h1: "Jak wypełnić PDF na iPhonie",
      summary: "Wpisuj dane w formularzach PDF za pomocą funkcji Wypełnianie i napraw formularze, w których nie da się pisać.",
      intro: [
        "Formularz PDF przychodzi e-mailem i musisz odesłać go wypełnionego jeszcze dziś. Na iPhonie możesz w nim pisać, podpisać go i odesłać bez drukowania czegokolwiek.",
        "Są dwa rodzaje formularzy PDF. Formularze do wypełnienia mają prawdziwe pola, w które możesz stuknąć. Formularze płaskie to tylko obraz formularza, więc pola tekstowe układasz na wierzchu. Oba przypadki opisujemy niżej.",
      ],
      builtIn: {
        heading: "Wypełnij formularz w Podglądzie z funkcją Wypełnianie",
        intro: "W iOS 26 Podgląd wypełnia formularze i może podpowiadać twoje dane z wizytówki.",
        steps: [
          OPEN_IN_PREVIEW,
          "Stuknij w przycisk Wypełnianie formularza.",
          "Stuknij w pole i pisz albo stuknij w podpowiedź funkcji Wypełnianie nad klawiaturą. Funkcja Wypełnianie używa twojej wizytówki Moja wizytówka w aplikacji Kontakty.",
          "Gdy w polu nie da się pisać, stuknij w przycisk Dodaj, wybierz Dodaj pole tekstowe i przeciągnij pole na miejsce.",
          "Aby się podpisać, stuknij w przycisk Dodaj i wybierz Dodaj podpis.",
          "Stuknij w OK, a potem udostępnij wypełniony PDF.",
        ],
        note: "Najpierw uzupełnij własną wizytówkę Moja wizytówka w Kontaktach. Wypełnianie może wtedy wstawić twoje imię, adres, telefon i e-mail we właściwe pola.",
      },
      pdfino: {
        heading: "Szybszy sposób z Pdfino",
        intro:
          "Wypełnij formularze w Pdfino znajduje wszystkie pola do wypełnienia w PDF i liczy, co jest już wypełnione, więc nic nie umknie w długim formularzu.",
        steps: [
          "Otwórz Pdfino i przejdź do Wypełnij formularze.",
          "Wybierz formularz PDF. Pdfino poda, ile pól znalazło.",
          "Wypełniaj pola na samej stronie i patrz, jak rośnie licznik wypełnionych.",
          "Zapisz formularz, a potem podpisz go narzędziem Podpisz PDF albo zablokuj narzędziem Zabezpiecz PDF.",
        ],
        points: [
          "Znajduje każde pole do wypełnienia",
          "Pokazuje, ile pól jest wypełnionych",
          "Spłaszcz PDF utrwala odpowiedzi na miejscu",
          "Podpis i zabezpieczenie w tej samej aplikacji",
        ],
      },
      tips: {
        heading: "Jeśli nie możesz wypełnić formularza PDF na iPhonie",
        items: [
          "Formularz jest prawdopodobnie płaski, bez prawdziwych pól. Użyj Dodaj pole tekstowe w Oznaczeniach lub Podglądzie i umieść tekst na liniach. Pdfino powie ci, gdy nie znajdzie pól formularza.",
          "Formularz jest zablokowany. Jeśli PDF prosi o hasło albo blokuje edycję, potrzebujesz hasła od osoby, która go przysłała. Odblokuj PDF w Pdfino usuwa je po wpisaniu tego hasła.",
          "Formularz otworzył się w przeglądarce, która tylko go wyświetla, na przykład w podglądzie w sieci. Najpierw zachowaj go w Plikach, a potem otwórz w Podglądzie.",
          "Wpisane odpowiedzi znikają w innej aplikacji. Spłaszcz PDF przed wysłaniem, żeby każdy czytnik pokazywał te same odpowiedzi.",
        ],
      },
      faqs: [
        {
          question: "Dlaczego nie mogę wypełnić formularza PDF na iPhonie?",
          answer:
            "Zwykle formularz nie ma pól do wypełnienia, więc nie ma w co stuknąć. Zamiast tego dodaj pola tekstowe na wierzchu przez Dodaj pole tekstowe. Jeśli PDF jest zabezpieczony hasłem, najpierw potrzebujesz hasła.",
        },
        {
          question: "Skąd wiem, czy formularz PDF da się wypełnić?",
          answer:
            "Stuknij w puste pole. Jeśli pojawi się kursor i otworzy się klawiatura, formularz da się wypełnić. Narzędzie Wypełnij formularze w Pdfino też poda, ile pól znalazło.",
        },
        {
          question: "Czy funkcja Wypełnianie może wypełnić formularze PDF na iPhonie?",
          answer: "Tak. Stuknij w przycisk Wypełnianie formularza, stuknij w pole i wybierz podpowiedź. Funkcja używa danych z twojej wizytówki Moja wizytówka w Kontaktach.",
        },
        {
          question: "Czy mogę podpisać formularz po wypełnieniu?",
          answer: "Tak. Użyj przycisku Dodaj i Dodaj podpis w Podglądzie lub Oznaczeniach albo narzędzia Podpisz PDF w Pdfino.",
        },
        {
          question: "Czy Pdfino może zmienić tekst, który jest już wydrukowany w PDF?",
          answer:
            "Nie. Pdfino wypełnia pola formularzy, dodaje adnotacje, podpisy i znaki wodne, ale nie edytuje istniejącego tekstu w PDF.",
        },
      ],
      related: ["sign-pdf-iphone", "password-protect-pdf-iphone", "scan-document-iphone"],
    },
    {
      id: "password-protect-pdf-iphone",
      slug: "zabezpieczyc-pdf-haslem-iphone",
      name: "Zabezpieczanie PDF hasłem",
      title: "Jak zabezpieczyć PDF hasłem na iPhone",
      description:
        "Zablokuj PDF hasłem na iPhone w Podglądzie, krok po kroku. Plus jak usunąć hasło, które znasz, i jak ustawić, co inni mogą robić z plikiem.",
      h1: "Jak zabezpieczyć PDF hasłem na iPhonie",
      summary: "Zablokuj PDF hasłem, zanim go udostępnisz, i odblokuj go, gdy znasz hasło.",
      intro: [
        "Wyciągi bankowe, umowy i skany dowodów nie powinny podróżować jako otwarte pliki. Hasło na PDF sprawia, że otworzą go tylko osoby, którym je podasz.",
        "W iOS 26 Podgląd potrafi zablokować PDF. Niżej są te kroki oraz sposób na usunięcie hasła, które znasz.",
      ],
      builtIn: {
        heading: "Zablokuj PDF w Podglądzie",
        intro: "Podgląd w iOS 26 ma opcję Zablokuj dla plików PDF.",
        steps: [
          OPEN_IN_PREVIEW,
          "Aby zachować też kopię otwartą, najpierw stuknij w przycisk Menu czynności i stuknij w Powiel.",
          "Stuknij w przycisk Menu czynności obok nazwy pliku, a potem w Zablokuj.",
          "Włącz Wymagaj hasła i wpisz to samo hasło w polach Hasło i Potwierdź.",
          "Stuknij w Gotowe. Od teraz PDF będzie pytał o hasło za każdym razem, gdy zostanie otwarty.",
        ],
        note: "Wyślij hasło innym kanałem niż plik, na przykład PDF e-mailem, a hasło SMS-em.",
      },
      pdfino: {
        heading: "Szybszy sposób z Pdfino",
        intro: "Zabezpiecz PDF dodaje hasło na jednym ekranie, a Odblokuj PDF zdejmuje je z powrotem, gdy je znasz.",
        steps: [
          "Otwórz Pdfino i przejdź do Zabezpiecz PDF.",
          "Wybierz PDF.",
          "Wpisz hasło. Wskaźnik siły powie ci, jeśli jest słabe.",
          "Zapisz zabezpieczony PDF i udostępnij go.",
        ],
        points: [
          "Wskaźnik siły hasła",
          "Odblokuj PDF usuwa hasło, które znasz",
          "Ustaw uprawnienia ogranicza drukowanie i kopiowanie",
          "Usuń metadane przed udostępnieniem",
        ],
      },
      tips: {
        heading: "Wskazówki na bezpieczne hasło do PDF",
        items: [
          "Użyj długiego hasła, na przykład z trzech lub czterech losowych słów.",
          "Zapisz hasło w menedżerze haseł. Zapomnianego hasła do PDF nie da się odzyskać.",
          "Nigdy nie wysyłaj hasła w tym samym e-mailu co plik.",
          "Aby usunąć hasło, otwórz PDF tym hasłem, a potem użyj Odblokuj PDF w Pdfino. Żadne narzędzie nie powinno obiecywać złamania hasła, którego nie znasz.",
        ],
      },
      faqs: [
        {
          question: "Czy mogę zabezpieczyć PDF hasłem na iPhonie za darmo?",
          answer: "Tak, w iOS 26. Otwórz PDF w Podglądzie, stuknij w Menu czynności, stuknij w Zablokuj, włącz Wymagaj hasła i wpisz hasło.",
        },
        {
          question: "Jak usunąć hasło z PDF na iPhonie?",
          answer:
            "Potrzebujesz obecnego hasła. W Pdfino otwórz Odblokuj PDF, wybierz plik i wpisz hasło, aby zapisać odblokowaną kopię. Pdfino nie otworzy PDF, którego hasła nie znasz.",
        },
        {
          question: "Czy hasło zadziała też na komputerze?",
          answer: "Tak. Hasło jest zapisane w samym PDF, więc każdy czytnik PDF o nie zapyta.",
        },
        {
          question: "Czy mogę zablokować innym drukowanie lub kopiowanie mojego PDF?",
          answer: "Narzędzie Ustaw uprawnienia w Pdfino ustawia takie ograniczenia. Pamiętaj, że niektóre czytniki ich nie przestrzegają.",
        },
      ],
      related: ["sign-pdf-iphone", "fill-pdf-form-iphone", "compress-pdf-iphone"],
    },
    {
      id: "remove-pages-pdf-iphone",
      slug: "usunac-strone-z-pdf-iphone",
      name: "Usuwanie stron z PDF",
      title: "Jak usunąć stronę z PDF na iPhone",
      description:
        "Usuwaj i zmieniaj kolejność stron w PDF na iPhone w Podglądzie, krok po kroku. Plus szybszy sposób na usunięcie wielu stron naraz.",
      h1: "Jak usunąć stronę z PDF na iPhonie",
      summary: "Usuwaj, przestawiaj albo zostaw tylko te strony, których potrzebujesz, w Podglądzie lub Pdfino.",
      intro: [
        "Pusta strona ze skanera, okładka, której nikt nie potrzebuje, strona w złym miejscu. Wszystko to naprawisz na iPhonie, nie ruszając reszty dokumentu.",
        "Oto wbudowany sposób w Podglądzie, a potem szybszy, gdy stron do usunięcia jest dużo.",
      ],
      builtIn: {
        heading: "Usuń strony w Podglądzie",
        intro: "Podgląd w iOS 26 pozwala usuwać, przenosić i obracać strony z poziomu miniaturek.",
        steps: [
          OPEN_IN_PREVIEW,
          "Jeśli nie widzisz miniaturek stron, stuknij w liczbę stron.",
          "Dotknij i przytrzymaj miniaturkę strony, którą chcesz usunąć.",
          "Stuknij w Usuń stronę.",
          "Aby zamiast tego przenieść stronę, dotknij i przytrzymaj jej miniaturkę, aż wyświetli się menu, a potem przeciągnij ją powyżej lub poniżej innej strony.",
        ],
      },
      pdfino: {
        heading: "Szybszy sposób z Pdfino",
        intro:
          "Usuń strony pokazuje każdą stronę w siatce. Stuknij we wszystkie strony, których nie chcesz, a Pdfino powie, ile zostanie usuniętych i ile pozostanie.",
        steps: [
          "Otwórz Pdfino i przejdź do Usuń strony.",
          "Wybierz PDF.",
          "Stuknij w każdą stronę, którą chcesz usunąć.",
          "Sprawdź liczbę stron, które pozostaną, a potem zapisz nowy PDF.",
        ],
        points: [
          "Usuwasz wiele stron za jednym razem",
          "Wyodrębnij strony zachowuje tylko wybrane strony",
          "Zmień kolejność stron przeciąganiem",
          "Możesz też obracać, przycinać i zamieniać strony",
        ],
      },
      tips: {
        heading: "Wskazówki do edycji stron",
        items: [
          "Najpierw powiel PDF, jeśli usunięte strony mogą ci się jeszcze przydać.",
          "Jeśli z pięćdziesięciu stron potrzebujesz tylko dwóch, wyodrębnij je zamiast usuwać pozostałe 48.",
          "Po usunięciu stron plik jest często mniejszy. Skompresuj go, jeśli nadal jest za duży.",
          "Pdfino edytuje strony, a nie słowa na nich. Nie zmieni istniejącego tekstu w PDF.",
        ],
      },
      faqs: [
        {
          question: "Jak usunąć stronę z PDF na iPhonie?",
          answer:
            "Otwórz PDF w Podglądzie, wyświetl miniaturki, stukając w liczbę stron, dotknij strony i przytrzymaj ją, a potem stuknij w Usuń stronę.",
        },
        {
          question: "Czy mogę usunąć kilka stron naraz?",
          answer: "W Podglądzie usuwasz strony jedna po drugiej. W narzędziu Usuń strony w Pdfino zaznaczasz wszystkie i usuwasz je razem.",
        },
        {
          question: "Jak zmienić kolejność stron PDF na iPhonie?",
          answer:
            "W Podglądzie dotknij miniaturki, przytrzymaj ją i przeciągnij na nowe miejsce. Zmień kolejność stron w Pdfino działa tak samo i pokazuje, skąd pochodzi każda strona.",
        },
        {
          question: "Czy mogę cofnąć usunięcie strony?",
          answer: "Pdfino zapisuje wynik jako nowy PDF, więc twój oryginalny plik zachowuje każdą stronę.",
        },
      ],
      related: ["merge-pdf-iphone", "compress-pdf-iphone", "scan-document-iphone"],
    },
  ],
};
