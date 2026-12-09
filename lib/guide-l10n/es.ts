import type { GuideLocaleContent } from "@/lib/guideLocales";

// Spanish (Spain) guides. Same facts and structure as lib/guides.ts (English), written for Spanish
// searches measured with Google Suggest on 2026-12-09 ("escanear documento iphone",
// "firmar pdf iphone", "comprimir pdf iphone", "unir pdf iphone", "convertir foto a pdf iphone",
// "rellenar pdf iphone", "poner contraseña pdf iphone", "eliminar paginas pdf iphone").
// Apple's labels are quoted as Apple writes them in the Spanish iPhone User Guide for iOS 26
// (Vista Previa, Archivos, Notas, Marcación). Pdfino's tool names come from the app's Localizable.xcstrings.

const OPEN_IN_PREVIEW = "Abre la app Vista Previa y después tu PDF. Si está en Archivos, búscalo primero allí.";

export const es: GuideLocaleContent = {
  ui: {
    guides: "Guías",
    eyebrow: "Guía para iPhone",
    updated: "Actualizado el {date}, para iOS 26 y posteriores",
    questions: "Preguntas frecuentes",
    moreGuides: "Más guías de PDF para iPhone",
    allGuides: "Todas las guías",
    readGuide: "Leer la guía",
    language: "Idioma",
    skip: "Saltar al contenido principal",
    menu: "Abrir el menú",
    getApp: "Obtener la app",
    badgeAlt: "Descárgala en el App Store",
    homeLabel: "Pdfino, página de inicio",
    ctaTitle: "39 herramientas PDF **en tu bolsillo.**",
    ctaLead: "Descarga gratuita. Sin crear ninguna cuenta.",
    footerBlurb: "Herramientas PDF para iPhone y iPad. Tus documentos se quedan en tu dispositivo.",
    legal: "Legal",
    support: "Soporte",
    privacy: "Política de privacidad",
    terms: "Condiciones de uso",
  },
  index: {
    title: "Guías de PDF para iPhone: escanear, firmar y más",
    description:
      "Guías paso a paso para PDF en el iPhone: escanear, firmar, comprimir, unir, rellenar formularios, convertir fotos, poner contraseña y quitar páginas.",
    h1: "Guías de PDF para **iPhone.**",
    lead: "Pasos claros para las tareas con PDF que más se buscan. Cada guía muestra primero la forma gratuita que ya trae iOS y después la forma más rápida con Pdfino.",
  },
  guides: [
    {
      id: "scan-document-iphone",
      slug: "escanear-documento-iphone",
      name: "Escanear un documento a PDF",
      title: "Cómo escanear un documento con el iPhone y crear un PDF",
      description:
        "Escanear un documento con el iPhone y guardarlo como PDF con las apps Notas y Vista Previa, paso a paso. Y una forma más rápida, con filtros y OCR.",
      h1: "Cómo escanear un documento con el iPhone y crear un PDF",
      summary: "Convierte el papel en un PDF limpio de varias páginas con la cámara, usando Notas, Vista Previa o Pdfino.",
      intro: [
        "No necesitas un escáner para convertir una carta, un recibo o un contrato firmado en PDF. La cámara del iPhone detecta los bordes de la página, la endereza y guarda el resultado como un PDF que puedes enviar por correo o subir.",
        "A continuación verás las dos formas que ya trae iOS 26 y, después, un método más rápido para quien escanea a menudo y quiere limpiar, firmar o comprimir el archivo justo después.",
      ],
      builtIn: {
        heading: "Escanear con la app Notas",
        intro: "Notas está en todos los iPhone y su escáner guarda cada escaneo como un PDF dentro de una nota.",
        steps: [
          "Abre Notas y crea una nota nueva, o abre la nota en la que quieres el escaneo.",
          "Toca el botón “Archivos adjuntos” (el clip) y después “Escanear documentos”.",
          "Coloca el iPhone sobre la página. La captura sola cuando detecta los bordes. Para hacer la foto tú, desactiva la captura automática y toca el botón del obturador; después arrastra las esquinas y toca Conservar.",
          "Escanea las páginas siguientes de la misma manera. Usa las opciones Flash y Filtros si hay poca luz.",
          "Toca OK. El escaneo se guarda en la nota como PDF.",
          "Para sacar el PDF de Notas, abre el escaneo, toca el botón Compartir y elige “Guardar en Archivos”, Mail o Mensajes.",
        ],
      },
      alternative: {
        heading: "Escanear con la app Vista Previa",
        intro:
          "Desde iOS 26, el iPhone tiene la app Vista Previa para PDF, y escanea directamente a un archivo PDF en lugar de a una nota. Es útil cuando quieres que el escaneo acabe en Archivos.",
        steps: [
          "Abre la app Vista Previa.",
          "Toca “Escanear documentos”.",
          "Coloca la página en la pantalla. Se captura automáticamente, o toca Automático para cambiar a Manual y usa el botón del obturador.",
          "Escanea más páginas si las necesitas y toca una miniatura para recortar, girar o ajustar el color.",
          "Toca OK. Vista Previa crea el PDF, que puedes renombrar, mover o compartir.",
        ],
      },
      pdfino: {
        heading: "La forma más rápida con Pdfino",
        intro:
          "Pdfino usa el mismo escáner de la cámara del iPhone y deja todo el trabajo en un solo sitio: revisas las páginas, eliges un aspecto y terminas el documento sin saltar de una app a otra.",
        steps: [
          "Abre Pdfino y ve a Escanear PDF.",
          "Toca Escanear documento, o importa fotos que ya hiciste desde Fotos.",
          "Revisa las páginas: gira o elimina cualquiera, añade más y aplica a todas a la vez uno de los cuatro filtros (Original, B&N, Mejorar o Alto contraste).",
          "Crea el PDF y usa las acciones rápidas de debajo para comprimirlo, recortarlo, firmarlo, añadir una marca de agua, protegerlo, combinarlo o extraer su texto.",
        ],
        points: [
          "Cuatro filtros para papel descolorido o con sombras",
          "Del escaneo directo a comprimir, firmar o proteger",
          "OCR de PDF hace que el texto escaneado se pueda buscar",
          "Se procesa en tu iPhone, no se sube nada",
        ],
      },
      tips: {
        heading: "Consejos para un escaneo más nítido",
        items: [
          "Pon la página sobre una superficie oscura y plana para que los bordes destaquen.",
          "Escanea con luz natural uniforme y evita que tu sombra caiga sobre el papel.",
          "Sujeta el teléfono recto sobre la página, no en ángulo.",
          "Si quieres buscar o copiar el texto más tarde, aplica OCR al PDF terminado.",
          "Un escaneo de muchas páginas puede pesar bastante. Comprímelo antes de enviarlo por correo.",
        ],
      },
      faqs: [
        {
          question: "¿Tiene el iPhone un escáner de documentos integrado?",
          answer:
            "Sí. La app Notas tiene uno en “Archivos adjuntos” y después “Escanear documentos”. En iOS 26, la app Vista Previa también tiene un botón “Escanear documentos” que guarda el escaneo como archivo PDF.",
        },
        {
          question: "¿Cómo escaneo un documento a PDF con el iPhone gratis?",
          answer:
            "Usa Notas o Vista Previa. Las dos guardan los escaneos como PDF y vienen con iOS. Pdfino también es de descarga gratuita si quieres filtros y herramientas como comprimir y firmar en el mismo sitio.",
        },
        {
          question: "¿Dónde quedan los escaneos de Notas?",
          answer:
            "Se quedan dentro de la nota como PDF. Abre el escaneo y usa el botón Compartir para guardarlo en Archivos o enviarlo.",
        },
        {
          question: "¿Puedo hacer que un PDF escaneado permita búsquedas?",
          answer:
            "Un escaneo de cámara es una imagen de la página. Para buscar o copiar su texto, tienes que aplicarle reconocimiento de texto. En Pdfino, la herramienta OCR de PDF añade una capa de texto en la que se puede buscar y Extraer texto te da el texto en sí.",
        },
        {
          question: "¿Puedo escanear varias páginas en un solo PDF?",
          answer:
            "Sí. En Notas, Vista Previa y Pdfino sigues escaneando página tras página antes de tocar OK, y todas acaban en un único PDF.",
        },
      ],
      related: ["photo-to-pdf-iphone", "compress-pdf-iphone", "sign-pdf-iphone"],
    },
    {
      id: "sign-pdf-iphone",
      slug: "firmar-pdf-iphone",
      name: "Firmar un PDF",
      title: "Cómo firmar un PDF con el iPhone (gratis y sin apps)",
      description:
        "Firmar un PDF en el iPhone gratis con Marcación en Vista Previa o Archivos, paso a paso. Y una forma más rápida de poner firmas guardadas.",
      h1: "Cómo firmar un PDF con el iPhone",
      summary: "Añade tu firma manuscrita a cualquier PDF con Marcación, o ten firmas guardadas a mano en Pdfino.",
      intro: [
        "Te han enviado un PDF para firmar y no tienes impresora cerca. Buenas noticias: tu iPhone puede poner tu firma manuscrita en el documento en menos de un minuto, y puedes devolverlo enseguida.",
        "Aquí tienes la forma gratuita que ya trae iOS y, después, una rutina más rápida si firmas documentos a menudo.",
      ],
      builtIn: {
        heading: "Firmar con Marcación (integrada en iOS)",
        intro:
          "Marcación está disponible allí donde iOS abre un PDF, incluidos Vista Previa, Archivos y los adjuntos de Mail. Estos pasos usan Vista Previa en iOS 26.",
        steps: [
          OPEN_IN_PREVIEW,
          "Toca el botón Marcación para mostrar la barra de herramientas de Marcación.",
          "Toca el botón Añadir (el más) y después “Añadir firma”.",
          "Firma con el dedo. Toca Borrar para volver a intentarlo y después toca OK.",
          "Arrastra la firma hasta la línea de firma y pellizca o arrastra sus esquinas para cambiar el tamaño.",
          "Toca OK y usa el botón Compartir para enviar el PDF firmado por Mail, Mensajes o AirDrop.",
        ],
        note:
          "iOS recuerda las firmas que creas. La próxima vez, “Añadir firma” te deja elegir una, y “Añadir o eliminar firma” gestiona la lista.",
      },
      pdfino: {
        heading: "La forma más rápida con Pdfino",
        intro:
          "Firmar PDF en Pdfino está pensado para documentos con varias páginas que firmar, como contratos con iniciales en cada página.",
        steps: [
          "Abre Pdfino y ve a Firmar PDF.",
          "Dibuja tu firma o elige una de hasta cinco firmas guardadas.",
          "Elige el PDF que quieres firmar.",
          "Arrastra la firma a su sitio en una vista previa en vivo de la página y elige qué páginas la llevan.",
          "Guarda el PDF firmado y compártelo.",
        ],
        points: [
          "Hasta cinco firmas guardadas",
          "Firma varias páginas de una vez",
          "Firma justo después de escanear un documento en papel",
          "No se sube nada y no hay que crear una cuenta",
        ],
      },
      tips: {
        heading: "Consejos para una firma limpia",
        items: [
          "Gira el iPhone en horizontal antes de firmar para tener un espacio más ancho.",
          "Firma despacio. Una línea firme se parece más a tu firma con bolígrafo.",
          "Haz zoom en la página antes de colocar la firma para que quede justo sobre la línea.",
          "Si el formulario también pide tu nombre y la fecha, rellénalos primero y firma al final.",
          "Conserva el original sin firmar duplicándolo antes de firmar.",
        ],
      },
      faqs: [
        {
          question: "¿Puedo firmar un PDF en el iPhone gratis?",
          answer:
            "Sí. Marcación forma parte de iOS. Abre el PDF en Vista Previa o Archivos, toca Marcación, después el botón Añadir y “Añadir firma”.",
        },
        {
          question: "¿Cómo firmo un PDF adjunto en un correo?",
          answer:
            "Abre el adjunto en Mail y toca el botón Marcación, o guárdalo antes en Archivos. Después añade tu firma y responde con la copia firmada.",
        },
        {
          question: "¿Tiene validez legal una firma dibujada en el iPhone?",
          answer:
            "En muchos lugares se acepta una firma dibujada para acuerdos cotidianos, pero las normas dependen del país y del documento. Si tienes dudas, pregunta a quien te envió el PDF qué acepta. Algunos formularios oficiales deben imprimirse y firmarse a mano.",
        },
        {
          question: "¿Puedo guardar mi firma para la próxima vez?",
          answer:
            "Sí. iOS guarda las firmas que creas en Marcación. Pdfino guarda hasta cinco propias, listas para colocar.",
        },
        {
          question: "¿Puedo firmar más de una página a la vez?",
          answer:
            "Con Marcación colocas la firma página por página. En Firmar PDF de Pdfino eliges las páginas que quieres firmar y la firma se coloca en cada una de ellas.",
        },
      ],
      related: ["fill-pdf-form-iphone", "scan-document-iphone", "password-protect-pdf-iphone"],
    },
    {
      id: "compress-pdf-iphone",
      slug: "comprimir-pdf-iphone",
      name: "Comprimir un PDF",
      title: "Cómo comprimir un PDF con el iPhone y reducir su tamaño",
      description:
        "¿PDF demasiado grande para enviarlo? Reduce el tamaño del PDF en el iPhone con el regulador de Vista Previa, o comprime varios y compara antes y después.",
      h1: "Cómo comprimir un PDF con el iPhone",
      summary: "Reduce un PDF demasiado grande para enviarlo o subirlo, con Vista Previa o con cinco niveles de calidad en Pdfino.",
      intro: [
        "Los límites del correo, los formularios de subida y las apps de mensajería rechazan los archivos que superan cierto tamaño, y los PDF escaneados suelen ser los peores. Comprimir el PDF reduce las imágenes que contiene, de modo que el archivo pesa mucho menos y sigue siendo legible.",
        "iOS 26 ya puede hacer una versión básica de esto en Vista Previa. Si comprimes PDF con frecuencia, o necesitas saber el tamaño final antes de enviar, abajo tienes una forma más rápida.",
      ],
      builtIn: {
        heading: "Reducir el tamaño con Vista Previa",
        intro: "La app Vista Previa de iOS 26 tiene un regulador de tamaño en sus opciones de exportación.",
        steps: [
          OPEN_IN_PREVIEW,
          "Toca el botón “Menú de acciones” junto al nombre del archivo y después toca Exportar.",
          "Elige PDF como formato.",
          "Mueve el regulador hacia un tamaño de archivo menor.",
          "Guarda la copia exportada y comprueba su tamaño en Archivos antes de enviarla.",
        ],
        note:
          "En versiones anteriores de iOS no hay ninguna opción integrada para comprimir PDF. Lo mejor es actualizar a iOS 26 o usar una app.",
      },
      pdfino: {
        heading: "La forma más rápida con Pdfino",
        intro:
          "Comprimir PDF es para lo que se creó Pdfino en un principio. Te muestra el tamaño real antes y después, así sabes que el archivo va a pasar antes de enviarlo.",
        steps: [
          "Abre Pdfino y ve a Comprimir PDF.",
          "Elige un PDF o un lote entero.",
          "Elige un nivel de calidad, de Calidad máxima a Compresión extrema.",
          "Comprime, comprueba los tamaños de antes y después y comparte o guarda los archivos más pequeños.",
        ],
        points: [
          "Cinco niveles de calidad",
          "Compresión por lotes de varios PDF",
          "Tamaños reales de antes y después",
          "Pídele a Siri que comprima un PDF",
        ],
      },
      tips: {
        heading: "Consejos para un PDF más pequeño",
        items: [
          "Empieza con un ajuste intermedio. Sube la compresión solo si el archivo sigue siendo demasiado grande.",
          "Los escaneos y los PDF con muchas fotos son los que más se reducen. Los PDF solo de texto ya son pequeños.",
          "Haz zoom en la letra pequeña después de comprimir para asegurarte de que sigue nítida.",
          "Quita antes las páginas que no necesites. Menos páginas significa un archivo más pequeño.",
          "Conserva el original hasta que la copia más pequeña haya llegado a su destino.",
        ],
      },
      faqs: [
        {
          question: "¿Puedo comprimir un PDF en el iPhone sin una app?",
          answer:
            "En iOS 26, sí. Abre el PDF en Vista Previa, toca el menú de acciones, toca Exportar, elige PDF y usa el regulador para reducir el tamaño del archivo.",
        },
        {
          question: "¿Por qué pesa tanto mi PDF?",
          answer:
            "Normalmente por las imágenes. Una página escaneada es una foto completa del papel, así que un escaneo de diez páginas lleva diez fotos. La compresión hace esas imágenes más ligeras.",
        },
        {
          question: "¿Bajará la calidad si comprimo un PDF?",
          answer:
            "Una compresión más fuerte hace las imágenes más borrosas. Un ajuste equilibrado suele mantener el texto fácil de leer y reducir mucho el tamaño. Comprueba el resultado antes de enviarlo.",
        },
        {
          question: "¿Puedo comprimir varios PDF a la vez?",
          answer: "Sí, en Pdfino. Elige un lote de PDF y todos se comprimen con el nivel de calidad que elijas.",
        },
        {
          question: "¿Se suben mis archivos para comprimirlos?",
          answer: "Ni con Vista Previa ni con Pdfino. Los dos comprimen el PDF en tu iPhone.",
        },
      ],
      related: ["merge-pdf-iphone", "remove-pages-pdf-iphone", "scan-document-iphone"],
    },
    {
      id: "merge-pdf-iphone",
      slug: "unir-pdf-iphone",
      name: "Unir PDF",
      title: "Cómo unir PDF con el iPhone en un solo archivo",
      description:
        "Une varios PDF en uno con el iPhone usando Archivos o Vista Previa, paso a paso. Y una forma más rápida de combinarlos en el orden exacto que quieras.",
      h1: "Cómo unir PDF con el iPhone",
      summary: "Combina varios PDF en un solo archivo con Archivos o Vista Previa, o arrástralos para ordenarlos en Pdfino.",
      intro: [
        "Las solicitudes, los informes de gastos y los formularios del colegio suelen pedir un solo PDF, y tú tienes tres o cuatro. Puedes unirlos en tu iPhone sin ordenador.",
        "Aquí tienes las dos formas integradas y, después, una más rápida que te deja fijar el orden antes de combinar.",
      ],
      builtIn: {
        heading: "Unir con la app Archivos",
        intro: "Archivos puede convertir varios archivos seleccionados en un PDF nuevo.",
        steps: [
          "Abre Archivos y ve a la carpeta con tus PDF. Si están repartidos, muévelos antes a una sola carpeta.",
          "Toca el botón Más (los tres puntos) y después Seleccionar.",
          "Selecciona los PDF en el orden en que quieres combinarlos.",
          "Toca el botón Más de la esquina inferior derecha y busca la opción que crea un PDF.",
          "Aparece un PDF nuevo en la misma carpeta. Para renombrarlo, mantenlo pulsado y toca Renombrar.",
        ],
        note: "Archivos combina los archivos seleccionados en su propio orden, así que ponles antes los nombres 1, 2, 3 si el orden importa.",
      },
      alternative: {
        heading: "Añadir páginas de otro PDF en Vista Previa",
        intro: "En iOS 26 también puedes insertar un segundo archivo dentro de un PDF abierto en Vista Previa.",
        steps: [
          OPEN_IN_PREVIEW,
          "Si no ves las miniaturas de las páginas, toca el número de páginas.",
          "Mantén pulsada la miniatura de la página después de la cual deben ir las páginas nuevas.",
          "Toca “Insertar desde archivo” y elige el PDF o la imagen que quieres añadir.",
        ],
      },
      pdfino: {
        heading: "La forma más rápida con Pdfino",
        intro:
          "Combinar PDF muestra cada archivo con su número de páginas y te deja arrastrarlos al orden que quieras antes de combinar nada.",
        steps: [
          "Abre Pdfino y ve a Combinar PDF.",
          "Añade dos o más PDF.",
          "Arrastra los archivos al orden correcto. Cada uno indica cuántas páginas aporta.",
          "Toca Combinar y guarda o comparte el PDF combinado.",
        ],
        points: [
          "Arrastra para fijar el orden",
          "Número de páginas visible en cada archivo",
          "Comprime el PDF combinado justo después",
          "Se procesa en tu iPhone",
        ],
      },
      tips: {
        heading: "Consejos para unir PDF",
        items: [
          "Comprueba el orden de las páginas en el archivo terminado antes de enviarlo.",
          "Un PDF combinado puede pesar mucho. Comprímelo si un correo o una subida lo rechaza.",
          "Quita las páginas en blanco o duplicadas antes de combinar para no arrastrarlas.",
          "Ponle al archivo combinado un nombre claro, como el del formulario y tu apellido.",
        ],
      },
      faqs: [
        {
          question: "¿Puedo unir PDF en el iPhone sin una app?",
          answer:
            "Sí. En Archivos, selecciona los PDF, toca el botón Más y elige la opción que crea un PDF. En iOS 26 también puedes usar “Insertar desde archivo” en Vista Previa.",
        },
        {
          question: "¿Cómo controlo el orden de los PDF combinados?",
          answer:
            "En Archivos, el orden sigue la forma en que están ordenados los archivos, así que ayuda renombrarlos con números. En Pdfino arrastras los archivos al orden que quieras.",
        },
        {
          question: "¿Puedo combinar fotos y PDF?",
          answer:
            "Archivos puede crear un PDF a partir de una mezcla de imágenes y PDF, y “Insertar desde archivo” de Vista Previa también acepta imágenes. En Pdfino, convierte las fotos en PDF con Imágenes a PDF y después combínalas.",
        },
        {
          question: "¿Hay un límite de PDF que se pueden unir?",
          answer: "No hay un número fijo. Los archivos muy grandes tardan más y dan un PDF más pesado, que puedes comprimir después.",
        },
      ],
      related: ["compress-pdf-iphone", "remove-pages-pdf-iphone", "photo-to-pdf-iphone"],
    },
    {
      id: "photo-to-pdf-iphone",
      slug: "convertir-foto-a-pdf-iphone",
      name: "Convertir una foto a PDF",
      title: "Cómo convertir una foto a PDF con el iPhone",
      description:
        "Convierte fotos e imágenes a PDF con el iPhone usando la app Archivos o Imprimir, paso a paso. Y una forma más rápida de ordenar muchas fotos.",
      h1: "Cómo convertir una foto a PDF con el iPhone",
      summary: "Convierte una imagen o un conjunto de fotos en un PDF, en el orden que elijas.",
      intro: [
        "Muchos formularios y portales solo aceptan PDF, y el documento que necesitas es una foto de tu fototeca. Convertir una imagen a PDF en el iPhone lleva unos pocos toques.",
        "Aquí tienes dos formas integradas y, después, una más rápida para varias fotos a la vez.",
      ],
      builtIn: {
        heading: "Convertir con la app Archivos",
        intro: "Archivos puede crear un PDF a partir de imágenes, pero las fotos tienen que estar antes en Archivos.",
        steps: [
          "En Fotos, selecciona las imágenes, toca el botón Compartir y elige “Guardar en Archivos”. Escoge una carpeta.",
          "Abre Archivos y ve a esa carpeta.",
          "Para una sola imagen, mantenla pulsada y elige en el menú la opción que crea un PDF.",
          "Para varias, toca el botón Más, toca Seleccionar, selecciona las imágenes, toca el botón Más de la parte inferior y elige la opción que crea un PDF.",
          "El PDF nuevo aparece en la misma carpeta, listo para renombrar y compartir.",
        ],
      },
      alternative: {
        heading: "Convertir con Imprimir",
        intro: "La vista previa de impresión se puede guardar como PDF sin necesidad de una impresora.",
        steps: [
          "En Fotos, selecciona las imágenes y toca el botón Compartir.",
          "Toca Imprimir.",
          "En la vista previa de impresión, separa dos dedos sobre la primera página para abrirla como PDF.",
          "Toca el botón Compartir y elige “Guardar en Archivos” o envíalo.",
        ],
      },
      pdfino: {
        heading: "La forma más rápida con Pdfino",
        intro: "Imágenes a PDF toma las fotos directamente de tu fototeca, así que no hay que dar el rodeo por Archivos.",
        steps: [
          "Abre Pdfino y ve a Imágenes a PDF.",
          "Elige las imágenes de tu fototeca.",
          "Arrástralas al orden que quieras. Cada una se convierte en una página.",
          "Toca Crear PDF y guárdalo o compártelo.",
        ],
        points: [
          "Elige las fotos directamente de tu fototeca",
          "Arrastra las páginas para ordenarlas",
          "Funciona con JPEG, PNG y HEIC",
          "Escanear PDF también importa fotos, con filtros",
        ],
      },
      tips: {
        heading: "Consejos para un buen PDF de fotos",
        items: [
          "Si la foto es de una página de papel, escanearla da una página más plana y limpia que una foto normal.",
          "Recorta la mesa y el fondo antes de convertir.",
          "Muchas fotos dan un PDF grande. Comprímelo antes de subirlo.",
          "Pon las páginas en orden antes de convertir. Es más rápido que reordenarlas después.",
        ],
      },
      faqs: [
        {
          question: "¿Cómo guardo una imagen como PDF en el iPhone?",
          answer:
            "Guarda la imagen en Archivos, mantenla pulsada y elige la opción que crea un PDF. También puedes usar Imprimir desde el menú Compartir y separar los dedos sobre la vista previa para obtener un PDF.",
        },
        {
          question: "¿Puedo poner varias fotos en un solo PDF?",
          answer:
            "Sí. Selecciónalas juntas en Archivos y elige la opción que crea un PDF, o elígelas todas en Imágenes a PDF de Pdfino y arrástralas al orden que quieras.",
        },
        {
          question: "¿Baja la calidad al convertir una foto a PDF?",
          answer: "No, la imagen se coloca en el PDF tal cual. Si el archivo resulta demasiado grande, comprime el PDF.",
        },
        {
          question: "¿Puedo convertir un PDF otra vez en imágenes?",
          answer: "Sí. La herramienta PDF a imágenes de Pdfino exporta las páginas como PNG o JPEG.",
        },
      ],
      related: ["scan-document-iphone", "merge-pdf-iphone", "compress-pdf-iphone"],
    },
    {
      id: "fill-pdf-form-iphone",
      slug: "rellenar-pdf-iphone",
      name: "Rellenar un formulario PDF",
      title: "Cómo rellenar un PDF con el iPhone (formularios)",
      description:
        "Rellenar formularios PDF en el iPhone con Vista Previa y Autorrelleno, paso a paso, y qué hacer cuando un formulario PDF no te deja escribir en él.",
      h1: "Cómo rellenar un PDF con el iPhone",
      summary: "Escribe en formularios PDF con Autorrelleno y soluciona los formularios que no te dejan escribir.",
      intro: [
        "Te llega un formulario PDF por correo y tienes que devolverlo rellenado hoy. En el iPhone puedes escribir en él, firmarlo y devolverlo sin imprimir nada.",
        "Hay dos tipos de formularios PDF. Los rellenables tienen campos reales que puedes tocar. Los planos son solo una imagen de un formulario, así que colocas cuadros de texto encima. Abajo se explican los dos.",
      ],
      builtIn: {
        heading: "Rellenar un formulario con Vista Previa y Autorrelleno",
        intro: "En iOS 26, Vista Previa rellena formularios y puede sugerir tus datos a partir de tu tarjeta de contacto.",
        steps: [
          OPEN_IN_PREVIEW,
          "Toca el botón “Rellenar formulario”.",
          "Toca un campo y escribe, o toca una sugerencia de Autorrelleno encima del teclado. Autorrelleno usa “Mi tarjeta” de Contactos.",
          "Si un campo no admite texto, toca el botón Añadir, elige “Añadir cuadro de formulario de texto” y arrastra el cuadro a su sitio.",
          "Para firmar, toca el botón Añadir y elige “Añadir firma”.",
          "Toca OK y después comparte el PDF rellenado.",
        ],
        note: "Rellena primero tu propia “Mi tarjeta” en Contactos. Así Autorrelleno podrá poner tu nombre, dirección, teléfono y correo en los campos correctos.",
      },
      pdfino: {
        heading: "La forma más rápida con Pdfino",
        intro:
          "Rellenar formularios en Pdfino encuentra todos los campos rellenables del PDF y lleva la cuenta de lo que ya está hecho, para que no se te escape nada en un formulario largo.",
        steps: [
          "Abre Pdfino y ve a Rellenar formularios.",
          "Elige el formulario PDF. Pdfino indica cuántos campos ha encontrado.",
          "Rellena los campos en la propia página y mira cómo sube el contador de campos rellenados.",
          "Guarda el formulario y después fírmalo con Firmar PDF o bloquéalo con Proteger PDF.",
        ],
        points: [
          "Encuentra todos los campos rellenables",
          "Muestra cuántos campos están rellenados",
          "Aplanar PDF fija las respuestas en su sitio",
          "Firma y protege en la misma app",
        ],
      },
      tips: {
        heading: "Si no puedes rellenar un formulario PDF en el iPhone",
        items: [
          "Lo más probable es que el formulario sea plano, sin campos reales. Usa “Añadir cuadro de formulario de texto” en Marcación o Vista Previa y coloca tu texto sobre las líneas. Pdfino te avisa cuando no encuentra campos de formulario.",
          "El formulario está bloqueado. Si el PDF pide una contraseña o impide la edición, necesitas la contraseña de quien te lo envió. Desbloquear PDF de Pdfino la quita en cuanto introduces esa contraseña.",
          "El formulario se abrió en un visor que solo lo muestra, como una vista previa web. Guárdalo antes en Archivos y ábrelo después en Vista Previa.",
          "Las respuestas escritas desaparecen en otra app. Aplana el PDF antes de enviarlo para que todos los lectores muestren las mismas respuestas.",
        ],
      },
      faqs: [
        {
          question: "¿Por qué no puedo rellenar un formulario PDF en mi iPhone?",
          answer:
            "Normalmente porque el formulario no tiene campos rellenables y no hay nada que tocar. Añade cuadros de texto encima con “Añadir cuadro de formulario de texto”. Si el PDF tiene contraseña, necesitas la contraseña primero.",
        },
        {
          question: "¿Cómo sé si un formulario PDF es rellenable?",
          answer:
            "Toca un campo en blanco. Si aparece un cursor y se abre el teclado, es rellenable. Rellenar formularios de Pdfino también te dice cuántos campos ha encontrado.",
        },
        {
          question: "¿Puede Autorrelleno rellenar formularios PDF en el iPhone?",
          answer: "Sí. Toca el botón Autorrelleno o “Rellenar formulario”, toca un campo y elige una sugerencia. Usa los datos de “Mi tarjeta” en Contactos.",
        },
        {
          question: "¿Puedo firmar el formulario después de rellenarlo?",
          answer: "Sí. Usa el botón Añadir y “Añadir firma” en Vista Previa o Marcación, o Firmar PDF de Pdfino.",
        },
        {
          question: "¿Puede Pdfino cambiar el texto que ya está impreso en un PDF?",
          answer:
            "No. Pdfino rellena campos de formulario, anota y añade firmas y marcas de agua, pero no edita el texto existente de un PDF.",
        },
      ],
      related: ["sign-pdf-iphone", "password-protect-pdf-iphone", "scan-document-iphone"],
    },
    {
      id: "password-protect-pdf-iphone",
      slug: "poner-contrasena-pdf-iphone",
      name: "Poner contraseña a un PDF",
      title: "Cómo poner contraseña a un PDF con el iPhone",
      description:
        "Bloquea un PDF con contraseña en el iPhone con Vista Previa, paso a paso. Y cómo quitar una contraseña que conoces y limitar lo que se puede hacer con él.",
      h1: "Cómo poner contraseña a un PDF con el iPhone",
      summary: "Bloquea un PDF con contraseña antes de compartirlo y desbloquea uno cuando conozcas la contraseña.",
      intro: [
        "Los extractos bancarios, los contratos y los escaneos de documentos de identidad no deberían circular como archivos abiertos. Una contraseña en el PDF hace que solo puedan abrirlo las personas a las que se la des.",
        "En iOS 26, Vista Previa puede bloquear un PDF. Aquí tienes esos pasos y cómo quitar una contraseña que conoces.",
      ],
      builtIn: {
        heading: "Bloquear un PDF con Vista Previa",
        intro: "Vista Previa en iOS 26 tiene una opción Bloquear para los PDF.",
        steps: [
          OPEN_IN_PREVIEW,
          "Para conservar también una copia abierta, toca primero el botón “Menú de acciones” y después Duplicar.",
          "Toca el botón “Menú de acciones” junto al nombre del archivo y después Bloquear.",
          "Activa “Solicitar contraseña” y escribe la misma contraseña en Contraseña y en Verificar.",
          "Toca OK. A partir de ahora el PDF pedirá la contraseña cada vez que se abra.",
        ],
        note: "Envía la contraseña por un canal distinto al del archivo, por ejemplo el PDF por correo y la contraseña por mensaje de texto.",
      },
      pdfino: {
        heading: "La forma más rápida con Pdfino",
        intro: "Proteger PDF añade la contraseña en una sola pantalla, y Desbloquear PDF la quita cuando la conoces.",
        steps: [
          "Abre Pdfino y ve a Proteger PDF.",
          "Elige el PDF.",
          "Escribe una contraseña. El medidor de seguridad te dice si es débil.",
          "Guarda el PDF protegido y compártelo.",
        ],
        points: [
          "Medidor de seguridad de la contraseña",
          "Desbloquear PDF quita una contraseña que conoces",
          "Establecer permisos limita la impresión y la copia",
          "Quitar metadatos antes de compartir",
        ],
      },
      tips: {
        heading: "Consejos para una contraseña de PDF segura",
        items: [
          "Usa una contraseña larga, como tres o cuatro palabras al azar.",
          "Guarda la contraseña en tu gestor de contraseñas. Una contraseña de PDF olvidada no se puede recuperar.",
          "No pongas nunca la contraseña en el mismo correo que el archivo.",
          "Para quitar una contraseña, abre el PDF con ella y usa después Desbloquear PDF en Pdfino. Ninguna herramienta debería decir que descifra una contraseña que no conoces.",
        ],
      },
      faqs: [
        {
          question: "¿Puedo poner contraseña a un PDF en el iPhone gratis?",
          answer: "Sí, en iOS 26. Abre el PDF en Vista Previa, toca el menú de acciones, toca Bloquear, activa “Solicitar contraseña” e introduce la contraseña.",
        },
        {
          question: "¿Cómo quito la contraseña de un PDF en el iPhone?",
          answer:
            "Necesitas la contraseña actual. En Pdfino, abre Desbloquear PDF, elige el archivo e introduce la contraseña para guardar una copia desbloqueada. Pdfino no puede abrir un PDF cuya contraseña no conoces.",
        },
        {
          question: "¿Funcionará la contraseña también en un ordenador?",
          answer: "Sí. La contraseña se guarda en el propio PDF, así que cualquier lector de PDF la pide.",
        },
        {
          question: "¿Puedo impedir que otras personas impriman o copien mi PDF?",
          answer: "La herramienta Establecer permisos de Pdfino fija esas restricciones. Ten en cuenta que algunos lectores no las respetan.",
        },
      ],
      related: ["sign-pdf-iphone", "fill-pdf-form-iphone", "compress-pdf-iphone"],
    },
    {
      id: "remove-pages-pdf-iphone",
      slug: "eliminar-paginas-pdf-iphone",
      name: "Eliminar páginas de un PDF",
      title: "Cómo eliminar páginas de un PDF con el iPhone",
      description:
        "Elimina y reordena páginas de un PDF en el iPhone con Vista Previa, paso a paso. Y una forma más rápida de quitar varias páginas o conservar solo algunas.",
      h1: "Cómo eliminar páginas de un PDF con el iPhone",
      summary: "Elimina, reordena o conserva solo las páginas que necesitas, con Vista Previa o Pdfino.",
      intro: [
        "Una página en blanco del escáner, una portada que nadie necesita, una página en el sitio equivocado. Puedes arreglarlo todo en tu iPhone sin tocar el resto del documento.",
        "Aquí tienes la forma integrada en Vista Previa y, después, una más rápida cuando hay muchas páginas que quitar.",
      ],
      builtIn: {
        heading: "Eliminar páginas con Vista Previa",
        intro: "Vista Previa en iOS 26 te deja eliminar, mover y girar páginas desde las miniaturas.",
        steps: [
          OPEN_IN_PREVIEW,
          "Si no ves las miniaturas de las páginas, toca el número de páginas.",
          "Mantén pulsada la miniatura de la página que quieres quitar.",
          "Toca “Eliminar página”.",
          "Para mover una página en lugar de eliminarla, mantén pulsada su miniatura hasta que aparezca el menú y arrástrala por encima o por debajo de otra página.",
        ],
      },
      pdfino: {
        heading: "La forma más rápida con Pdfino",
        intro:
          "Eliminar páginas muestra todas las páginas en una cuadrícula. Toca todas las que quieras quitar y Pdfino te dice cuántas se van a eliminar y cuántas quedan.",
        steps: [
          "Abre Pdfino y ve a Eliminar páginas.",
          "Elige el PDF.",
          "Toca cada página que quieras quitar.",
          "Comprueba cuántas páginas quedan y guarda el PDF nuevo.",
        ],
        points: [
          "Quita muchas páginas de una sola vez",
          "Extraer páginas conserva solo las páginas que elijas",
          "Reordenar páginas arrastrando",
          "También puedes girar, recortar y reemplazar páginas",
        ],
      },
      tips: {
        heading: "Consejos para editar páginas",
        items: [
          "Duplica antes el PDF si puedes necesitar más tarde las páginas que quites.",
          "Si solo necesitas dos páginas de cincuenta, extráelas en lugar de eliminar las otras 48.",
          "Tras quitar páginas, el archivo suele pesar menos. Comprímelo si aún es demasiado grande.",
          "Pdfino edita páginas, no las palabras que hay en ellas. No puede cambiar el texto existente de un PDF.",
        ],
      },
      faqs: [
        {
          question: "¿Cómo elimino una página de un PDF en el iPhone?",
          answer:
            "Abre el PDF en Vista Previa, muestra las miniaturas tocando el número de páginas, mantén pulsada la página y toca “Eliminar página”.",
        },
        {
          question: "¿Puedo eliminar varias páginas a la vez?",
          answer: "En Vista Previa quitas las páginas de una en una. En Eliminar páginas de Pdfino las seleccionas todas y se quitan juntas.",
        },
        {
          question: "¿Cómo reordeno las páginas de un PDF en el iPhone?",
          answer:
            "En Vista Previa, mantén pulsada una miniatura y arrástrala a su nuevo sitio. Reordenar páginas de Pdfino funciona igual y muestra de dónde viene cada página.",
        },
        {
          question: "¿Puedo deshacer la eliminación de una página?",
          answer: "Pdfino guarda el resultado como un PDF nuevo, así que tu archivo original conserva todas las páginas.",
        },
      ],
      related: ["merge-pdf-iphone", "compress-pdf-iphone", "scan-document-iphone"],
    },
  ],
};
