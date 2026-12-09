import type { GuideLocaleContent } from "@/lib/guideLocales";

// French (France) guides. Same facts and structure as lib/guides.ts (English), written for French
// searches measured with Google Suggest on 2026-12-09 ("scanner un document iphone",
// "signer un pdf iphone", "compresser pdf iphone", "fusionner pdf iphone",
// "convertir photo en pdf iphone", "remplir pdf iphone", "protéger un pdf par mot de passe",
// "supprimer une page pdf iphone").
// Apple's labels are quoted as Apple writes them in the French iPhone User Guide for iOS 26
// (Aperçu, Fichiers, Notes, Menu d’actions, Remplissage automatique). Pdfino's tool names come
// from the app's Localizable.xcstrings. The Files action that creates a PDF is not named in
// Apple's guide, so the steps describe it instead of quoting it.

const OPEN_IN_PREVIEW = "Ouvrez l’app Aperçu, puis ouvrez votre PDF. S’il se trouve dans Fichiers, cherchez-le d’abord là.";

export const fr: GuideLocaleContent = {
  ui: {
    guides: "Guides",
    eyebrow: "Guide pour iPhone",
    updated: "Mis à jour le {date}, pour iOS 26 et les versions ultérieures",
    questions: "Questions",
    moreGuides: "Autres guides PDF pour iPhone",
    allGuides: "Tous les guides",
    readGuide: "Lire le guide",
    language: "Langue",
    skip: "Passer au contenu principal",
    menu: "Ouvrir le menu",
    getApp: "Télécharger l’app",
    badgeAlt: "Télécharger dans l’App Store",
    homeLabel: "Pdfino, accueil",
    ctaTitle: "39 outils PDF **dans votre poche.**",
    ctaLead: "Téléchargement gratuit. Aucun compte à créer.",
    footerBlurb: "Des outils PDF pour iPhone et iPad. Vos documents restent sur votre appareil.",
    legal: "Informations légales",
    support: "Assistance",
    privacy: "Politique de confidentialité",
    terms: "Conditions d’utilisation",
  },
  index: {
    title: "Guides PDF pour iPhone : scanner, signer, compresser",
    description:
      "Guides pas à pas pour vos PDF sur iPhone : scanner, signer, compresser, fusionner, remplir, photo en PDF, mot de passe, suppression de pages.",
    h1: "Guides PDF pour **iPhone.**",
    lead: "Des étapes claires pour les opérations PDF les plus recherchées. Chaque guide montre d’abord la méthode gratuite intégrée à iOS, puis la méthode plus rapide avec Pdfino.",
  },
  guides: [
    {
      id: "scan-document-iphone",
      slug: "scanner-document-iphone",
      name: "Scanner un document en PDF",
      title: "Scanner un document iPhone en PDF, pas à pas",
      description:
        "Scanner un document iPhone en PDF avec Notes et Aperçu, pas à pas. Et une méthode plus rapide avec filtres, nettoyage des pages et OCR.",
      h1: "Comment scanner un document sur iPhone en PDF",
      summary: "Transformez du papier en PDF net de plusieurs pages avec l’appareil photo, grâce à Notes, Aperçu ou Pdfino.",
      intro: [
        "Inutile d’avoir un scanner pour transformer un courrier, un ticket de caisse ou un contrat signé en PDF. L’appareil photo de l’iPhone repère les bords de la page, la redresse et enregistre le résultat en PDF, que vous pouvez envoyer par e-mail ou téléverser.",
        "Voici les deux méthodes intégrées à iOS 26, puis une façon de faire plus rapide si vous scannez souvent et voulez nettoyer, signer ou compresser le fichier juste après.",
      ],
      builtIn: {
        heading: "Scanner avec l’app Notes",
        intro: "Notes est présente sur tous les iPhone, et son scanner enregistre chaque numérisation en PDF dans une note.",
        steps: [
          "Ouvrez Notes et créez une nouvelle note, ou ouvrez celle où la numérisation doit aller.",
          "Touchez le bouton Pièces jointes (le trombone), puis « Scanner des documents ».",
          "Placez l’iPhone au-dessus de la page. Il la capture tout seul quand il détecte les bords. Pour prendre la photo vous-même, désactivez la capture automatique et touchez le bouton de prise de photo, puis faites glisser les coins et touchez Conserver.",
          "Scannez les pages suivantes de la même façon. Utilisez les options Flash et Filtres si la lumière est faible.",
          "Touchez OK. La numérisation est enregistrée en PDF dans la note.",
          "Pour sortir le PDF de Notes, ouvrez la numérisation, touchez le bouton Partager, puis choisissez « Enregistrer dans Fichiers », Mail ou Messages.",
        ],
      },
      alternative: {
        heading: "Scanner avec l’app Aperçu",
        intro:
          "Depuis iOS 26, l’iPhone dispose d’une app Aperçu pour les PDF, qui scanne directement vers un fichier PDF plutôt que dans une note. C’est pratique quand la numérisation doit finir dans Fichiers.",
        steps: [
          "Ouvrez l’app Aperçu.",
          "Touchez « Scanner des documents ».",
          "Placez la page à l’écran. Elle est capturée automatiquement, ou touchez Auto pour passer en Manuel et utilisez le bouton de l’obturateur.",
          "Scannez d’autres pages si besoin, puis touchez une vignette pour recadrer, faire pivoter ou ajuster la couleur.",
          "Touchez OK. Aperçu crée le PDF, que vous pouvez renommer, déplacer ou partager.",
        ],
      },
      pdfino: {
        heading: "La méthode plus rapide avec Pdfino",
        intro:
          "Pdfino utilise le même scanner de l’appareil photo de l’iPhone, puis garde tout au même endroit : vous vérifiez les pages, choisissez un rendu et terminez le document sans passer d’une app à l’autre.",
        steps: [
          "Ouvrez Pdfino et allez dans Scanner un PDF.",
          "Touchez Scanner un document, ou importez depuis Photos des images déjà prises.",
          "Vérifiez les pages : faites pivoter ou supprimez n’importe laquelle, ajoutez-en d’autres et appliquez l’un des quatre filtres (Original, N&B, Améliorer ou Contraste élevé) à toutes les pages d’un coup.",
          "Créez le PDF, puis utilisez les actions rapides en dessous pour le compresser, le recadrer, le signer, ajouter un filigrane, le protéger, le fusionner ou en extraire le texte.",
        ],
        points: [
          "Quatre filtres pour le papier pâli ou ombré",
          "Du scan directement à la compression, la signature ou la protection",
          "OCR PDF rend le texte scanné recherchable",
          "Traité sur votre iPhone, rien n’est envoyé",
        ],
      },
      tips: {
        heading: "Conseils pour une numérisation plus nette",
        items: [
          "Posez la page sur une surface plane et sombre pour faire ressortir les bords.",
          "Scannez à la lumière naturelle et régulière, sans que votre ombre tombe sur le papier.",
          "Tenez le téléphone bien au-dessus de la page, pas en biais.",
          "Pour un texte que vous voudrez rechercher ou copier plus tard, lancez l’OCR sur le PDF terminé.",
          "Une numérisation de nombreuses pages peut devenir lourde. Compressez-la avant de l’envoyer par e-mail.",
        ],
      },
      faqs: [
        {
          question: "L’iPhone a-t-il un scanner de documents intégré ?",
          answer:
            "Oui. L’app Notes en a un sous Pièces jointes, puis « Scanner des documents ». Sous iOS 26, l’app Aperçu a aussi un bouton « Scanner des documents » qui enregistre la numérisation en fichier PDF.",
        },
        {
          question: "Comment scanner gratuitement un document en PDF sur iPhone ?",
          answer:
            "Utilisez Notes ou Aperçu. Toutes deux enregistrent les numérisations en PDF et sont fournies avec iOS. Pdfino se télécharge aussi gratuitement, si vous voulez des filtres et des outils pour la suite, comme la compression et la signature, au même endroit.",
        },
        {
          question: "Où vont les numérisations faites dans Notes ?",
          answer:
            "Elles restent dans la note, au format PDF. Ouvrez la numérisation et utilisez le bouton Partager pour l’enregistrer dans Fichiers ou l’envoyer.",
        },
        {
          question: "Peut-on rendre un PDF scanné recherchable ?",
          answer:
            "Une numérisation est une image de la page. Pour rechercher ou copier son texte, il faut lancer une reconnaissance de texte. Dans Pdfino, l’outil OCR PDF ajoute une couche de texte recherchable et Extraire le texte vous donne le texte lui-même.",
        },
        {
          question: "Peut-on scanner plusieurs pages dans un seul PDF ?",
          answer:
            "Oui. Dans Notes, Aperçu et Pdfino, vous scannez page après page avant de toucher OK, et toutes se retrouvent dans un seul PDF.",
        },
      ],
      related: ["photo-to-pdf-iphone", "compress-pdf-iphone", "sign-pdf-iphone"],
    },
    {
      id: "sign-pdf-iphone",
      slug: "signer-pdf-iphone",
      name: "Signer un PDF",
      title: "Signer un PDF sur iPhone (gratuit, méthode intégrée)",
      description:
        "Signer un PDF sur iPhone gratuitement avec Annoter dans Aperçu ou Fichiers, pas à pas. Et une méthode plus rapide pour placer vos signatures enregistrées.",
      h1: "Comment signer un PDF sur iPhone",
      summary: "Ajoutez votre signature manuscrite à n’importe quel PDF avec Annoter, ou gardez vos signatures prêtes dans Pdfino.",
      intro: [
        "On vous a envoyé un PDF à signer et il n’y a pas d’imprimante en vue. Bonne nouvelle : votre iPhone peut apposer votre signature manuscrite sur le document en moins d’une minute, et vous pouvez le renvoyer aussitôt.",
        "Voici la méthode gratuite intégrée à iOS, suivie d’une routine plus rapide si vous signez souvent des documents.",
      ],
      builtIn: {
        heading: "Signer avec Annoter (intégré à iOS)",
        intro:
          "Annoter est disponible partout où iOS ouvre un PDF, y compris dans Aperçu, Fichiers et les pièces jointes de Mail. Ces étapes utilisent Aperçu sous iOS 26.",
        steps: [
          OPEN_IN_PREVIEW,
          "Touchez le bouton Annoter pour afficher la barre d’outils d’annotation.",
          "Touchez le bouton Ajouter (le plus), puis « Ajouter une signature ».",
          "Signez avec le doigt. Touchez Effacer pour recommencer, puis touchez OK.",
          "Faites glisser la signature sur la ligne de signature, puis pincez ou faites glisser ses coins pour la redimensionner.",
          "Touchez OK, puis utilisez le bouton Partager pour envoyer le PDF signé par Mail, Messages ou AirDrop.",
        ],
        note:
          "iOS mémorise les signatures que vous créez. La prochaine fois, « Ajouter une signature » vous laisse en choisir une, et « Ajouter ou supprimer une signature » permet de gérer la liste.",
      },
      pdfino: {
        heading: "La méthode plus rapide avec Pdfino",
        intro:
          "Signer un PDF dans Pdfino est pensé pour les documents dont plusieurs pages sont à signer, comme les contrats avec des initiales sur chaque page.",
        steps: [
          "Ouvrez Pdfino et allez dans Signer un PDF.",
          "Dessinez votre signature, ou choisissez l’une de vos signatures enregistrées (jusqu’à cinq).",
          "Choisissez le PDF à signer.",
          "Faites glisser la signature à sa place sur un aperçu en direct de la page, et choisissez les pages qui la reçoivent.",
          "Enregistrez le PDF signé et partagez-le.",
        ],
        points: [
          "Jusqu’à cinq signatures enregistrées",
          "Plusieurs pages signées d’un coup",
          "Signez juste après avoir scanné un document papier",
          "Rien n’est envoyé, aucun compte à créer",
        ],
      },
      tips: {
        heading: "Conseils pour une signature propre",
        items: [
          "Tournez l’iPhone à l’horizontale avant de signer pour disposer d’une zone plus large.",
          "Signez lentement. Un trait régulier ressemble davantage à votre signature au stylo.",
          "Zoomez sur la page avant de placer la signature, pour qu’elle tombe pile sur la ligne.",
          "Si le formulaire demande aussi votre nom et la date, remplissez-les d’abord, puis signez en dernier.",
          "Gardez le fichier d’origine non signé en le dupliquant avant de signer.",
        ],
      },
      faqs: [
        {
          question: "Peut-on signer un PDF sur iPhone gratuitement ?",
          answer:
            "Oui. Annoter fait partie d’iOS. Ouvrez le PDF dans Aperçu ou Fichiers, touchez Annoter, puis le bouton Ajouter et « Ajouter une signature ».",
        },
        {
          question: "Comment signer un PDF reçu en pièce jointe d’un e-mail ?",
          answer:
            "Ouvrez la pièce jointe dans Mail et touchez le bouton Annoter, ou enregistrez-la d’abord dans Fichiers. Ajoutez ensuite votre signature et répondez avec la copie signée.",
        },
        {
          question: "Une signature dessinée sur iPhone a-t-elle une valeur légale ?",
          answer:
            "Dans de nombreux pays, une signature dessinée est acceptée pour les accords courants, mais les règles dépendent du pays et du document. En cas de doute, demandez à l’expéditeur du PDF ce qu’il accepte. Certains formulaires officiels doivent être imprimés et signés à la main.",
        },
        {
          question: "Puis-je enregistrer ma signature pour la prochaine fois ?",
          answer:
            "Oui. iOS conserve les signatures que vous créez dans Annoter. Pdfino en garde jusqu’à cinq qui lui sont propres, prêtes à être placées.",
        },
        {
          question: "Peut-on signer plusieurs pages à la fois ?",
          answer:
            "Avec Annoter, vous placez la signature page par page. Dans Signer un PDF de Pdfino, vous choisissez les pages à signer et la signature est placée sur chacune d’elles.",
        },
      ],
      related: ["fill-pdf-form-iphone", "scan-document-iphone", "password-protect-pdf-iphone"],
    },
    {
      id: "compress-pdf-iphone",
      slug: "compresser-pdf-iphone",
      name: "Compresser un PDF",
      title: "Compresser un PDF sur iPhone (réduire sa taille)",
      description:
        "PDF trop lourd pour un e-mail ? Compresser un PDF sur iPhone avec le curseur d’export d’Aperçu, ou en lot avec les tailles avant et après.",
      h1: "Comment compresser un PDF sur iPhone",
      summary: "Réduisez un PDF trop lourd pour un e-mail ou un envoi, avec Aperçu ou avec cinq niveaux de qualité dans Pdfino.",
      intro: [
        "Les limites des e-mails, des formulaires en ligne et des messageries refusent les fichiers au-delà d’une certaine taille, et les PDF scannés sont souvent les pires. Compresser le PDF allège les images qu’il contient : le fichier devient bien plus petit tout en restant lisible.",
        "iOS 26 sait désormais en faire une version simple dans Aperçu. Si vous compressez régulièrement des PDF, ou si vous voulez connaître la taille finale avant l’envoi, il existe une méthode plus rapide plus bas.",
      ],
      builtIn: {
        heading: "Réduire la taille avec Aperçu",
        intro: "L’app Aperçu sous iOS 26 propose un curseur de taille dans ses options d’export.",
        steps: [
          OPEN_IN_PREVIEW,
          "Touchez le bouton Menu d’actions à côté du nom du fichier, puis touchez Exporter.",
          "Choisissez PDF comme format.",
          "Déplacez le curseur vers une taille de fichier plus petite.",
          "Enregistrez la copie exportée, puis vérifiez sa taille dans Fichiers avant de l’envoyer.",
        ],
        note:
          "Sur les anciennes versions d’iOS, il n’existe aucune option de compression intégrée pour les PDF. Passer à iOS 26 ou utiliser une app est la solution.",
      },
      pdfino: {
        heading: "La méthode plus rapide avec Pdfino",
        intro:
          "Compresser un PDF est ce pour quoi Pdfino a d’abord été conçu. L’app affiche la taille réelle avant et après, pour que vous sachiez que le fichier passera avant d’appuyer sur Envoyer.",
        steps: [
          "Ouvrez Pdfino et allez dans Compresser un PDF.",
          "Choisissez un PDF ou tout un lot.",
          "Choisissez un niveau de qualité, de Qualité maximale à Compression extrême.",
          "Lancez la compression, comparez les tailles avant et après, puis partagez ou enregistrez les fichiers allégés.",
        ],
        points: [
          "Cinq niveaux de qualité",
          "Compression par lot de plusieurs PDF",
          "Tailles réelles avant et après",
          "Demandez à Siri de compresser un PDF",
        ],
      },
      tips: {
        heading: "Conseils pour un PDF plus léger",
        items: [
          "Commencez par un réglage intermédiaire. Ne passez à plus fort que si le fichier est encore trop gros.",
          "Les scans et les PDF riches en photos s’allègent le plus. Les PDF de texte seul sont déjà petits.",
          "Zoomez sur les petits caractères après la compression pour vérifier qu’ils restent nets.",
          "Supprimez d’abord les pages inutiles. Moins de pages, c’est un fichier plus petit.",
          "Gardez l’original jusqu’à ce que la copie allégée soit bien arrivée à destination.",
        ],
      },
      faqs: [
        {
          question: "Peut-on compresser un PDF sur iPhone sans app ?",
          answer:
            "Sous iOS 26, oui. Ouvrez le PDF dans Aperçu, touchez le Menu d’actions, puis Exporter, choisissez PDF et réduisez la taille du fichier avec le curseur.",
        },
        {
          question: "Pourquoi mon PDF est-il si lourd ?",
          answer:
            "Le plus souvent à cause des images. Une page scannée est une photo complète du papier : un scan de dix pages contient donc dix photos. La compression allège ces images.",
        },
        {
          question: "Compresser un PDF fait-il baisser la qualité ?",
          answer:
            "Une compression plus forte rend les images plus floues. Un réglage équilibré garde en général le texte facile à lire tout en réduisant beaucoup la taille. Vérifiez le résultat avant de l’envoyer.",
        },
        {
          question: "Peut-on compresser plusieurs PDF à la fois ?",
          answer:
            "Oui, dans Pdfino. Choisissez un lot de PDF et ils sont tous compressés avec le niveau de qualité que vous avez choisi.",
        },
        {
          question: "Mes fichiers sont-ils envoyés quelque part pour être compressés ?",
          answer: "Ni avec Aperçu ni avec Pdfino. Les deux compressent le PDF sur votre iPhone.",
        },
      ],
      related: ["merge-pdf-iphone", "remove-pages-pdf-iphone", "scan-document-iphone"],
    },
    {
      id: "merge-pdf-iphone",
      slug: "fusionner-pdf-iphone",
      name: "Fusionner des PDF",
      title: "Comment fusionner des PDF sur iPhone",
      description:
        "Fusionner des PDF en un seul sur iPhone avec Fichiers ou Aperçu, pas à pas. Et une méthode plus rapide pour fusionner dans l’ordre exact voulu.",
      h1: "Comment fusionner des PDF sur iPhone",
      summary: "Réunissez plusieurs PDF en un seul fichier avec Fichiers ou Aperçu, ou classez-les par glisser-déposer dans Pdfino.",
      intro: [
        "Les dossiers de candidature, les notes de frais et les formulaires scolaires demandent souvent un seul PDF, alors que vous en avez trois ou quatre. Vous pouvez les réunir sur votre iPhone, sans ordinateur.",
        "Voici les deux méthodes intégrées, puis une méthode plus rapide qui vous laisse fixer l’ordre avant de fusionner.",
      ],
      builtIn: {
        heading: "Fusionner avec l’app Fichiers",
        intro: "Fichiers peut transformer plusieurs fichiers sélectionnés en un nouveau PDF.",
        steps: [
          "Ouvrez Fichiers et allez dans le dossier qui contient vos PDF. Si vos PDF sont dispersés, rassemblez-les d’abord dans un seul dossier.",
          "Touchez le bouton Plus (les trois points), puis Sélectionner.",
          "Sélectionnez les PDF dans l’ordre où vous voulez les réunir.",
          "Touchez le bouton Plus en bas à droite, puis l’option qui crée un PDF.",
          "Un nouveau PDF apparaît dans le même dossier. Pour le renommer, maintenez le doigt dessus, puis touchez Renommer.",
        ],
        note:
          "Fichiers réunit les fichiers sélectionnés dans son propre ordre : si l’ordre compte, nommez-les d’abord 1, 2, 3.",
      },
      alternative: {
        heading: "Ajouter des pages d’un autre PDF dans Aperçu",
        intro: "Sous iOS 26, vous pouvez aussi insérer un second fichier dans un PDF ouvert dans Aperçu.",
        steps: [
          OPEN_IN_PREVIEW,
          "Si vous ne voyez pas les vignettes des pages, touchez le nombre de pages.",
          "Maintenez le doigt sur la vignette de la page après laquelle les nouvelles pages doivent venir.",
          "Touchez « Insérer depuis un fichier », puis choisissez le PDF ou l’image à ajouter.",
        ],
      },
      pdfino: {
        heading: "La méthode plus rapide avec Pdfino",
        intro:
          "Fusionner des PDF affiche chaque fichier avec son nombre de pages et vous laisse les faire glisser dans l’ordre voulu avant toute fusion.",
        steps: [
          "Ouvrez Pdfino et allez dans Fusionner des PDF.",
          "Ajoutez au moins deux PDF.",
          "Faites glisser les fichiers dans le bon ordre. Chacun indique le nombre de pages qu’il apporte.",
          "Touchez Fusionner, puis enregistrez ou partagez le PDF obtenu.",
        ],
        points: [
          "Glissez pour fixer l’ordre",
          "Nombre de pages affiché pour chaque fichier",
          "Compressez le PDF fusionné juste après",
          "Traité sur votre iPhone",
        ],
      },
      tips: {
        heading: "Conseils pour fusionner",
        items: [
          "Vérifiez l’ordre des pages dans le fichier final avant de l’envoyer.",
          "Un PDF fusionné peut devenir lourd. Compressez-le si un e-mail ou un envoi le refuse.",
          "Retirez les pages blanches ou en double avant de fusionner pour ne pas les traîner avec vous.",
          "Donnez au fichier fusionné un nom clair, comme le nom du formulaire suivi de votre nom de famille.",
        ],
      },
      faqs: [
        {
          question: "Peut-on fusionner des PDF sur iPhone sans app ?",
          answer:
            "Oui. Dans Fichiers, sélectionnez les PDF, touchez le bouton Plus et choisissez l’option qui crée un PDF. Sous iOS 26, vous pouvez aussi utiliser « Insérer depuis un fichier » dans Aperçu.",
        },
        {
          question: "Comment contrôler l’ordre des PDF fusionnés ?",
          answer:
            "Dans Fichiers, l’ordre suit le tri des fichiers : les renommer avec des numéros aide. Dans Pdfino, vous faites glisser les fichiers dans l’ordre voulu.",
        },
        {
          question: "Peut-on fusionner des photos et des PDF ?",
          answer:
            "Fichiers peut créer un seul PDF à partir d’un mélange d’images et de PDF, et « Insérer depuis un fichier » d’Aperçu accepte aussi les images. Dans Pdfino, transformez les photos en PDF avec Images vers PDF, puis fusionnez.",
        },
        {
          question: "Y a-t-il une limite au nombre de PDF à fusionner ?",
          answer:
            "Il n’y a pas de nombre fixe. Les fichiers très volumineux prennent plus de temps et donnent un PDF plus lourd, que vous pouvez compresser ensuite.",
        },
      ],
      related: ["compress-pdf-iphone", "remove-pages-pdf-iphone", "photo-to-pdf-iphone"],
    },
    {
      id: "photo-to-pdf-iphone",
      slug: "convertir-photo-en-pdf-iphone",
      name: "Convertir une photo en PDF",
      title: "Comment convertir une photo en PDF sur iPhone",
      description:
        "Convertir une photo en PDF sur iPhone avec Fichiers ou Imprimer, pas à pas. Et une méthode plus rapide pour ranger plusieurs photos dans l’ordre.",
      h1: "Comment convertir une photo en PDF sur iPhone",
      summary: "Transformez une image ou tout un lot de photos en PDF, dans l’ordre de votre choix.",
      intro: [
        "De nombreux formulaires et portails n’acceptent que des PDF, alors que le document dont vous avez besoin est une photo de votre photothèque. Convertir une image en PDF sur iPhone ne demande que quelques touches.",
        "Voici deux méthodes intégrées, puis une plus rapide pour plusieurs photos à la fois.",
      ],
      builtIn: {
        heading: "Convertir avec l’app Fichiers",
        intro: "Fichiers peut créer un PDF à partir d’images, mais les photos doivent d’abord se trouver dans Fichiers.",
        steps: [
          "Dans Photos, sélectionnez les images, touchez le bouton Partager et choisissez « Enregistrer dans Fichiers ». Choisissez un dossier.",
          "Ouvrez Fichiers et allez dans ce dossier.",
          "Pour une seule image, maintenez le doigt dessus et choisissez dans le menu l’option qui crée un PDF.",
          "Pour plusieurs images, touchez le bouton Plus, touchez Sélectionner, sélectionnez les images, puis touchez le bouton Plus en bas et choisissez l’option qui crée un PDF.",
          "Le nouveau PDF apparaît dans le même dossier, prêt à être renommé et partagé.",
        ],
      },
      alternative: {
        heading: "Convertir avec Imprimer",
        intro: "L’aperçu avant impression peut être enregistré en PDF, sans imprimante.",
        steps: [
          "Dans Photos, sélectionnez les images et touchez le bouton Partager.",
          "Touchez Imprimer.",
          "Dans l’aperçu avant impression, écartez deux doigts sur la première page pour l’ouvrir en PDF.",
          "Touchez le bouton Partager, puis choisissez « Enregistrer dans Fichiers » ou envoyez-le.",
        ],
      },
      pdfino: {
        heading: "La méthode plus rapide avec Pdfino",
        intro: "Images vers PDF prend les images directement dans votre photothèque, sans détour par Fichiers.",
        steps: [
          "Ouvrez Pdfino et allez dans Images vers PDF.",
          "Choisissez les images dans votre photothèque.",
          "Faites-les glisser dans l’ordre voulu. Chacune devient une page.",
          "Touchez Créer un PDF, puis enregistrez-le ou partagez-le.",
        ],
        points: [
          "Choisissez les photos directement dans votre photothèque",
          "Glissez les pages dans l’ordre",
          "Fonctionne avec JPEG, PNG et HEIC",
          "Scanner un PDF importe aussi des photos, avec des filtres",
        ],
      },
      tips: {
        heading: "Conseils pour un bon PDF de photos",
        items: [
          "Si la photo montre une page de papier, la scanner donne une page plus plane et plus nette qu’une photo ordinaire.",
          "Recadrez la table et l’arrière-plan avant de convertir.",
          "De nombreuses photos font un PDF volumineux. Compressez-le avant de l’envoyer.",
          "Mettez les pages dans l’ordre avant de convertir. C’est plus rapide que de les réorganiser ensuite.",
        ],
      },
      faqs: [
        {
          question: "Comment enregistrer une image en PDF sur iPhone ?",
          answer:
            "Enregistrez l’image dans Fichiers, puis maintenez le doigt dessus et choisissez l’option qui crée un PDF. Vous pouvez aussi utiliser Imprimer depuis le menu Partager et écarter les doigts sur l’aperçu pour obtenir un PDF.",
        },
        {
          question: "Peut-on mettre plusieurs photos dans un seul PDF ?",
          answer:
            "Oui. Sélectionnez-les ensemble dans Fichiers et choisissez l’option qui crée un PDF, ou choisissez-les toutes dans Images vers PDF de Pdfino et faites-les glisser dans l’ordre.",
        },
        {
          question: "Convertir une photo en PDF fait-il perdre en qualité ?",
          answer:
            "Non, l’image est placée telle quelle dans le PDF. Si le fichier est trop lourd ensuite, compressez le PDF.",
        },
        {
          question: "Peut-on retransformer un PDF en images ?",
          answer: "Oui. L’outil PDF vers images de Pdfino exporte les pages en PNG ou en JPEG.",
        },
      ],
      related: ["scan-document-iphone", "merge-pdf-iphone", "compress-pdf-iphone"],
    },
    {
      id: "fill-pdf-form-iphone",
      slug: "remplir-pdf-iphone",
      name: "Remplir un formulaire PDF",
      title: "Comment remplir un PDF sur iPhone (formulaire)",
      description:
        "Remplir un PDF sur iPhone avec Aperçu et le remplissage automatique, pas à pas, et que faire quand un formulaire PDF ne vous laisse rien saisir.",
      h1: "Comment remplir un PDF sur iPhone",
      summary: "Saisissez du texte dans les formulaires PDF avec le remplissage automatique, et dépannez ceux qui ne se laissent pas remplir.",
      intro: [
        "Un formulaire PDF arrive par e-mail et vous devez le renvoyer rempli aujourd’hui. Sur iPhone, vous pouvez le remplir, le signer et le renvoyer sans rien imprimer.",
        "Il existe deux types de formulaires PDF. Les formulaires remplissables ont de vrais champs que vous pouvez toucher. Les formulaires à plat ne sont qu’une image de formulaire : vous placez des zones de texte par-dessus. Les deux cas sont traités ci-dessous.",
      ],
      builtIn: {
        heading: "Remplir un formulaire avec Aperçu et le remplissage automatique",
        intro: "Sous iOS 26, Aperçu remplit les formulaires et peut vous suggérer vos coordonnées à partir de votre fiche de contact.",
        steps: [
          OPEN_IN_PREVIEW,
          "Touchez le bouton Remplissage de formulaire.",
          "Touchez un champ et saisissez, ou touchez une suggestion de remplissage automatique au-dessus du clavier. Le remplissage automatique utilise « Ma fiche » dans Contacts.",
          "Pour un champ qui n’accepte pas de texte, touchez le bouton Ajouter, choisissez « Ajouter une zone de texte de formulaire » et faites glisser la zone à sa place.",
          "Pour signer, touchez le bouton Ajouter et choisissez « Ajouter une signature ».",
          "Touchez OK, puis partagez le PDF rempli.",
        ],
        note:
          "Remplissez d’abord « Ma fiche » dans Contacts. Le remplissage automatique pourra alors placer votre nom, votre adresse, votre téléphone et votre e-mail dans les bons champs.",
      },
      pdfino: {
        heading: "La méthode plus rapide avec Pdfino",
        intro:
          "Remplir les formulaires dans Pdfino repère chaque champ remplissable du PDF et tient le compte de ce qui est fait : rien n’est oublié sur un long formulaire.",
        steps: [
          "Ouvrez Pdfino et allez dans Remplir les formulaires.",
          "Choisissez le formulaire PDF. Pdfino indique combien de champs il a trouvés.",
          "Remplissez les champs directement sur la page et regardez le compteur de champs remplis augmenter.",
          "Enregistrez le formulaire, puis signez-le avec Signer un PDF ou verrouillez-le avec Protéger un PDF.",
        ],
        points: [
          "Repère tous les champs remplissables",
          "Indique combien de champs sont remplis",
          "Aplatir un PDF fige les réponses sur place",
          "Signez et protégez dans la même app",
        ],
      },
      tips: {
        heading: "Si vous ne pouvez pas remplir un formulaire PDF sur iPhone",
        items: [
          "Le formulaire est probablement à plat, sans vrais champs. Utilisez « Ajouter une zone de texte de formulaire » dans Annoter ou Aperçu et placez votre texte sur les lignes. Pdfino vous prévient quand il ne trouve aucun champ de formulaire.",
          "Le formulaire est verrouillé. Si le PDF demande un mot de passe ou bloque la modification, il vous faut le mot de passe de la personne qui l’a envoyé. Déverrouiller un PDF de Pdfino le retire une fois ce mot de passe saisi.",
          "Le formulaire s’est ouvert dans une visionneuse qui ne fait que l’afficher, comme un aperçu web. Enregistrez-le d’abord dans Fichiers, puis ouvrez-le dans Aperçu.",
          "Les réponses saisies disparaissent dans une autre app. Aplatissez le PDF avant de l’envoyer pour que chaque lecteur affiche les mêmes réponses.",
        ],
      },
      faqs: [
        {
          question: "Pourquoi ne puis-je pas remplir un formulaire PDF sur mon iPhone ?",
          answer:
            "Le plus souvent, le formulaire n’a aucun champ remplissable : il n’y a donc rien à toucher. Ajoutez plutôt des zones de texte par-dessus avec « Ajouter une zone de texte de formulaire ». Si le PDF est protégé par un mot de passe, il vous faut d’abord ce mot de passe.",
        },
        {
          question: "Comment savoir si un formulaire PDF est remplissable ?",
          answer:
            "Touchez un champ vide. Si un curseur apparaît et que le clavier s’ouvre, il est remplissable. Remplir les formulaires de Pdfino indique aussi combien de champs il a trouvés.",
        },
        {
          question: "Le remplissage automatique fonctionne-t-il avec les formulaires PDF sur iPhone ?",
          answer:
            "Oui. Touchez le bouton Remplissage automatique ou Remplissage de formulaire, touchez un champ et choisissez une suggestion. Il utilise les informations de votre fiche « Ma fiche » dans Contacts.",
        },
        {
          question: "Peut-on signer le formulaire après l’avoir rempli ?",
          answer:
            "Oui. Utilisez le bouton Ajouter puis « Ajouter une signature » dans Aperçu ou Annoter, ou Signer un PDF de Pdfino.",
        },
        {
          question: "Pdfino peut-il modifier le texte déjà imprimé dans un PDF ?",
          answer:
            "Non. Pdfino remplit les champs de formulaire, annote et ajoute des signatures et des filigranes, mais il ne modifie pas le texte existant d’un PDF.",
        },
      ],
      related: ["sign-pdf-iphone", "password-protect-pdf-iphone", "scan-document-iphone"],
    },
    {
      id: "password-protect-pdf-iphone",
      slug: "proteger-pdf-mot-de-passe-iphone",
      name: "Protéger un PDF par mot de passe",
      title: "Protéger un PDF par mot de passe sur iPhone",
      description:
        "Protéger un PDF par mot de passe sur iPhone avec Aperçu, pas à pas. Et comment retirer un mot de passe connu ou limiter les droits sur le fichier.",
      h1: "Comment protéger un PDF par mot de passe sur iPhone",
      summary: "Verrouillez un PDF avec un mot de passe avant de le partager, et déverrouillez-en un dont vous connaissez le mot de passe.",
      intro: [
        "Les relevés bancaires, les contrats et les scans de pièces d’identité ne devraient pas circuler en fichiers ouverts. Avec un mot de passe sur le PDF, seules les personnes à qui vous le donnez peuvent l’ouvrir.",
        "Sous iOS 26, Aperçu peut verrouiller un PDF. Voici ces étapes, puis comment retirer un mot de passe que vous connaissez.",
      ],
      builtIn: {
        heading: "Verrouiller un PDF avec Aperçu",
        intro: "Aperçu sous iOS 26 propose une option Verrouiller pour les PDF.",
        steps: [
          OPEN_IN_PREVIEW,
          "Pour garder aussi une copie non protégée, touchez d’abord le bouton Menu d’actions, puis Dupliquer.",
          "Touchez le bouton Menu d’actions à côté du nom du fichier, puis touchez Verrouiller.",
          "Activez « Mot de passe obligatoire », puis saisissez le même mot de passe dans les champs « Mot de passe » et Confirmer.",
          "Touchez OK. Le PDF demande désormais le mot de passe à chaque ouverture.",
        ],
        note:
          "Envoyez le mot de passe par un autre canal que le fichier, par exemple le PDF par e-mail et le mot de passe par SMS.",
      },
      pdfino: {
        heading: "La méthode plus rapide avec Pdfino",
        intro: "Protéger un PDF ajoute le mot de passe en un seul écran, et Déverrouiller un PDF le retire quand vous le connaissez.",
        steps: [
          "Ouvrez Pdfino et allez dans Protéger un PDF.",
          "Choisissez le PDF.",
          "Saisissez un mot de passe. L’indicateur de robustesse vous dit s’il est faible.",
          "Enregistrez le PDF protégé et partagez-le.",
        ],
        points: [
          "Indicateur de robustesse du mot de passe",
          "Déverrouiller un PDF retire un mot de passe que vous connaissez",
          "Définir les autorisations limite l’impression et la copie",
          "Retirer les métadonnées avant de partager",
        ],
      },
      tips: {
        heading: "Conseils pour un mot de passe de PDF sûr",
        items: [
          "Utilisez un mot de passe long, comme trois ou quatre mots tirés au hasard.",
          "Enregistrez le mot de passe dans votre gestionnaire de mots de passe. Un mot de passe de PDF oublié ne peut pas être récupéré.",
          "Ne mettez jamais le mot de passe dans le même e-mail que le fichier.",
          "Pour retirer un mot de passe, ouvrez le PDF avec celui-ci, puis utilisez Déverrouiller un PDF dans Pdfino. Aucun outil ne devrait prétendre casser un mot de passe que vous ne connaissez pas.",
        ],
      },
      faqs: [
        {
          question: "Peut-on protéger un PDF par mot de passe sur iPhone gratuitement ?",
          answer:
            "Oui, sous iOS 26. Ouvrez le PDF dans Aperçu, touchez le Menu d’actions, puis Verrouiller, activez « Mot de passe obligatoire » et saisissez le mot de passe.",
        },
        {
          question: "Comment retirer le mot de passe d’un PDF sur iPhone ?",
          answer:
            "Il vous faut le mot de passe actuel. Dans Pdfino, ouvrez Déverrouiller un PDF, choisissez le fichier et saisissez le mot de passe pour enregistrer une copie déverrouillée. Pdfino ne peut pas ouvrir un PDF dont vous ne connaissez pas le mot de passe.",
        },
        {
          question: "Le mot de passe fonctionnera-t-il aussi sur un ordinateur ?",
          answer: "Oui. Le mot de passe est enregistré dans le PDF lui-même : n’importe quel lecteur de PDF le demandera.",
        },
        {
          question: "Puis-je empêcher l’impression ou la copie de mon PDF ?",
          answer: "L’outil Définir les autorisations de Pdfino règle ces restrictions. Gardez en tête que certains lecteurs ne les respectent pas.",
        },
      ],
      related: ["sign-pdf-iphone", "fill-pdf-form-iphone", "compress-pdf-iphone"],
    },
    {
      id: "remove-pages-pdf-iphone",
      slug: "supprimer-page-pdf-iphone",
      name: "Supprimer des pages d’un PDF",
      title: "Comment supprimer une page d’un PDF sur iPhone",
      description:
        "Supprimer une page d’un PDF et réorganiser les pages sur iPhone avec Aperçu, pas à pas. Et une méthode plus rapide pour en retirer plusieurs.",
      h1: "Comment supprimer une page d’un PDF sur iPhone",
      summary: "Supprimez, réorganisez ou gardez seulement les pages dont vous avez besoin, avec Aperçu ou Pdfino.",
      intro: [
        "Une page blanche venue du scanner, une page de garde dont personne n’a besoin, une page au mauvais endroit. Vous pouvez tout corriger sur votre iPhone sans toucher au reste du document.",
        "Voici la méthode intégrée dans Aperçu, puis une plus rapide quand il y a beaucoup de pages à retirer.",
      ],
      builtIn: {
        heading: "Supprimer des pages avec Aperçu",
        intro: "Aperçu sous iOS 26 permet de supprimer, déplacer et faire pivoter des pages depuis les vignettes.",
        steps: [
          OPEN_IN_PREVIEW,
          "Si vous ne voyez pas les vignettes des pages, touchez le nombre de pages.",
          "Maintenez le doigt sur la vignette de la page à retirer.",
          "Touchez « Supprimer la page ».",
          "Pour déplacer une page plutôt, maintenez le doigt sur sa vignette jusqu’à ce que le menu apparaisse, puis faites-la glisser au-dessus ou en dessous d’une autre page.",
        ],
      },
      pdfino: {
        heading: "La méthode plus rapide avec Pdfino",
        intro:
          "Supprimer des pages affiche chaque page dans une grille. Touchez toutes les pages à retirer et Pdfino indique combien seront supprimées et combien resteront.",
        steps: [
          "Ouvrez Pdfino et allez dans Supprimer des pages.",
          "Choisissez le PDF.",
          "Touchez chaque page à retirer.",
          "Vérifiez le nombre de pages restantes, puis enregistrez le nouveau PDF.",
        ],
        points: [
          "Retirez beaucoup de pages d’un seul coup",
          "Extraire des pages ne garde que les pages choisies",
          "Réorganiser les pages par glisser-déposer",
          "Faites aussi pivoter, recadrer et remplacer des pages",
        ],
      },
      tips: {
        heading: "Conseils pour modifier les pages",
        items: [
          "Dupliquez d’abord le PDF si vous risquez d’avoir besoin plus tard des pages retirées.",
          "Si vous n’avez besoin que de deux pages sur cinquante, extrayez-les plutôt que de supprimer les 48 autres.",
          "Après avoir retiré des pages, le fichier est souvent plus léger. Compressez-le s’il reste trop gros.",
          "Pdfino modifie les pages, pas les mots qu’elles contiennent. Il ne peut pas changer le texte existant d’un PDF.",
        ],
      },
      faqs: [
        {
          question: "Comment supprimer une page d’un PDF sur iPhone ?",
          answer:
            "Ouvrez le PDF dans Aperçu, affichez les vignettes en touchant le nombre de pages, maintenez le doigt sur la page et touchez « Supprimer la page ».",
        },
        {
          question: "Peut-on supprimer plusieurs pages à la fois ?",
          answer:
            "Dans Aperçu, vous retirez les pages une par une. Dans Supprimer des pages de Pdfino, vous les sélectionnez toutes et les retirez ensemble.",
        },
        {
          question: "Comment réorganiser les pages d’un PDF sur iPhone ?",
          answer:
            "Dans Aperçu, maintenez le doigt sur une vignette et faites-la glisser à sa nouvelle place. Réorganiser les pages de Pdfino fonctionne de la même façon et montre d’où vient chaque page.",
        },
        {
          question: "Peut-on annuler la suppression d’une page ?",
          answer: "Pdfino enregistre le résultat dans un nouveau PDF : votre fichier d’origine garde donc toutes ses pages.",
        },
      ],
      related: ["merge-pdf-iphone", "compress-pdf-iphone", "scan-document-iphone"],
    },
  ],
};
