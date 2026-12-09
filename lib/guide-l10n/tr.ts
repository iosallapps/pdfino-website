import type { GuideLocaleContent } from "@/lib/guideLocales";

// Turkish guides. Same facts and structure as lib/guides.ts (English), written for Turkish
// searches measured with Google Suggest on 2026-12-09 ("iphone belge tarama", "iphone pdf imzalama",
// "iphone pdf sıkıştırma", "iphone pdf birleştirme", "iphone fotoğrafı pdf yapma",
// "iphone pdf doldurma", "pdf şifre koyma", "iphone pdf sayfa silme").
// Register: "siz", as in Apple's Turkish iPhone User Guide. Apple's labels are written the way
// Apple writes them in that guide for iOS 26 (Önizleme, Dosyalar, Notlar), with the Turkish suffix
// after an apostrophe and no quotation marks. Pdfino's tool names come from the app's
// Localizable.xcstrings and are never inflected (the sentences use "... aracı"). The Files action
// that creates a PDF is not in Apple's Turkish strings, so the steps describe it.

const OPEN_IN_PREVIEW = "Önizleme uygulamasını açın ve PDF’inizi açın. Dosyalar’daysa önce orada bulun.";

export const tr: GuideLocaleContent = {
  ui: {
    guides: "Rehberler",
    eyebrow: "iPhone rehberi",
    updated: "{date} tarihinde güncellendi, iOS 26 ve sonrası için",
    questions: "Sorular",
    moreGuides: "Diğer iPhone PDF rehberleri",
    allGuides: "Tüm rehberler",
    readGuide: "Rehberi oku",
    language: "Dil",
    skip: "Ana içeriğe geç",
    menu: "Menüyü aç",
    getApp: "Uygulamayı indir",
    badgeAlt: "App Store’dan indirin",
    homeLabel: "Pdfino, ana sayfa",
    ctaTitle: "39 PDF aracı **cebinizde.**",
    ctaLead: "İndirmesi ücretsiz. Hesap açmanız gerekmez.",
    footerBlurb: "iPhone ve iPad için PDF araçları. Belgeleriniz cihazınızda kalır.",
    legal: "Yasal",
    support: "Destek",
    privacy: "Gizlilik Politikası",
    terms: "Kullanım Şartları",
  },
  index: {
    title: "iPhone PDF rehberleri: tarama, imza, sıkıştırma",
    description:
      "iPhone’da PDF için adım adım rehberler: belge tarama, imzalama, sıkıştırma, birleştirme, form doldurma, fotoğraftan PDF, parola ve sayfa silme.",
    h1: "iPhone için **PDF rehberleri.**",
    lead: "En çok aranan PDF işleri için net adımlar. Her rehber önce iOS’un içindeki ücretsiz yolu, sonra Pdfino ile daha hızlı yolu gösterir.",
  },
  guides: [
    {
      id: "scan-document-iphone",
      slug: "iphone-belge-tarama",
      name: "Belgeyi PDF olarak tarama",
      title: "iPhone belge tarama: PDF olarak nasıl yapılır",
      description:
        "iPhone belge tarama ve PDF yapma: Notlar ve Önizleme uygulamalarıyla adım adım. Ayrıca filtreler, sayfa düzenleme ve OCR ile daha hızlı bir yol.",
      h1: "iPhone’da belge tarama: belgeyi PDF olarak kaydetme",
      summary: "Kamerayla kâğıdı temiz, çok sayfalı bir PDF’e çevirin: Notlar, Önizleme veya Pdfino ile.",
      intro: [
        "Bir mektubu, fişi veya imzalı sözleşmeyi PDF’e çevirmek için tarayıcıya ihtiyacınız yok. iPhone kameranız sayfanın kenarlarını bulur, görüntüyü düzeltir ve sonucu e-postayla gönderebileceğiniz ya da yükleyebileceğiniz bir PDF olarak kaydeder.",
        "Aşağıda iOS 26 ile gelen iki yerleşik yöntemi, ardından sık tarama yapıyorsanız ve dosyayı hemen temizlemek, imzalamak veya sıkıştırmak istiyorsanız daha hızlı bir akışı bulacaksınız.",
      ],
      builtIn: {
        heading: "Notlar uygulamasıyla tarayın",
        intro: "Notlar her iPhone’da vardır ve tarayıcısı her taramayı bir notun içine PDF olarak kaydeder.",
        steps: [
          "Notlar’ı açın ve yeni bir not başlatın ya da taramanın gideceği notu açın.",
          "İlişikler düğmesine (ataç) dokunun, sonra Belgeleri Tara’ya dokunun.",
          "iPhone’unuzu sayfanın üzerinde tutun. Sayfa kenarlarını bulduğunda sayfayı kendisi yakalar. Fotoğrafı kendiniz çekmek için otomatik yakalamayı kapatın ve deklanşör düğmesine dokunun, sonra köşeleri sürükleyin ve Tut’a dokunun.",
          "Sonraki sayfaları aynı şekilde tarayın. Işık yetersizse Flaş ve Filtreler seçeneklerini kullanın.",
          "Bitti’ye dokunun. Tarama nota PDF olarak kaydedilir.",
          "PDF’i Notlar’dan çıkarmak için taramayı açın, Paylaş düğmesine dokunun ve Dosyalar’a Kaydet’i, Mail’i veya Mesajlar’ı seçin.",
        ],
      },
      alternative: {
        heading: "Önizleme uygulamasıyla tarayın",
        intro:
          "iOS 26’dan beri iPhone’da PDF’ler için bir Önizleme uygulaması var ve bu uygulama bir nota değil, doğrudan bir PDF dosyasına tarar. Taramanın Dosyalar’a gitmesi gerektiğinde işe yarar.",
        steps: [
          "Önizleme uygulamasını açın.",
          "Belgeleri Tara’ya dokunun.",
          "Sayfayı ekranda konumlandırın. Sayfa otomatik yakalanır ya da Otomatik’e dokunarak Elle’ye geçin ve deklanşör düğmesini kullanın.",
          "Gerekirse daha fazla sayfa tarayın, sonra kırpmak, döndürmek veya renkleri ayarlamak için bir küçük resme dokunun.",
          "Bitti’ye dokunun. Önizleme PDF’i oluşturur; adını değiştirebilir, taşıyabilir veya paylaşabilirsiniz.",
        ],
      },
      pdfino: {
        heading: "Pdfino ile daha hızlı yol",
        intro:
          "Pdfino aynı iPhone kamera tarayıcısını kullanır, sonra tüm işi tek yerde tutar: sayfaları gözden geçirin, bir görünüm seçin ve uygulamalar arasında gidip gelmeden belgeyi bitirin.",
        steps: [
          "Pdfino’yu açın ve PDF Tara aracına gidin.",
          "Belge Tara’ya dokunun ya da Fotoğraflar’dan önceden çektiğiniz resimleri içe aktarın.",
          "Sayfaları gözden geçirin: herhangi bir sayfayı döndürün veya silin, sayfa ekleyin ve dört filtreden birini (Orijinal, S/B, İyileştir veya Yüksek Kontrast) tüm sayfalara birden uygulayın.",
          "PDF’i oluşturun, sonra alttaki hızlı eylemlerle sıkıştırın, kırpın, imzalayın, filigran ekleyin, koruyun, birleştirin veya içindeki metni çıkarın.",
        ],
        points: [
          "Soluk veya gölgeli kâğıt için dört filtre",
          "Taramadan doğrudan sıkıştırmaya, imzaya veya korumaya",
          "PDF'ye OCR Uygula, taranmış metni aranabilir yapar",
          "iPhone’unuzda işlenir, hiçbir şey yüklenmez",
        ],
      },
      tips: {
        heading: "Daha net bir tarama için ipuçları",
        items: [
          "Kenarlar belirgin olsun diye sayfayı koyu renkli, düz bir yüzeye koyun.",
          "Eşit gün ışığında tarayın ve kâğıdın üzerine kendi gölgenizi düşürmeyin.",
          "Telefonu sayfanın tam üstünde, açılı değil düz tutun.",
          "Sonradan aramak veya kopyalamak istediğiniz metin için bitmiş PDF’e OCR uygulayın.",
          "Çok sayfalı bir tarama büyük olabilir. E-postayla göndermeden önce sıkıştırın.",
        ],
      },
      faqs: [
        {
          question: "iPhone’da yerleşik bir belge tarayıcı var mı?",
          answer:
            "Evet. Notlar uygulamasında İlişikler düğmesinin altında, ardından Belgeleri Tara’da bir tarayıcı var. iOS 26’da Önizleme uygulamasında da taramayı PDF dosyası olarak kaydeden bir Belgeleri Tara düğmesi bulunur.",
        },
        {
          question: "iPhone’da belgeyi ücretsiz nasıl PDF olarak tarayabilirim?",
          answer:
            "Notlar’ı veya Önizleme’yi kullanın. İkisi de taramaları PDF olarak kaydeder ve iOS ile birlikte gelir. Filtreleri ve sıkıştırma ile imza gibi sonraki araçları aynı yerde istiyorsanız Pdfino’nun indirmesi de ücretsizdir.",
        },
        {
          question: "Notlar’daki taramalar nereye gider?",
          answer:
            "PDF olarak notun içinde kalırlar. Taramayı açın ve Dosyalar’a kaydetmek ya da göndermek için Paylaş düğmesini kullanın.",
        },
        {
          question: "Taranmış bir PDF’i aranabilir yapabilir miyim?",
          answer:
            "Kamerayla yapılan tarama sayfanın bir resmidir. Metnini aramak veya kopyalamak için metin tanıma uygulamanız gerekir. Pdfino’da PDF'ye OCR Uygula aracı aranabilir bir metin katmanı ekler, Metin Çıkar ise metnin kendisini verir.",
        },
        {
          question: "Birkaç sayfayı tek bir PDF’e tarayabilir miyim?",
          answer:
            "Evet. Notlar’da, Önizleme’de ve Pdfino’da Bitti’ye dokunmadan önce sayfa sayfa taramaya devam edersiniz ve hepsi tek bir PDF’te toplanır.",
        },
      ],
      related: ["photo-to-pdf-iphone", "compress-pdf-iphone", "sign-pdf-iphone"],
    },
    {
      id: "sign-pdf-iphone",
      slug: "iphone-pdf-imzalama",
      name: "PDF imzalama",
      title: "iPhone PDF imzalama: ücretsiz, yerleşik yöntem",
      description:
        "iPhone PDF imzalama ücretsiz: Önizleme veya Dosyalar’daki İşaretle ile adım adım. Ayrıca kayıtlı imzaları herhangi bir sayfaya koymanın daha hızlı yolu.",
      h1: "iPhone’da PDF imzalama",
      summary: "İşaretle ile herhangi bir PDF’e el yazısı imzanızı ekleyin ya da Pdfino’da kayıtlı imzalarınızı hazır tutun.",
      intro: [
        "Birisi size imzalamanız için bir PDF gönderdi ve yakınlarda yazıcı yok. İyi haber: iPhone’unuz el yazısı imzanızı belgeye bir dakikadan kısa sürede koyabilir ve belgeyi hemen geri gönderebilirsiniz.",
        "İşte iOS’a yerleşik ücretsiz yol, ardından sık sık belge imzalıyorsanız daha hızlı bir düzen.",
      ],
      builtIn: {
        heading: "İşaretle ile imzalayın (iOS’a yerleşik)",
        intro:
          "İşaretle, iOS’un bir PDF’i açtığı her yerde (Önizleme, Dosyalar ve Mail ekleri dahil) kullanılabilir. Bu adımlar iOS 26’daki Önizleme’yi kullanır.",
        steps: [
          OPEN_IN_PREVIEW,
          "İşaretle araç çubuğunu göstermek için İşaretle düğmesine dokunun.",
          "Ekle düğmesine (artı) dokunun, sonra İmza Ekle’ye dokunun.",
          "Parmağınızla imzanızı atın. Yeniden denemek için Sil’e dokunun, sonra Bitti’ye dokunun.",
          "İmzayı imza satırına sürükleyin ve boyutunu iki parmağınızla büyütüp küçülterek ya da köşelerinden sürükleyerek ayarlayın.",
          "Bitti’ye dokunun, sonra imzalı PDF’i Mail, Mesajlar veya AirDrop ile göndermek için Paylaş düğmesini kullanın.",
        ],
        note:
          "iOS oluşturduğunuz imzaları hatırlar. Bir sonraki sefer İmza Ekle bunlardan birini seçmenizi sağlar, İmza Ekle veya İmzayı Sil ise listeyi yönetir.",
      },
      pdfino: {
        heading: "Pdfino ile daha hızlı yol",
        intro:
          "Pdfino’daki PDF'yi E-İmzala aracı, her sayfaya paraf atılan sözleşmeler gibi imzalanacak birçok sayfası olan belgeler için hazırlandı.",
        steps: [
          "Pdfino’yu açın ve PDF'yi E-İmzala aracına gidin.",
          "İmzanızı çizin ya da kayıtlı beş imzanızdan birini seçin.",
          "İmzalamak istediğiniz PDF’i seçin.",
          "İmzayı sayfanın canlı önizlemesinde yerine sürükleyin ve hangi sayfalara konacağını seçin.",
          "İmzalı PDF’i kaydedin ve paylaşın.",
        ],
        points: [
          "Beşe kadar kayıtlı imza",
          "Birkaç sayfayı tek seferde imzalama",
          "Kâğıt belgeyi taradıktan hemen sonra imzalama",
          "Hiçbir şey yüklenmez, hesap açmak gerekmez",
        ],
      },
      tips: {
        heading: "Temiz bir imza için ipuçları",
        items: [
          "Daha geniş bir alan için imzalamadan önce iPhone’u yan çevirin.",
          "Yavaş imzalayın. Düzgün bir çizgi, kalemle attığınız imzaya daha çok benzer.",
          "İmzayı koymadan önce sayfayı yakınlaştırın ki tam satırın üstüne otursun.",
          "Formda adınız ve tarih de isteniyorsa önce onları doldurun, imzayı en son atın.",
          "İmzalamadan önce çoğaltarak imzasız asıl dosyayı saklayın.",
        ],
      },
      faqs: [
        {
          question: "iPhone’da PDF’i ücretsiz imzalayabilir miyim?",
          answer:
            "Evet. İşaretle iOS’un bir parçasıdır. PDF’i Önizleme’de veya Dosyalar’da açın, İşaretle’ye, sonra Ekle düğmesine ve İmza Ekle’ye dokunun.",
        },
        {
          question: "E-postadaki bir PDF ekini nasıl imzalarım?",
          answer:
            "Eki Mail’de açın ve İşaretle düğmesine dokunun ya da önce Dosyalar’a kaydedin. Sonra imzanızı ekleyin ve imzalı kopyayla yanıtlayın.",
        },
        {
          question: "iPhone’da çizilen bir imza yasal olarak geçerli mi?",
          answer:
            "Birçok yerde çizilmiş bir imza günlük anlaşmalar için kabul edilir, ancak kurallar ülkeye ve belgeye göre değişir. Emin değilseniz PDF’i size gönderen kişiye neyi kabul ettiğini sorun. Bazı resmî formlar yazdırılıp elle imzalanmalıdır.",
        },
        {
          question: "İmzamı bir sonraki sefer için kaydedebilir miyim?",
          answer: "Evet. iOS, İşaretle’de oluşturduğunuz imzaları saklar. Pdfino da kendi beş imzanızı yerleştirmeye hazır tutar.",
        },
        {
          question: "Birden fazla sayfayı aynı anda imzalayabilir miyim?",
          answer:
            "İşaretle ile imzayı sayfa sayfa yerleştirirsiniz. Pdfino’daki PDF'yi E-İmzala aracında imzalanacak sayfaları seçersiniz ve imza her birine konur.",
        },
      ],
      related: ["fill-pdf-form-iphone", "scan-document-iphone", "password-protect-pdf-iphone"],
    },
    {
      id: "compress-pdf-iphone",
      slug: "iphone-pdf-sikistirma",
      name: "PDF sıkıştırma",
      title: "iPhone PDF sıkıştırma: dosya boyutunu küçültün",
      description:
        "PDF e-postaya sığmıyor mu? iPhone’da PDF boyutunu Önizleme’deki dışa aktarma sürgüsüyle küçültün ya da toplu sıkıştırıp öncesi ve sonrası boyutu görün.",
      h1: "iPhone’da PDF sıkıştırma",
      summary: "E-postayla göndermek veya yüklemek için fazla büyük bir PDF’i Önizleme ile ya da Pdfino’daki beş kalite seviyesiyle küçültün.",
      intro: [
        "E-posta sınırları, yükleme formları ve mesajlaşma uygulamaları belli bir boyutun üstündeki dosyaları reddeder ve taranmış PDF’ler çoğu zaman en ağır olanlardır. Sıkıştırma PDF’in içindeki resimleri küçültür, böylece dosya okunabilir kalırken çok daha küçülür.",
        "iOS 26 artık bunun temel bir sürümünü Önizleme’de yapabiliyor. PDF’leri düzenli sıkıştırıyorsanız ya da göndermeden önce son boyutu bilmeniz gerekiyorsa aşağıda daha hızlı bir yol var.",
      ],
      builtIn: {
        heading: "Önizleme ile dosya boyutunu küçültün",
        intro: "iOS 26’daki Önizleme uygulamasının dışa aktarma seçeneklerinde bir boyut sürgüsü vardır.",
        steps: [
          OPEN_IN_PREVIEW,
          "Dosya adının yanındaki Eylemler Menüsü düğmesine, sonra Dışa Aktar’a dokunun.",
          "Biçim olarak PDF’i seçin.",
          "Sürgüyü daha küçük bir dosya boyutuna doğru kaydırın.",
          "Dışa aktarılan kopyayı kaydedin, sonra göndermeden önce boyutunu Dosyalar’da kontrol edin.",
        ],
        note:
          "Eski iOS sürümlerinde PDF’ler için yerleşik bir sıkıştırma seçeneği yoktur. iOS 26’ya güncellemek ya da bir uygulama kullanmak gerekir.",
      },
      pdfino: {
        heading: "Pdfino ile daha hızlı yol",
        intro:
          "PDF Sıkıştır, Pdfino’nun ilk başta yapıldığı iştir. Öncesi ve sonrasındaki gerçek boyutu gösterir, böylece göndermeden önce dosyanın sığacağını bilirsiniz.",
        steps: [
          "Pdfino’yu açın ve PDF Sıkıştır aracına gidin.",
          "Tek bir PDF veya bir toplu seçim yapın.",
          "Maksimum Kalite’den Aşırı Sıkıştırma’ya kadar bir kalite seviyesi seçin.",
          "Sıkıştırın, öncesi ve sonrası boyutlarını kontrol edin, sonra küçülen dosyaları paylaşın veya kaydedin.",
        ],
        points: [
          "Beş kalite seviyesi",
          "Birkaç PDF’i toplu sıkıştırma",
          "Gerçek öncesi ve sonrası dosya boyutları",
          "Siri’den PDF sıkıştırmasını isteyin",
        ],
      },
      tips: {
        heading: "Daha küçük bir PDF için ipuçları",
        items: [
          "Orta bir ayarla başlayın. Dosya hâlâ büyükse daha güçlü bir ayara geçin.",
          "Taramalar ve fotoğraf ağırlıklı PDF’ler en çok küçülür. Yalnızca metin içeren PDF’ler zaten küçüktür.",
          "Sıkıştırdıktan sonra ince yazıları yakınlaştırıp hâlâ net olduklarından emin olun.",
          "Önce ihtiyacınız olmayan sayfaları çıkarın. Daha az sayfa daha küçük dosya demektir.",
          "Küçük kopya gitmesi gereken yere ulaşana kadar asıl dosyayı saklayın.",
        ],
      },
      faqs: [
        {
          question: "iPhone’da uygulama olmadan PDF sıkıştırabilir miyim?",
          answer:
            "iOS 26’da evet. PDF’i Önizleme’de açın, Eylemler menüsüne, sonra Dışa Aktar’a dokunun, PDF’i seçin ve dosya boyutunu küçültmek için sürgüyü kullanın.",
        },
        {
          question: "PDF’im neden bu kadar büyük?",
          answer:
            "Genellikle resimler yüzünden. Taranmış bir sayfa kâğıdın tam bir fotoğrafıdır, yani on sayfalık bir tarama on fotoğraf taşır. Sıkıştırma bu resimleri hafifletir.",
        },
        {
          question: "PDF sıkıştırmak kaliteyi düşürür mü?",
          answer:
            "Daha güçlü sıkıştırma resimleri yumuşatır. Dengeli bir ayar genellikle metni okunaklı tutarken boyutu çok düşürür. Göndermeden önce sonucu kontrol edin.",
        },
        {
          question: "Birden çok PDF’i aynı anda sıkıştırabilir miyim?",
          answer: "Evet, Pdfino’da. Bir PDF grubu seçin, hepsi seçtiğiniz kalite seviyesiyle sıkıştırılır.",
        },
        {
          question: "Sıkıştırmak için dosyalarım yükleniyor mu?",
          answer: "Önizleme’de de Pdfino’da da hayır. İkisi de PDF’i iPhone’unuzda sıkıştırır.",
        },
      ],
      related: ["merge-pdf-iphone", "remove-pages-pdf-iphone", "scan-document-iphone"],
    },
    {
      id: "merge-pdf-iphone",
      slug: "iphone-pdf-birlestirme",
      name: "PDF birleştirme",
      title: "iPhone PDF birleştirme: dosyaları tek PDF yapın",
      description:
        "iPhone’da birkaç PDF’i Dosyalar veya Önizleme ile adım adım tek PDF’te birleştirin. Ayrıca tam istediğiniz sırada birleştirmenin daha hızlı yolu.",
      h1: "iPhone’da PDF birleştirme",
      summary: "Birkaç PDF’i Dosyalar veya Önizleme ile tek dosyada birleştirin ya da Pdfino’da sürükleyerek sıraya dizin.",
      intro: [
        "Başvurular, masraf raporları ve okul formları çoğu zaman tek bir PDF ister, sizdeyse üç veya dört tane vardır. Bunları bilgisayar olmadan iPhone’unuzda birleştirebilirsiniz.",
        "İşte iki yerleşik yol, ardından birleştirmeden önce sırayı ayarlamanızı sağlayan daha hızlı bir yol.",
      ],
      builtIn: {
        heading: "Dosyalar uygulamasıyla birleştirin",
        intro: "Dosyalar, seçilen birkaç dosyayı yeni tek bir PDF’e çevirebilir.",
        steps: [
          "Dosyalar’ı açın ve PDF’lerinizin olduğu klasöre gidin. Dağınıklarsa önce hepsini tek klasöre taşıyın.",
          "Daha Fazla düğmesine (üç nokta), sonra Seç’e dokunun.",
          "PDF’leri birleştirilmelerini istediğiniz sırayla seçin.",
          "Sağ alttaki Daha Fazla düğmesine dokunun, sonra PDF oluşturan seçeneğe dokunun.",
          "Aynı klasörde yeni bir PDF belirir. Adını değiştirmek için üzerine basılı tutun, sonra Adını Değiştir’e dokunun.",
        ],
        note: "Dosyalar, seçilen dosyaları kendi sırasına göre birleştirir. Sıra önemliyse önce dosyaları 1, 2, 3 diye adlandırın.",
      },
      alternative: {
        heading: "Önizleme’de başka bir PDF’ten sayfa ekleyin",
        intro: "iOS 26’da Önizleme’de açık bir PDF’e ikinci bir dosya da ekleyebilirsiniz.",
        steps: [
          OPEN_IN_PREVIEW,
          "Sayfa küçük resimlerini görmüyorsanız sayfa sayısına dokunun.",
          "Yeni sayfaların kendisini izleyeceği sayfanın küçük resmine basılı tutun.",
          "Dosyadan Ekle’ye dokunun, sonra eklenecek PDF’i veya resmi seçin.",
        ],
      },
      pdfino: {
        heading: "Pdfino ile daha hızlı yol",
        intro: "PDF'leri Birleştir aracı her dosyayı sayfa sayısıyla gösterir ve hiçbir şey birleşmeden önce onları istediğiniz sıraya sürüklemenizi sağlar.",
        steps: [
          "Pdfino’yu açın ve PDF'leri Birleştir aracına gidin.",
          "İki veya daha fazla PDF ekleyin.",
          "Dosyaları doğru sıraya sürükleyin. Her biri kaç sayfa getirdiğini gösterir.",
          "Birleştir’e dokunun, sonra birleşik PDF’i kaydedin veya paylaşın.",
        ],
        points: [
          "Sırayı sürükleyerek belirleyin",
          "Her dosya için sayfa sayısı gösterilir",
          "Birleşik PDF’i hemen ardından sıkıştırın",
          "iPhone’unuzda işlenir",
        ],
      },
      tips: {
        heading: "Birleştirme için ipuçları",
        items: [
          "Göndermeden önce bitmiş dosyada sayfa sırasını kontrol edin.",
          "Birleşik bir PDF büyüyebilir. Bir e-posta veya yükleme onu reddederse sıkıştırın.",
          "Boş veya yinelenen sayfaları birleştirmeden önce çıkarın ki yanınızda taşımayın.",
          "Birleşik dosyaya form adı ve soyadınız gibi net bir ad verin.",
        ],
      },
      faqs: [
        {
          question: "iPhone’da uygulama olmadan PDF’leri birleştirebilir miyim?",
          answer:
            "Evet. Dosyalar’da PDF’leri seçin, Daha Fazla düğmesine dokunun ve PDF oluşturan seçeneği seçin. iOS 26’da Önizleme’deki Dosyadan Ekle’yi de kullanabilirsiniz.",
        },
        {
          question: "Birleştirilen PDF’lerin sırasını nasıl denetlerim?",
          answer:
            "Dosyalar’da sıra, dosyaların sıralanma biçimini izler, bu yüzden dosyaları numaralarla yeniden adlandırmak yardımcı olur. Pdfino’da dosyaları istediğiniz sıraya sürüklersiniz.",
        },
        {
          question: "Fotoğrafları ve PDF’leri birlikte birleştirebilir miyim?",
          answer:
            "Dosyalar, resimlerle PDF’lerin karışımından tek bir PDF oluşturabilir ve Önizleme’deki Dosyadan Ekle de resimleri kabul eder. Pdfino’da fotoğrafları Görsellerden PDF'ye aracıyla PDF yapın, sonra birleştirin.",
        },
        {
          question: "Birleştirebileceğim PDF sayısı için bir sınır var mı?",
          answer: "Sabit bir sayı yok. Çok büyük dosyalar daha uzun sürer ve daha büyük bir PDF üretir; bunu sonradan sıkıştırabilirsiniz.",
        },
      ],
      related: ["compress-pdf-iphone", "remove-pages-pdf-iphone", "photo-to-pdf-iphone"],
    },
    {
      id: "photo-to-pdf-iphone",
      slug: "iphone-fotografi-pdf-yapma",
      name: "Fotoğrafı PDF’e çevirme",
      title: "iPhone fotoğrafı PDF yapma: adım adım rehber",
      description:
        "iPhone fotoğrafı PDF yapma: fotoğrafları Dosyalar uygulaması veya Yazdır ile adım adım PDF’e çevirin. Ayrıca çok fotoğrafı sıralamanın hızlı yolu.",
      h1: "iPhone fotoğrafı PDF yapma",
      summary: "Tek bir resmi ya da bir dizi fotoğrafı seçtiğiniz sırayla PDF’e çevirin.",
      intro: [
        "Birçok form ve portal yalnızca PDF kabul eder, ihtiyacınız olan belge ise kitaplığınızdaki bir fotoğraftır. iPhone’da bir resmi PDF’e çevirmek birkaç dokunuşluk iştir.",
        "İşte iki yerleşik yol, ardından birkaç fotoğrafı aynı anda çevirmek için daha hızlı bir yol.",
      ],
      builtIn: {
        heading: "Dosyalar uygulamasıyla çevirin",
        intro: "Dosyalar resimlerden PDF oluşturabilir, ancak fotoğrafların önce Dosyalar’da olması gerekir.",
        steps: [
          "Fotoğraflar’da resimleri seçin, Paylaş düğmesine dokunun ve Dosyalar’a Kaydet’i seçin. Bir klasör seçin.",
          "Dosyalar’ı açın ve o klasöre gidin.",
          "Tek bir resim için üzerine basılı tutun ve menüden PDF oluşturan seçeneği seçin.",
          "Birkaç resim için Daha Fazla düğmesine dokunun, Seç’e dokunun, resimleri seçin, sonra alttaki Daha Fazla düğmesine dokunun ve PDF oluşturan seçeneğe dokunun.",
          "Yeni PDF aynı klasörde belirir; adını değiştirmeye ve paylaşmaya hazırdır.",
        ],
      },
      alternative: {
        heading: "Yazdır ile çevirin",
        intro: "Yazdırma önizlemesi yazıcı olmadan PDF olarak kaydedilebilir.",
        steps: [
          "Fotoğraflar’da resimleri seçin ve Paylaş düğmesine dokunun.",
          "Yazdır’a dokunun.",
          "Yazdırma önizlemesinde, ilk sayfayı PDF olarak açmak için üzerinde iki parmağınızı birbirinden uzaklaştırın.",
          "Paylaş düğmesine dokunun ve Dosyalar’a Kaydet’i seçin ya da gönderin.",
        ],
      },
      pdfino: {
        heading: "Pdfino ile daha hızlı yol",
        intro: "Görsellerden PDF'ye aracı resimleri doğrudan kitaplığınızdan alır, yani Dosyalar üzerinden dolambaçlı yola gerek kalmaz.",
        steps: [
          "Pdfino’yu açın ve Görsellerden PDF'ye aracına gidin.",
          "Resimleri kitaplığınızdan seçin.",
          "Onları istediğiniz sıraya sürükleyin. Her biri bir sayfa olur.",
          "PDF Oluştur’a dokunun, sonra kaydedin veya paylaşın.",
        ],
        points: [
          "Fotoğrafları doğrudan kitaplığınızdan seçin",
          "Sayfaları sürükleyerek sıraya dizin",
          "JPEG, PNG ve HEIC ile çalışır",
          "PDF Tara da fotoğrafları filtrelerle içe aktarır",
        ],
      },
      tips: {
        heading: "İyi bir fotoğraf PDF’i için ipuçları",
        items: [
          "Fotoğraf kâğıt bir sayfaya aitse taramak, normal bir resimden daha düz ve temiz bir sayfa verir.",
          "Çevirmeden önce masayı ve arka planı kırpın.",
          "Çok fotoğraf büyük bir PDF yapar. Yüklemeden önce sıkıştırın.",
          "Çevirmeden önce sayfaları sıraya koyun. Sonradan yeniden sıralamaktan daha hızlıdır.",
        ],
      },
      faqs: [
        {
          question: "iPhone’da bir resmi PDF olarak nasıl kaydederim?",
          answer:
            "Resmi Dosyalar’a kaydedin, sonra üzerine basılı tutun ve PDF oluşturan seçeneğe dokunun. Ayrıca Paylaş menüsündeki Yazdır’ı kullanıp önizlemede parmaklarınızı açarak PDF elde edebilirsiniz.",
        },
        {
          question: "Birkaç fotoğrafı tek bir PDF’e koyabilir miyim?",
          answer:
            "Evet. Dosyalar’da hepsini birlikte seçin ve PDF oluşturan seçeneğe dokunun ya da Pdfino’nun Görsellerden PDF'ye aracında hepsini seçip sıraya sürükleyin.",
        },
        {
          question: "Fotoğrafı PDF’e çevirmek kaliteyi düşürür mü?",
          answer: "Hayır, resim PDF’e olduğu gibi yerleştirilir. Sonrasında dosya çok büyükse PDF’i sıkıştırın.",
        },
        {
          question: "PDF’i tekrar resme çevirebilir miyim?",
          answer: "Evet. Pdfino’nun PDF'den Görsele aracı sayfaları PNG veya JPEG olarak dışa aktarır.",
        },
      ],
      related: ["scan-document-iphone", "merge-pdf-iphone", "compress-pdf-iphone"],
    },
    {
      id: "fill-pdf-form-iphone",
      slug: "iphone-pdf-doldurma",
      name: "PDF formu doldurma",
      title: "iPhone PDF doldurma: form nasıl doldurulur",
      description:
        "iPhone PDF doldurma: PDF formlarını Önizleme ve Otomatik Doldur ile adım adım doldurun; bir PDF formuna yazamıyorsanız ne yapacağınızı da öğrenin.",
      h1: "iPhone’da PDF formu doldurma",
      summary: "PDF formlarına Otomatik Doldur ile yazın ve yazmanıza izin vermeyen formları düzeltin.",
      intro: [
        "E-postayla bir PDF formu geldi ve bugün doldurup geri göndermeniz gerekiyor. iPhone’da hiçbir şey yazdırmadan forma yazabilir, imzalayabilir ve geri gönderebilirsiniz.",
        "İki tür PDF formu vardır. Doldurulabilir formların dokunabileceğiniz gerçek alanları vardır. Düz formlar ise yalnızca bir formun resmidir, bu yüzden metin kutularını üstüne yerleştirirsiniz. İkisi de aşağıda anlatılıyor.",
      ],
      builtIn: {
        heading: "Önizleme ve Otomatik Doldur ile formu doldurun",
        intro: "iOS 26’da Önizleme formları doldurur ve bilgilerinizi kişi kartınızdan önerebilir.",
        steps: [
          OPEN_IN_PREVIEW,
          "Form Doldurma düğmesine dokunun.",
          "Bir alana dokunup yazın ya da klavyenin üstündeki bir Otomatik Doldur önerisine dokunun. Otomatik Doldur, Kişiler’deki Kartım’ı kullanır.",
          "Yazı kabul etmeyen bir alan için Ekle düğmesine dokunun, Metin Form Kutusu Ekle’yi seçin ve kutuyu yerine sürükleyin.",
          "İmzalamak için Ekle düğmesine dokunun ve İmza Ekle’yi seçin.",
          "Bitti’ye dokunun, sonra doldurulan PDF’i paylaşın.",
        ],
        note: "Önce Kişiler’deki kendi Kartım’ınızı doldurun. Otomatik Doldur böylece adınızı, adresinizi, telefonunuzu ve e-postanızı doğru alanlara koyabilir.",
      },
      pdfino: {
        heading: "Pdfino ile daha hızlı yol",
        intro:
          "Pdfino’daki Formları Doldur aracı PDF’teki her doldurulabilir alanı bulur ve nelerin bittiğinin sayısını tutar, böylece uzun bir formda hiçbir şey atlanmaz.",
        steps: [
          "Pdfino’yu açın ve Formları Doldur aracına gidin.",
          "PDF formunu seçin. Pdfino kaç alan bulduğunu listeler.",
          "Alanları sayfanın kendisinde doldurun ve dolu alan sayısının arttığını izleyin.",
          "Formu kaydedin, sonra PDF'yi E-İmzala ile imzalayın ya da PDF'yi Koru ile kilitleyin.",
        ],
        points: [
          "Doldurulabilir her alanı bulur",
          "Kaç alanın dolu olduğunu gösterir",
          "PDF Düzleştir yanıtları yerinde sabitler",
          "Aynı uygulamada imzalayın ve koruyun",
        ],
      },
      tips: {
        heading: "iPhone’da bir PDF formunu dolduramıyorsanız",
        items: [
          "Form büyük olasılıkla düzdür, gerçek alanı yoktur. İşaretle’de veya Önizleme’de Metin Form Kutusu Ekle’yi kullanın ve metninizi satırların üstüne yerleştirin. Pdfino form alanı bulamadığında size söyler.",
          "Form kilitlidir. PDF parola istiyorsa veya düzenlemeyi engelliyorsa parolayı gönderen kişiden almanız gerekir. Pdfino’nun PDF Kilidini Aç aracı, o parolayı girdiğinizde kilidi kaldırır.",
          "Form, web önizlemesi gibi yalnızca gösteren bir görüntüleyicide açıldı. Önce Dosyalar’a kaydedin, sonra Önizleme’de açın.",
          "Yazdığınız yanıtlar başka bir uygulamada kayboluyor. Göndermeden önce PDF’i düzleştirin ki her okuyucu aynı yanıtları göstersin.",
        ],
      },
      faqs: [
        {
          question: "iPhone’umda PDF formunu neden dolduramıyorum?",
          answer:
            "Genellikle formda doldurulabilir alan yoktur, yani dokunulacak bir şey de yoktur. Bunun yerine Metin Form Kutusu Ekle ile üstüne metin kutuları ekleyin. PDF parolayla korunuyorsa önce parolaya ihtiyacınız var.",
        },
        {
          question: "Bir PDF formunun doldurulabilir olduğunu nasıl anlarım?",
          answer:
            "Boş bir alana dokunun. Bir imleç görünür ve klavye açılırsa doldurulabilir demektir. Pdfino’nun Formları Doldur aracı da kaç alan bulduğunu söyler.",
        },
        {
          question: "Otomatik Doldur, iPhone’da PDF formlarını doldurabilir mi?",
          answer: "Evet. Form Doldurma düğmesine dokunun, bir alana dokunun ve bir öneri seçin. Kişiler’deki Kartım’daki bilgileri kullanır.",
        },
        {
          question: "Formu doldurduktan sonra imzalayabilir miyim?",
          answer: "Evet. Önizleme’de veya İşaretle’de Ekle düğmesini ve İmza Ekle’yi ya da Pdfino’nun PDF'yi E-İmzala aracını kullanın.",
        },
        {
          question: "Pdfino bir PDF’te zaten basılı olan metni değiştirebilir mi?",
          answer:
            "Hayır. Pdfino form alanlarını doldurur, not ekler, imza ve filigran ekler, ancak bir PDF’in mevcut metnini düzenlemez.",
        },
      ],
      related: ["sign-pdf-iphone", "password-protect-pdf-iphone", "scan-document-iphone"],
    },
    {
      id: "password-protect-pdf-iphone",
      slug: "iphone-pdf-sifre-koyma",
      name: "PDF’e parola koyma",
      title: "PDF şifre koyma: iPhone’da adım adım",
      description:
        "PDF şifre koyma: iPhone’da Önizleme ile PDF’i parolayla kilitleyin, adım adım. Ayrıca bildiğiniz parolayı kaldırma ve dosya izinlerini ayarlama.",
      h1: "iPhone’da PDF şifre koyma",
      summary: "Paylaşmadan önce PDF’i parolayla kilitleyin ve parolayı biliyorsanız kilidini açın.",
      intro: [
        "Banka ekstreleri, sözleşmeler ve kimlik taramaları açık dosya olarak dolaşmamalı. PDF’e konan bir parola, onu yalnızca parolayı verdiğiniz kişilerin açabilmesini sağlar.",
        "iOS 26’da Önizleme bir PDF’i kilitleyebilir. Aşağıda bu adımlar ve bildiğiniz bir parolayı kaldırma yolu var.",
      ],
      builtIn: {
        heading: "Önizleme ile PDF’i kilitleyin",
        intro: "iOS 26’daki Önizleme’de PDF’ler için bir Kilitle seçeneği vardır.",
        steps: [
          OPEN_IN_PREVIEW,
          "Açık bir kopyayı da saklamak için önce Eylemler Menüsü düğmesine, sonra Çoğalt’a dokunun.",
          "Dosya adının yanındaki Eylemler Menüsü düğmesine, sonra Kilitle’ye dokunun.",
          "Parola Gereksin’i açın, sonra Parola ve Doğrula alanlarına aynı parolayı girin.",
          "Bitti’ye dokunun. PDF artık her açıldığında parola ister.",
        ],
        note: "Parolayı dosyadan farklı bir kanaldan gönderin; örneğin PDF’i e-postayla, parolayı kısa mesajla.",
      },
      pdfino: {
        heading: "Pdfino ile daha hızlı yol",
        intro: "PDF'yi Koru aracı parolayı tek ekranda ekler, PDF Kilidini Aç ise bildiğiniz parolayı tekrar kaldırır.",
        steps: [
          "Pdfino’yu açın ve PDF'yi Koru aracına gidin.",
          "PDF’i seçin.",
          "Bir parola yazın. Güç göstergesi zayıfsa size söyler.",
          "Korumalı PDF’i kaydedin ve paylaşın.",
        ],
        points: [
          "Parola gücü göstergesi",
          "PDF Kilidini Aç, bildiğiniz bir parolayı kaldırır",
          "İzinleri Ayarla yazdırmayı ve kopyalamayı sınırlar",
          "Paylaşmadan önce Meta Verileri Kaldır",
        ],
      },
      tips: {
        heading: "Güvenli bir PDF parolası için ipuçları",
        items: [
          "Uzun bir parola kullanın; örneğin rastgele üç veya dört kelime.",
          "Parolayı parola yöneticinize kaydedin. Unutulan bir PDF parolası kurtarılamaz.",
          "Parolayı asla dosyayla aynı e-postaya koymayın.",
          "Bir parolayı kaldırmak için PDF’i o parolayla açın, sonra Pdfino’da PDF Kilidini Aç’ı kullanın. Hiçbir araç, bilmediğiniz bir parolayı kırabileceğini iddia etmemeli.",
        ],
      },
      faqs: [
        {
          question: "iPhone’da PDF’e ücretsiz parola koyabilir miyim?",
          answer: "Evet, iOS 26’da. PDF’i Önizleme’de açın, Eylemler menüsüne dokunun, Kilitle’ye dokunun, Parola Gereksin’i açın ve parolayı girin.",
        },
        {
          question: "iPhone’da bir PDF’in parolasını nasıl kaldırırım?",
          answer:
            "Mevcut parolaya ihtiyacınız var. Pdfino’da PDF Kilidini Aç aracını açın, dosyayı seçin ve kilidi açılmış bir kopya kaydetmek için parolayı girin. Pdfino, parolasını bilmediğiniz bir PDF’i açamaz.",
        },
        {
          question: "Parola bilgisayarda da çalışır mı?",
          answer: "Evet. Parola PDF’in kendisinde saklanır, bu yüzden her PDF okuyucu onu sorar.",
        },
        {
          question: "İnsanların PDF’imi yazdırmasını veya kopyalamasını engelleyebilir miyim?",
          answer: "Pdfino’nun İzinleri Ayarla aracı bu kısıtlamaları belirler. Bazı okuyucuların bunlara uymadığını unutmayın.",
        },
      ],
      related: ["sign-pdf-iphone", "fill-pdf-form-iphone", "compress-pdf-iphone"],
    },
    {
      id: "remove-pages-pdf-iphone",
      slug: "iphone-pdf-sayfa-silme",
      name: "PDF’ten sayfa silme",
      title: "iPhone PDF sayfa silme: adım adım rehber",
      description:
        "iPhone PDF sayfa silme ve yeniden sıralama: Önizleme ile adım adım. Ayrıca birçok sayfayı aynı anda silmenin daha hızlı yolu.",
      h1: "iPhone’da PDF sayfa silme",
      summary: "Önizleme veya Pdfino ile sayfaları silin, yeniden sıralayın ya da yalnızca ihtiyacınız olanları tutun.",
      intro: [
        "Tarayıcıdan çıkan boş bir sayfa, kimsenin istemediği bir kapak sayfası, yanlış yerdeki bir sayfa. Belgenin geri kalanına dokunmadan bunların hepsini iPhone’unuzda düzeltebilirsiniz.",
        "İşte Önizleme’deki yerleşik yol, ardından silinecek çok sayfa olduğunda daha hızlı bir yol.",
      ],
      builtIn: {
        heading: "Önizleme ile sayfaları silin",
        intro: "iOS 26’daki Önizleme, sayfaları küçük resimlerden silmenize, taşımanıza ve döndürmenize izin verir.",
        steps: [
          OPEN_IN_PREVIEW,
          "Sayfa küçük resimlerini görmüyorsanız sayfa sayısına dokunun.",
          "Silmek istediğiniz sayfanın küçük resmine basılı tutun.",
          "Sayfayı Sil’e dokunun.",
          "Bunun yerine bir sayfayı taşımak için küçük resmine menü görünene kadar basılı tutun, sonra onu başka bir sayfanın üstüne veya altına sürükleyin.",
        ],
      },
      pdfino: {
        heading: "Pdfino ile daha hızlı yol",
        intro:
          "Sayfaları Sil aracı her sayfayı bir ızgarada gösterir. Gitmesini istediğiniz tüm sayfalara dokunun; Pdfino kaç sayfanın silineceğini ve kaçının kalacağını söyler.",
        steps: [
          "Pdfino’yu açın ve Sayfaları Sil aracına gidin.",
          "PDF’i seçin.",
          "Çıkarmak istediğiniz her sayfaya dokunun.",
          "Kalan sayfa sayısını kontrol edin, sonra yeni PDF’i kaydedin.",
        ],
        points: [
          "Birçok sayfayı tek seferde çıkarın",
          "Sayfaları Çıkar yalnızca seçtiğiniz sayfaları tutar",
          "Sayfaları Yeniden Sırala ile sürükleyerek sıralama",
          "Sayfaları döndürün, kırpın ve değiştirin de",
        ],
      },
      tips: {
        heading: "Sayfa düzenleme için ipuçları",
        items: [
          "Silinen sayfalara sonradan ihtiyaç duyabilecekseniz önce PDF’i çoğaltın.",
          "Elli sayfadan yalnızca ikisine ihtiyacınız varsa diğer 48’ini silmek yerine o ikisini çıkarın.",
          "Sayfaları çıkardıktan sonra dosya çoğu zaman küçülür. Hâlâ çok büyükse sıkıştırın.",
          "Pdfino sayfaları düzenler, üzerindeki sözcükleri değil. Bir PDF’teki mevcut metni değiştiremez.",
        ],
      },
      faqs: [
        {
          question: "iPhone’da bir PDF’ten sayfayı nasıl silerim?",
          answer:
            "PDF’i Önizleme’de açın, sayfa sayısına dokunarak küçük resimleri gösterin, sayfaya basılı tutun ve Sayfayı Sil’e dokunun.",
        },
        {
          question: "Birkaç sayfayı aynı anda silebilir miyim?",
          answer: "Önizleme’de sayfaları tek tek silersiniz. Pdfino’nun Sayfaları Sil aracında hepsini seçer ve birlikte çıkarırsınız.",
        },
        {
          question: "iPhone’da PDF sayfalarını nasıl yeniden düzenlerim?",
          answer:
            "Önizleme’de bir küçük resme basılı tutun ve yeni yerine sürükleyin. Pdfino’nun Sayfaları Yeniden Sırala aracı da aynı şekilde çalışır ve her sayfanın nereden geldiğini gösterir.",
        },
        {
          question: "Silinen bir sayfayı geri alabilir miyim?",
          answer: "Pdfino sonucu yeni bir PDF olarak kaydeder, yani asıl dosyanız her sayfasıyla kalır.",
        },
      ],
      related: ["merge-pdf-iphone", "compress-pdf-iphone", "scan-document-iphone"],
    },
  ],
};
