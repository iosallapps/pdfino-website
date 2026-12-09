import type { GuideLocaleContent } from "@/lib/guideLocales";

// Brazilian Portuguese guides. Same facts and structure as lib/guides.ts (English), written for
// Brazilian searches measured with Google Suggest on 2026-12-09 ("escanear documento iphone",
// "assinar pdf iphone", "comprimir pdf iphone", "juntar pdf iphone", "transformar foto em pdf iphone",
// "preencher pdf iphone", "colocar senha em pdf iphone", "excluir pagina pdf iphone").
// Apple's labels are quoted as Apple writes them in the Brazilian Portuguese iPhone User Guide for
// iOS 26 (Pré-Visualização, Arquivos, Notas, Marcação). Pdfino's tool names come from the app's
// Localizable.xcstrings.

const OPEN_IN_PREVIEW = "Abra o app Pré-Visualização e depois o seu PDF. Se ele estiver em Arquivos, procure-o lá primeiro.";

export const ptBR: GuideLocaleContent = {
  ui: {
    guides: "Guias",
    eyebrow: "Guia para iPhone",
    updated: "Atualizado em {date}, para iOS 26 e posterior",
    questions: "Perguntas frequentes",
    moreGuides: "Mais guias de PDF para iPhone",
    allGuides: "Todos os guias",
    readGuide: "Ler o guia",
    language: "Idioma",
    skip: "Pular para o conteúdo principal",
    menu: "Abrir o menu",
    getApp: "Baixar o app",
    badgeAlt: "Baixe na App Store",
    homeLabel: "Pdfino, página inicial",
    ctaTitle: "39 ferramentas de PDF **no seu bolso.**",
    ctaLead: "Download grátis. Sem precisar criar conta.",
    footerBlurb: "Ferramentas de PDF para iPhone e iPad. Seus documentos ficam no seu aparelho.",
    legal: "Jurídico",
    support: "Suporte",
    privacy: "Política de Privacidade",
    terms: "Termos de Uso",
  },
  index: {
    title: "Guias de PDF para iPhone: escanear, assinar e mais",
    description:
      "Guias passo a passo para PDF no iPhone: escanear, assinar, comprimir, juntar, preencher formulários, converter fotos, colocar senha e apagar páginas.",
    h1: "Guias de PDF para **iPhone.**",
    lead: "Passos claros para as tarefas com PDF mais procuradas. Cada guia mostra primeiro o jeito grátis que já vem no iOS e depois o jeito mais rápido com o Pdfino.",
  },
  guides: [
    {
      id: "scan-document-iphone",
      slug: "escanear-documento-iphone",
      name: "Escanear um documento para PDF",
      title: "Como escanear um documento no iPhone e criar um PDF",
      description:
        "Escaneie um documento no iPhone e salve como PDF com os apps Notas e Pré-Visualização, passo a passo. Mais um jeito mais rápido, com filtros e OCR.",
      h1: "Como escanear um documento no iPhone e criar um PDF",
      summary: "Transforme papel em um PDF limpo de várias páginas com a câmera, usando Notas, Pré-Visualização ou o Pdfino.",
      intro: [
        "Você não precisa de um scanner para transformar uma carta, um recibo ou um contrato assinado em PDF. A câmera do iPhone encontra as bordas da página, endireita a imagem e salva o resultado como um PDF que você pode enviar por e-mail ou subir em um site.",
        "Abaixo estão os dois jeitos que já vêm no iOS 26 e, depois, um fluxo mais rápido para quem escaneia com frequência e quer limpar, assinar ou comprimir o arquivo logo em seguida.",
      ],
      builtIn: {
        heading: "Escanear com o app Notas",
        intro: "O Notas está em todo iPhone, e o scanner dele salva cada escaneamento como PDF dentro de uma nota.",
        steps: [
          "Abra o Notas e crie uma nota nova, ou abra a nota onde o escaneamento deve ficar.",
          "Toque no botão Anexos (o clipe) e depois em Escanear Documentos.",
          "Posicione o iPhone sobre a página. Ele captura a página sozinho quando encontra as bordas. Para tirar a foto você mesmo, desative a captura automática e toque no botão do obturador; depois arraste os cantos e toque em Manter.",
          "Escaneie as próximas páginas do mesmo jeito. Use as opções Flash e Filtros se a luz estiver ruim.",
          "Toque em OK. O escaneamento é salvo na nota como PDF.",
          "Para tirar o PDF do Notas, abra o escaneamento, toque no botão Compartilhar e escolha “Salvar em Arquivos”, Mail ou Mensagens.",
        ],
      },
      alternative: {
        heading: "Escanear com o app Pré-Visualização",
        intro:
          "Desde o iOS 26, o iPhone tem o app Pré-Visualização para PDFs, que escaneia direto para um arquivo PDF em vez de uma nota. Isso é útil quando o escaneamento deve acabar em Arquivos.",
        steps: [
          "Abra o app Pré-Visualização.",
          "Toque em Escanear Documentos.",
          "Posicione a página na tela. Ela é capturada automaticamente, ou toque em Automático para mudar para Manual e use o botão do obturador.",
          "Escaneie mais páginas se precisar e depois toque em uma miniatura para recortar, girar ou ajustar a cor.",
          "Toque em OK. O Pré-Visualização cria o PDF, que você pode renomear, mover ou compartilhar.",
        ],
      },
      pdfino: {
        heading: "O jeito mais rápido com o Pdfino",
        intro:
          "O Pdfino usa o mesmo scanner da câmera do iPhone e mantém o trabalho todo em um só lugar: você revisa as páginas, escolhe um visual e termina o documento sem pular de app em app.",
        steps: [
          "Abra o Pdfino e vá em Escanear PDF.",
          "Toque em Escanear documento ou importe fotos que você já tirou, a partir de Fotos.",
          "Revise as páginas: gire ou apague qualquer uma, adicione mais e aplique a todas de uma vez um dos quatro filtros (Original, P&B, Aprimorar ou Alto contraste).",
          "Crie o PDF e use as ações rápidas logo abaixo para comprimir, recortar, assinar, adicionar uma marca d'água, proteger, mesclar ou extrair o texto dele.",
        ],
        points: [
          "Quatro filtros para papel desbotado ou com sombra",
          "Do escaneamento direto para comprimir, assinar ou proteger",
          "OCR de PDF deixa o texto escaneado pesquisável",
          "Processado no seu iPhone, nada é enviado",
        ],
      },
      tips: {
        heading: "Dicas para um escaneamento mais nítido",
        items: [
          "Coloque a página sobre uma superfície escura e plana para as bordas se destacarem.",
          "Escaneie com luz natural uniforme e evite a sua sombra sobre o papel.",
          "Segure o celular reto sobre a página, sem inclinar.",
          "Para um texto que você queira pesquisar ou copiar depois, aplique OCR no PDF pronto.",
          "Um escaneamento com muitas páginas pode ficar grande. Comprima antes de enviar por e-mail.",
        ],
      },
      faqs: [
        {
          question: "O iPhone tem um scanner de documentos integrado?",
          answer:
            "Tem. O app Notas tem um em Anexos e depois Escanear Documentos. No iOS 26, o app Pré-Visualização também tem um botão Escanear Documentos que salva o escaneamento como arquivo PDF.",
        },
        {
          question: "Como escanear um documento para PDF no iPhone de graça?",
          answer:
            "Use o Notas ou o Pré-Visualização. Os dois salvam os escaneamentos como PDF e já vêm com o iOS. O Pdfino também é grátis para baixar, se você quiser filtros e ferramentas como comprimir e assinar no mesmo lugar.",
        },
        {
          question: "Para onde vão os escaneamentos do Notas?",
          answer:
            "Eles ficam dentro da nota, como PDF. Abra o escaneamento e use o botão Compartilhar para salvar em Arquivos ou enviar.",
        },
        {
          question: "Posso deixar um PDF escaneado pesquisável?",
          answer:
            "Um escaneamento de câmera é uma imagem da página. Para pesquisar ou copiar o texto, é preciso aplicar reconhecimento de texto. No Pdfino, a ferramenta OCR de PDF adiciona uma camada de texto pesquisável e Extrair texto entrega o próprio texto.",
        },
        {
          question: "Posso escanear várias páginas em um único PDF?",
          answer:
            "Pode. No Notas, no Pré-Visualização e no Pdfino você continua escaneando página após página antes de tocar em OK, e todas acabam em um único PDF.",
        },
      ],
      related: ["photo-to-pdf-iphone", "compress-pdf-iphone", "sign-pdf-iphone"],
    },
    {
      id: "sign-pdf-iphone",
      slug: "assinar-pdf-iphone",
      name: "Assinar um PDF",
      title: "Como assinar um PDF no iPhone (grátis, sem instalar nada)",
      description:
        "Assine um PDF no iPhone de graça com a Marcação no Pré-Visualização ou em Arquivos, passo a passo. Mais um jeito rápido de usar assinaturas salvas.",
      h1: "Como assinar um PDF no iPhone",
      summary: "Adicione sua assinatura manuscrita a qualquer PDF com a Marcação, ou deixe assinaturas salvas à mão no Pdfino.",
      intro: [
        "Alguém mandou um PDF para você assinar e não há impressora por perto. Boa notícia: o seu iPhone coloca a sua assinatura manuscrita no documento em menos de um minuto, e você já pode devolvê-lo.",
        "Aqui está o jeito grátis que já vem no iOS, seguido de uma rotina mais rápida para quem assina documentos com frequência.",
      ],
      builtIn: {
        heading: "Assinar com a Marcação (já vem no iOS)",
        intro:
          "A Marcação está disponível em qualquer lugar onde o iOS abre um PDF, incluindo o Pré-Visualização, o Arquivos e os anexos do Mail. Estes passos usam o Pré-Visualização no iOS 26.",
        steps: [
          OPEN_IN_PREVIEW,
          "Toque no botão Marcação para mostrar a barra de ferramentas de Marcação.",
          "Toque no botão Adicionar (o sinal de mais) e depois em Adicionar Assinatura.",
          "Assine com o dedo. Toque em Limpar para tentar de novo e depois em OK.",
          "Arraste a assinatura até a linha de assinatura e use o gesto de pinça ou arraste os cantos para mudar o tamanho.",
          "Toque em OK e use o botão Compartilhar para enviar o PDF assinado por Mail, Mensagens ou AirDrop.",
        ],
        note:
          "O iOS lembra as assinaturas que você cria. Da próxima vez, Adicionar Assinatura deixa você escolher uma, e Adicionar ou Remover Assinatura gerencia a lista.",
      },
      pdfino: {
        heading: "O jeito mais rápido com o Pdfino",
        intro:
          "Assinar PDF no Pdfino foi feito para documentos com várias páginas para assinar, como contratos com rubrica em todas as páginas.",
        steps: [
          "Abra o Pdfino e vá em Assinar PDF.",
          "Desenhe a sua assinatura ou escolha uma de até cinco assinaturas salvas.",
          "Escolha o PDF que você quer assinar.",
          "Arraste a assinatura para o lugar certo em uma pré-visualização ao vivo da página e escolha quais páginas recebem a assinatura.",
          "Salve o PDF assinado e compartilhe.",
        ],
        points: [
          "Até cinco assinaturas salvas",
          "Assine várias páginas de uma vez",
          "Assine logo depois de escanear um documento em papel",
          "Nada é enviado e não precisa criar conta",
        ],
      },
      tips: {
        heading: "Dicas para uma assinatura limpa",
        items: [
          "Gire o iPhone para a horizontal antes de assinar, para ter um espaço mais largo.",
          "Assine devagar. Um traço firme se parece mais com a sua assinatura de caneta.",
          "Dê zoom na página antes de posicionar a assinatura, para ela ficar bem em cima da linha.",
          "Se o formulário também pede seu nome e a data, preencha esses campos primeiro e assine por último.",
          "Guarde o original sem assinatura duplicando o arquivo antes de assinar.",
        ],
      },
      faqs: [
        {
          question: "Posso assinar um PDF no iPhone de graça?",
          answer:
            "Pode. A Marcação faz parte do iOS. Abra o PDF no Pré-Visualização ou em Arquivos, toque em Marcação, depois no botão Adicionar e em Adicionar Assinatura.",
        },
        {
          question: "Como assino um PDF que veio anexado em um e-mail?",
          answer:
            "Abra o anexo no Mail e toque no botão Marcação, ou salve antes em Arquivos. Depois adicione a sua assinatura e responda com a cópia assinada.",
        },
        {
          question: "Uma assinatura desenhada no iPhone tem validade legal?",
          answer:
            "Em muitos lugares uma assinatura desenhada é aceita para acordos do dia a dia, mas as regras dependem do país e do documento. Na dúvida, pergunte a quem mandou o PDF o que é aceito. Alguns formulários oficiais precisam ser impressos e assinados à mão.",
        },
        {
          question: "Posso salvar a minha assinatura para a próxima vez?",
          answer:
            "Pode. O iOS guarda as assinaturas que você cria na Marcação. O Pdfino guarda até cinco assinaturas próprias, prontas para posicionar.",
        },
        {
          question: "Posso assinar mais de uma página de uma vez?",
          answer:
            "Com a Marcação, você posiciona a assinatura página por página. No Assinar PDF do Pdfino, você escolhe as páginas a assinar e ele coloca a assinatura em cada uma delas.",
        },
      ],
      related: ["fill-pdf-form-iphone", "scan-document-iphone", "password-protect-pdf-iphone"],
    },
    {
      id: "compress-pdf-iphone",
      slug: "comprimir-pdf-iphone",
      name: "Comprimir um PDF",
      title: "Como comprimir um PDF no iPhone e diminuir o tamanho",
      description:
        "PDF grande demais para enviar? Diminua o PDF no iPhone com o controle deslizante do Pré-Visualização, ou comprima vários e veja o antes e o depois.",
      h1: "Como comprimir um PDF no iPhone",
      summary: "Diminua um PDF grande demais para enviar ou subir, com o Pré-Visualização ou com cinco níveis de qualidade no Pdfino.",
      intro: [
        "Limites de e-mail, formulários de envio e apps de mensagem recusam arquivos acima de um certo tamanho, e os PDFs escaneados costumam ser os piores. Comprimir o PDF reduz as imagens dentro dele, e o arquivo fica bem menor sem deixar de ser legível.",
        "O iOS 26 já consegue fazer uma versão básica disso no Pré-Visualização. Se você comprime PDFs com frequência, ou precisa saber o tamanho final antes de enviar, há um jeito mais rápido abaixo.",
      ],
      builtIn: {
        heading: "Diminuir o tamanho com o Pré-Visualização",
        intro: "O app Pré-Visualização do iOS 26 tem um controle deslizante de tamanho nas opções de exportação.",
        steps: [
          OPEN_IN_PREVIEW,
          "Toque no botão “Menu de Ações” ao lado do nome do arquivo e depois em Exportar.",
          "Escolha PDF como formato.",
          "Mova o controle deslizante para um tamanho de arquivo menor.",
          "Salve a cópia exportada e confira o tamanho dela em Arquivos antes de enviar.",
        ],
        note:
          "Em versões mais antigas do iOS não há opção integrada para comprimir PDFs. Atualizar para o iOS 26 ou usar um app é o caminho.",
      },
      pdfino: {
        heading: "O jeito mais rápido com o Pdfino",
        intro:
          "Comprimir PDF é o que o Pdfino foi criado para fazer no começo. Ele mostra o tamanho real antes e depois, e assim você sabe que o arquivo vai passar antes de enviar.",
        steps: [
          "Abra o Pdfino e vá em Comprimir PDF.",
          "Escolha um PDF ou um lote inteiro.",
          "Escolha um nível de qualidade, de Qualidade máxima a Compressão extrema.",
          "Comprima, confira os tamanhos de antes e depois e depois compartilhe ou salve os arquivos menores.",
        ],
        points: [
          "Cinco níveis de qualidade",
          "Compressão em lote de vários PDFs",
          "Tamanhos reais de antes e depois",
          "Peça à Siri para comprimir um PDF",
        ],
      },
      tips: {
        heading: "Dicas para um PDF menor",
        items: [
          "Comece com um ajuste intermediário. Vá para um mais forte só se o arquivo continuar grande demais.",
          "Escaneamentos e PDFs cheios de fotos são os que mais encolhem. PDFs só de texto já são pequenos.",
          "Dê zoom nas letras miúdas depois de comprimir, para garantir que continuam nítidas.",
          "Remova antes as páginas de que você não precisa. Menos páginas significam um arquivo menor.",
          "Guarde o original até a cópia menor chegar aonde precisa.",
        ],
      },
      faqs: [
        {
          question: "Posso comprimir um PDF no iPhone sem um app?",
          answer:
            "No iOS 26, pode. Abra o PDF no Pré-Visualização, toque no menu de ações, toque em Exportar, escolha PDF e use o controle deslizante para diminuir o tamanho do arquivo.",
        },
        {
          question: "Por que o meu PDF é tão grande?",
          answer:
            "Em geral por causa das imagens. Uma página escaneada é uma foto inteira do papel, então um escaneamento de dez páginas carrega dez fotos. A compressão deixa essas imagens mais leves.",
        },
        {
          question: "Comprimir um PDF vai diminuir a qualidade?",
          answer:
            "Uma compressão mais forte deixa as imagens mais borradas. Um ajuste equilibrado costuma manter o texto fácil de ler e cortar bastante o tamanho. Confira o resultado antes de enviar.",
        },
        {
          question: "Posso comprimir vários PDFs de uma vez?",
          answer: "Pode, no Pdfino. Escolha um lote de PDFs e todos são comprimidos com o nível de qualidade que você escolher.",
        },
        {
          question: "Meus arquivos são enviados para a internet para serem comprimidos?",
          answer: "Nem com o Pré-Visualização, nem com o Pdfino. Os dois comprimem o PDF no seu iPhone.",
        },
      ],
      related: ["merge-pdf-iphone", "remove-pages-pdf-iphone", "scan-document-iphone"],
    },
    {
      id: "merge-pdf-iphone",
      slug: "juntar-pdf-iphone",
      name: "Juntar PDFs",
      title: "Como juntar arquivos PDF no iPhone",
      description:
        "Junte vários PDFs em um só no iPhone com o Arquivos ou o Pré-Visualização, passo a passo. Mais um jeito rápido de mesclar na ordem exata que quiser.",
      h1: "Como juntar arquivos PDF no iPhone",
      summary: "Combine vários PDFs em um único arquivo com o Arquivos ou o Pré-Visualização, ou arraste-os para ordenar no Pdfino.",
      intro: [
        "Inscrições, relatórios de despesas e formulários da escola costumam pedir um único PDF, e você tem três ou quatro. Dá para juntá-los no iPhone, sem computador.",
        "Aqui estão os dois jeitos que já vêm no sistema e, depois, um mais rápido que deixa você definir a ordem antes de mesclar.",
      ],
      builtIn: {
        heading: "Juntar com o app Arquivos",
        intro: "O Arquivos consegue transformar vários arquivos selecionados em um PDF novo.",
        steps: [
          "Abra o Arquivos e vá até a pasta com os seus PDFs. Se estiverem espalhados, mova todos para uma só pasta antes.",
          "Toque no botão Mais (os três pontos) e depois em Selecionar.",
          "Selecione os PDFs na ordem em que você quer combiná-los.",
          "Toque no botão Mais no canto inferior direito e procure a opção que cria um PDF.",
          "Um PDF novo aparece na mesma pasta. Para renomeá-lo, mantenha o toque nele e toque em Renomear.",
        ],
        note: "O Arquivos combina os arquivos selecionados na ordem dele, então dê a eles os nomes 1, 2, 3 antes, se a ordem importar.",
      },
      alternative: {
        heading: "Adicionar páginas de outro PDF no Pré-Visualização",
        intro: "No iOS 26 você também pode inserir um segundo arquivo dentro de um PDF aberto no Pré-Visualização.",
        steps: [
          OPEN_IN_PREVIEW,
          "Se você não vir as miniaturas das páginas, toque na contagem de páginas.",
          "Mantenha o toque na miniatura da página depois da qual as páginas novas devem entrar.",
          "Toque em Inserir de Arquivo e escolha o PDF ou a imagem que você quer adicionar.",
        ],
      },
      pdfino: {
        heading: "O jeito mais rápido com o Pdfino",
        intro:
          "Mesclar PDFs mostra cada arquivo com a quantidade de páginas e deixa você arrastá-los para a ordem desejada antes de combinar qualquer coisa.",
        steps: [
          "Abra o Pdfino e vá em Mesclar PDFs.",
          "Adicione dois ou mais PDFs.",
          "Arraste os arquivos para a ordem certa. Cada um mostra quantas páginas traz.",
          "Toque em Mesclar e depois salve ou compartilhe o PDF combinado.",
        ],
        points: [
          "Arraste para definir a ordem",
          "Quantidade de páginas visível em cada arquivo",
          "Comprima o PDF mesclado logo em seguida",
          "Processado no seu iPhone",
        ],
      },
      tips: {
        heading: "Dicas para juntar PDFs",
        items: [
          "Confira a ordem das páginas no arquivo pronto antes de enviar.",
          "Um PDF mesclado pode ficar grande. Comprima se um e-mail ou um envio recusar.",
          "Remova páginas em branco ou duplicadas antes de mesclar, para não levá-las junto.",
          "Dê ao arquivo mesclado um nome claro, como o nome do formulário e o seu sobrenome.",
        ],
      },
      faqs: [
        {
          question: "Posso juntar PDFs no iPhone sem um app?",
          answer:
            "Pode. No Arquivos, selecione os PDFs, toque no botão Mais e escolha a opção que cria um PDF. No iOS 26 você também pode usar Inserir de Arquivo no Pré-Visualização.",
        },
        {
          question: "Como controlo a ordem dos PDFs mesclados?",
          answer:
            "No Arquivos, a ordem segue a forma como os arquivos estão classificados, então ajuda renomeá-los com números. No Pdfino você arrasta os arquivos para a ordem que quiser.",
        },
        {
          question: "Posso juntar fotos e PDFs?",
          answer:
            "O Arquivos consegue criar um PDF a partir de uma mistura de imagens e PDFs, e o Inserir de Arquivo do Pré-Visualização também aceita imagens. No Pdfino, transforme as fotos em PDF com Imagens para PDF e depois mescle.",
        },
        {
          question: "Existe um limite de quantos PDFs posso juntar?",
          answer: "Não há um número fixo. Arquivos muito grandes demoram mais e geram um PDF maior, que você pode comprimir depois.",
        },
      ],
      related: ["compress-pdf-iphone", "remove-pages-pdf-iphone", "photo-to-pdf-iphone"],
    },
    {
      id: "photo-to-pdf-iphone",
      slug: "transformar-foto-em-pdf-iphone",
      name: "Transformar uma foto em PDF",
      title: "Como transformar uma foto em PDF no iPhone",
      description:
        "Transforme fotos e imagens em PDF no iPhone com o app Arquivos ou o Imprimir, passo a passo. Mais um jeito rápido de colocar várias fotos em ordem.",
      h1: "Como transformar uma foto em PDF no iPhone",
      summary: "Transforme uma imagem ou um conjunto de fotos em PDF, na ordem que você escolher.",
      intro: [
        "Muitos formulários e portais só aceitam PDF, e o documento de que você precisa é uma foto da sua galeria. Converter uma imagem em PDF no iPhone leva poucos toques.",
        "Aqui estão dois jeitos que já vêm no sistema e, depois, um mais rápido para várias fotos de uma vez.",
      ],
      builtIn: {
        heading: "Converter com o app Arquivos",
        intro: "O Arquivos consegue criar um PDF a partir de imagens, mas as fotos precisam estar antes no Arquivos.",
        steps: [
          "Em Fotos, selecione as imagens, toque no botão Compartilhar e escolha “Salvar em Arquivos”. Escolha uma pasta.",
          "Abra o Arquivos e vá até essa pasta.",
          "Para uma imagem só, mantenha o toque nela e escolha no menu a opção que cria um PDF.",
          "Para várias, toque no botão Mais, toque em Selecionar, selecione as imagens, toque no botão Mais na parte de baixo e escolha a opção que cria um PDF.",
          "O PDF novo aparece na mesma pasta, pronto para renomear e compartilhar.",
        ],
      },
      alternative: {
        heading: "Converter com o Imprimir",
        intro: "A pré-visualização de impressão pode ser salva como PDF sem precisar de impressora.",
        steps: [
          "Em Fotos, selecione as imagens e toque no botão Compartilhar.",
          "Toque em Imprimir.",
          "Na pré-visualização de impressão, afaste dois dedos sobre a primeira página para abri-la como PDF.",
          "Toque no botão Compartilhar e escolha “Salvar em Arquivos” ou envie.",
        ],
      },
      pdfino: {
        heading: "O jeito mais rápido com o Pdfino",
        intro: "Imagens para PDF pega as fotos direto da sua galeria, então não há desvio passando pelo Arquivos.",
        steps: [
          "Abra o Pdfino e vá em Imagens para PDF.",
          "Escolha as imagens da sua galeria.",
          "Arraste para a ordem que você quer. Cada uma vira uma página.",
          "Toque em Criar PDF e depois salve ou compartilhe.",
        ],
        points: [
          "Escolha as fotos direto da sua galeria",
          "Arraste as páginas para colocar em ordem",
          "Funciona com JPEG, PNG e HEIC",
          "Escanear PDF também importa fotos, com filtros",
        ],
      },
      tips: {
        heading: "Dicas para um bom PDF de fotos",
        items: [
          "Se a foto é de uma página de papel, escanear dá uma página mais plana e limpa do que uma foto comum.",
          "Recorte a mesa e o fundo antes de converter.",
          "Muitas fotos geram um PDF grande. Comprima antes de enviar.",
          "Coloque as páginas em ordem antes de converter. É mais rápido do que reordenar depois.",
        ],
      },
      faqs: [
        {
          question: "Como salvo uma imagem como PDF no iPhone?",
          answer:
            "Salve a imagem em Arquivos, mantenha o toque nela e escolha a opção que cria um PDF. Você também pode usar Imprimir no menu Compartilhar e afastar os dedos sobre a pré-visualização para obter um PDF.",
        },
        {
          question: "Posso colocar várias fotos em um único PDF?",
          answer:
            "Pode. Selecione todas juntas no Arquivos e escolha a opção que cria um PDF, ou escolha todas em Imagens para PDF, no Pdfino, e arraste para a ordem que quiser.",
        },
        {
          question: "Transformar uma foto em PDF diminui a qualidade?",
          answer: "Não, a imagem é colocada no PDF como está. Se o arquivo ficar grande demais, comprima o PDF.",
        },
        {
          question: "Posso transformar um PDF de volta em imagens?",
          answer: "Pode. A ferramenta PDF para imagens do Pdfino exporta as páginas como PNG ou JPEG.",
        },
      ],
      related: ["scan-document-iphone", "merge-pdf-iphone", "compress-pdf-iphone"],
    },
    {
      id: "fill-pdf-form-iphone",
      slug: "preencher-pdf-iphone",
      name: "Preencher um formulário em PDF",
      title: "Como preencher um PDF no iPhone (formulários)",
      description:
        "Preencha formulários em PDF no iPhone com o Pré-Visualização e o Preenchimento Automático, e saiba o que fazer quando um PDF não deixa digitar.",
      h1: "Como preencher um PDF no iPhone",
      summary: "Digite em formulários em PDF com o Preenchimento Automático e resolva os formulários que não deixam digitar.",
      intro: [
        "Um formulário em PDF chega por e-mail e você precisa devolvê-lo preenchido hoje. No iPhone dá para digitar nele, assiná-lo e devolvê-lo sem imprimir nada.",
        "Existem dois tipos de formulário em PDF. Os preenchíveis têm campos de verdade em que você pode tocar. Os planos são só a imagem de um formulário, então você coloca caixas de texto por cima. Os dois casos estão abaixo.",
      ],
      builtIn: {
        heading: "Preencher um formulário com o Pré-Visualização e o Preenchimento Automático",
        intro: "No iOS 26, o Pré-Visualização preenche formulários e pode sugerir seus dados a partir do seu cartão de contato.",
        steps: [
          OPEN_IN_PREVIEW,
          "Toque no botão “Preencher Formulário”.",
          "Toque em um campo e digite, ou toque em uma sugestão do Preenchimento Automático acima do teclado. O Preenchimento Automático usa o seu Meu Cartão em Contatos.",
          "Para um campo que não aceita texto, toque no botão Adicionar, escolha “Adicionar Caixa de Formulário de Texto” e arraste a caixa para o lugar certo.",
          "Para assinar, toque no botão Adicionar e escolha Adicionar Assinatura.",
          "Toque em OK e depois compartilhe o PDF preenchido.",
        ],
        note: "Preencha primeiro o seu próprio Meu Cartão em Contatos. Assim o Preenchimento Automático consegue colocar seu nome, endereço, telefone e e-mail nos campos certos.",
      },
      pdfino: {
        heading: "O jeito mais rápido com o Pdfino",
        intro:
          "Preencher formulários no Pdfino encontra todos os campos preenchíveis do PDF e mantém a conta do que já foi feito, para que nada fique para trás em um formulário longo.",
        steps: [
          "Abra o Pdfino e vá em Preencher formulários.",
          "Escolha o formulário em PDF. O Pdfino informa quantos campos encontrou.",
          "Preencha os campos na própria página e veja a contagem de campos preenchidos subir.",
          "Salve o formulário e depois assine com Assinar PDF ou bloqueie com Proteger PDF.",
        ],
        points: [
          "Encontra todos os campos preenchíveis",
          "Mostra quantos campos já estão preenchidos",
          "Achatar PDF fixa as respostas no lugar",
          "Assine e proteja no mesmo app",
        ],
      },
      tips: {
        heading: "Se você não consegue preencher um formulário em PDF no iPhone",
        items: [
          "O formulário provavelmente é plano, sem campos de verdade. Use “Adicionar Caixa de Formulário de Texto” na Marcação ou no Pré-Visualização e coloque o texto sobre as linhas. O Pdfino avisa quando não encontra campos de formulário.",
          "O formulário está bloqueado. Se o PDF pede uma senha ou impede a edição, você precisa da senha de quem o enviou. O Desbloquear PDF do Pdfino a remove assim que você digita essa senha.",
          "O formulário abriu em um visualizador que só exibe o arquivo, como uma pré-visualização na web. Salve antes em Arquivos e depois abra no Pré-Visualização.",
          "As respostas digitadas somem em outro app. Achate o PDF antes de enviar, para que todo leitor mostre as mesmas respostas.",
        ],
      },
      faqs: [
        {
          question: "Por que não consigo preencher um formulário em PDF no meu iPhone?",
          answer:
            "Em geral porque o formulário não tem campos preenchíveis, então não há nada em que tocar. Adicione caixas de texto por cima com Adicionar Caixa de Formulário de Texto. Se o PDF tem senha, você precisa da senha primeiro.",
        },
        {
          question: "Como sei se um formulário em PDF é preenchível?",
          answer:
            "Toque em um campo em branco. Se aparecer um cursor e o teclado abrir, ele é preenchível. O Preencher formulários do Pdfino também informa quantos campos encontrou.",
        },
        {
          question: "O Preenchimento Automático preenche formulários em PDF no iPhone?",
          answer: "Preenche. Toque no botão Preenchimento Automático ou “Preencher Formulário”, toque em um campo e escolha uma sugestão. Ele usa os dados do seu Meu Cartão em Contatos.",
        },
        {
          question: "Posso assinar o formulário depois de preencher?",
          answer: "Pode. Use o botão Adicionar e Adicionar Assinatura no Pré-Visualização ou na Marcação, ou o Assinar PDF do Pdfino.",
        },
        {
          question: "O Pdfino consegue mudar o texto que já está impresso em um PDF?",
          answer:
            "Não. O Pdfino preenche campos de formulário, faz anotações e adiciona assinaturas e marcas d'água, mas não edita o texto já existente de um PDF.",
        },
      ],
      related: ["sign-pdf-iphone", "password-protect-pdf-iphone", "scan-document-iphone"],
    },
    {
      id: "password-protect-pdf-iphone",
      slug: "colocar-senha-em-pdf-iphone",
      name: "Colocar senha em um PDF",
      title: "Como colocar senha em um PDF no iPhone",
      description:
        "Bloqueie um PDF com senha no iPhone com o Pré-Visualização, passo a passo. Veja também como remover uma senha que você conhece e limitar o uso do arquivo.",
      h1: "Como colocar senha em um PDF no iPhone",
      summary: "Bloqueie um PDF com senha antes de compartilhar e desbloqueie um quando você souber a senha.",
      intro: [
        "Extratos de banco, contratos e escaneamentos de documentos de identidade não deveriam circular como arquivos abertos. Uma senha no PDF faz com que só quem recebeu a senha consiga abri-lo.",
        "No iOS 26, o Pré-Visualização consegue bloquear um PDF. Abaixo estão esses passos, mais como remover uma senha que você conhece.",
      ],
      builtIn: {
        heading: "Bloquear um PDF com o Pré-Visualização",
        intro: "O Pré-Visualização no iOS 26 tem uma opção Bloquear para PDFs.",
        steps: [
          OPEN_IN_PREVIEW,
          "Para guardar também uma cópia aberta, toque antes no botão “Menu de Ações” e depois em Duplicar.",
          "Toque no botão “Menu de Ações” ao lado do nome do arquivo e depois em Bloquear.",
          "Ative “Exigir Senha” e digite a mesma senha em Senha e em Verificar.",
          "Toque em Concluído. A partir de agora o PDF pede a senha toda vez que for aberto.",
        ],
        note: "Envie a senha por um canal diferente do arquivo, por exemplo o PDF por e-mail e a senha por mensagem de texto.",
      },
      pdfino: {
        heading: "O jeito mais rápido com o Pdfino",
        intro: "Proteger PDF adiciona a senha em uma única tela, e Desbloquear PDF a retira de novo quando você a conhece.",
        steps: [
          "Abra o Pdfino e vá em Proteger PDF.",
          "Escolha o PDF.",
          "Digite uma senha. O medidor de força avisa se ela é fraca.",
          "Salve o PDF protegido e compartilhe.",
        ],
        points: [
          "Medidor de força da senha",
          "Desbloquear PDF remove uma senha que você conhece",
          "Definir permissões limita a impressão e a cópia",
          "Remover metadados antes de compartilhar",
        ],
      },
      tips: {
        heading: "Dicas para uma senha de PDF segura",
        items: [
          "Use uma senha longa, como três ou quatro palavras aleatórias.",
          "Guarde a senha no seu gerenciador de senhas. Uma senha de PDF esquecida não pode ser recuperada.",
          "Nunca coloque a senha no mesmo e-mail do arquivo.",
          "Para remover uma senha, abra o PDF com ela e depois use Desbloquear PDF no Pdfino. Nenhuma ferramenta deveria dizer que quebra uma senha que você não conhece.",
        ],
      },
      faqs: [
        {
          question: "Posso colocar senha em um PDF no iPhone de graça?",
          answer: "Pode, no iOS 26. Abra o PDF no Pré-Visualização, toque no menu de ações, toque em Bloquear, ative “Exigir Senha” e digite a senha.",
        },
        {
          question: "Como removo a senha de um PDF no iPhone?",
          answer:
            "Você precisa da senha atual. No Pdfino, abra Desbloquear PDF, escolha o arquivo e digite a senha para salvar uma cópia desbloqueada. O Pdfino não consegue abrir um PDF cuja senha você não conhece.",
        },
        {
          question: "A senha vai funcionar também em um computador?",
          answer: "Vai. A senha fica guardada no próprio PDF, então qualquer leitor de PDF vai pedi-la.",
        },
        {
          question: "Posso impedir que as pessoas imprimam ou copiem o meu PDF?",
          answer: "A ferramenta Definir permissões do Pdfino define essas restrições. Lembre-se de que alguns leitores não as respeitam.",
        },
      ],
      related: ["sign-pdf-iphone", "fill-pdf-form-iphone", "compress-pdf-iphone"],
    },
    {
      id: "remove-pages-pdf-iphone",
      slug: "excluir-pagina-pdf-iphone",
      name: "Excluir páginas de um PDF",
      title: "Como excluir páginas de um PDF no iPhone",
      description:
        "Apague e reordene páginas de um PDF no iPhone com o Pré-Visualização, passo a passo. Mais um jeito rápido de remover várias páginas ou manter só algumas.",
      h1: "Como excluir páginas de um PDF no iPhone",
      summary: "Apague, reordene ou mantenha só as páginas de que você precisa, com o Pré-Visualização ou o Pdfino.",
      intro: [
        "Uma página em branco do scanner, uma folha de rosto que ninguém precisa, uma página no lugar errado. Dá para resolver tudo isso no iPhone sem mexer no resto do documento.",
        "Aqui está o jeito que já vem no Pré-Visualização e, depois, um mais rápido para quando há muitas páginas para remover.",
      ],
      builtIn: {
        heading: "Apagar páginas com o Pré-Visualização",
        intro: "O Pré-Visualização no iOS 26 deixa você apagar, mover e girar páginas pelas miniaturas.",
        steps: [
          OPEN_IN_PREVIEW,
          "Se você não vir as miniaturas das páginas, toque na contagem de páginas.",
          "Mantenha o toque na miniatura da página que você quer remover.",
          "Toque em Apagar Página.",
          "Para mover uma página em vez de apagar, mantenha o toque na miniatura até o menu aparecer e arraste-a para cima ou para baixo de outra página.",
        ],
      },
      pdfino: {
        heading: "O jeito mais rápido com o Pdfino",
        intro:
          "Excluir páginas mostra todas as páginas em uma grade. Toque em todas as que você quer tirar e o Pdfino informa quantas serão excluídas e quantas restam.",
        steps: [
          "Abra o Pdfino e vá em Excluir páginas.",
          "Escolha o PDF.",
          "Toque em cada página que você quer remover.",
          "Confira a contagem de páginas que restam e salve o novo PDF.",
        ],
        points: [
          "Remova muitas páginas de uma só vez",
          "Extrair páginas mantém só as páginas que você escolher",
          "Reordenar páginas arrastando",
          "Também dá para girar, recortar e substituir páginas",
        ],
      },
      tips: {
        heading: "Dicas para editar páginas",
        items: [
          "Duplique o PDF antes, se você puder precisar depois das páginas removidas.",
          "Se você só precisa de duas páginas em cinquenta, extraia essas em vez de apagar as outras 48.",
          "Depois de remover páginas, o arquivo costuma ficar menor. Comprima se ainda estiver grande demais.",
          "O Pdfino edita páginas, não as palavras que estão nelas. Ele não consegue mudar o texto existente de um PDF.",
        ],
      },
      faqs: [
        {
          question: "Como apago uma página de um PDF no iPhone?",
          answer:
            "Abra o PDF no Pré-Visualização, mostre as miniaturas tocando na contagem de páginas, mantenha o toque na página e toque em Apagar Página.",
        },
        {
          question: "Posso apagar várias páginas de uma vez?",
          answer: "No Pré-Visualização você remove as páginas uma de cada vez. No Excluir páginas do Pdfino você seleciona todas e remove juntas.",
        },
        {
          question: "Como reorganizo as páginas de um PDF no iPhone?",
          answer:
            "No Pré-Visualização, mantenha o toque em uma miniatura e arraste para o novo lugar. O Reordenar páginas do Pdfino funciona do mesmo jeito e mostra de onde veio cada página.",
        },
        {
          question: "Posso desfazer uma página apagada?",
          answer: "O Pdfino salva o resultado como um PDF novo, então o seu arquivo original continua com todas as páginas.",
        },
      ],
      related: ["merge-pdf-iphone", "compress-pdf-iphone", "scan-document-iphone"],
    },
  ],
};
