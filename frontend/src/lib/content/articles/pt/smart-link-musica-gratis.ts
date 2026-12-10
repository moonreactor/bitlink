import type { Article } from "../../types";

const article: Article = {
  lang: "pt",
  key: "smart-link-musica",
  slug: "smart-link-musica-gratis",
  category: "guias",
  title: "Smart link de música grátis: um link para sua música em todas as plataformas, com prévia",
  seoTitle: "Smart link de música grátis: todas as plataformas",
  description:
    "Crie um smart link grátis para sua música ou álbum: Spotify, Apple Music, YouTube Music e Deezer num card, com prévia de 30 segundos e cliques por plataforma.",
  published: "2026-12-07",
  keywords: [
    "smart link música",
    "smart link grátis",
    "link da música em todas as plataformas",
    "alternativa ao hyperfollow",
    "link de lançamento musical",
    "linkfire grátis",
    "link spotify apple music",
    "player no link na bio",
  ],
  tldr:
    "Um **smart link de música** é um só link que abre sua música ou álbum no app de cada pessoa: Spotify, Apple Music, YouTube Music, Deezer e outros. No Bitlink você cria **grátis** colando o link do Spotify (ou de qualquer loja) no seu link na bio: aparece um card com a capa, uma **prévia de 30 segundos** para ouvir sem sair da página e um botão para cada plataforma. Você também vê **quantos cliques cada plataforma recebe**.",
  takeaways: [
    "Cole um link do Spotify, Apple Music, YouTube Music, Deezer, TIDAL ou SoundCloud.",
    "O Bitlink encontra a mesma música nas outras plataformas e monta o card.",
    "Prévia de 30 segundos com play/pausa na sua página.",
    "Cliques por plataforma: saiba onde o seu público ouve.",
    "Grátis, sem limite de lançamentos.",
  ],
  cover: { src: "/landing/1516280440614-37939bbacd81-600x300.webp", alt: "Microfone num pedestal com luz de palco quente ao fundo" },
  body: [
    { type: "h2", text: "O que é um smart link de música" },
    {
      type: "p",
      text: "Quando você lança uma música, o público está dividido: uns usam Spotify, outros Apple Music, YouTube Music ou Deezer. Se você compartilha só o link do Spotify, o resto precisa procurar a faixa na mão, e muitos desistem. Um **smart link** (também chamado de *link de lançamento*, *fanlink* ou *link de pre-save*) resolve isso com **uma só URL** que mostra todas as plataformas.",
    },
    {
      type: "p",
      text: "Distribuidoras e ferramentas para artistas oferecem páginas assim para cada lançamento. No Bitlink o card fica **dentro do seu link na bio**, junto com seus shows, merch e redes, então o público encontra tudo no mesmo lugar.",
    },
    { type: "h2", text: "Como criar seu smart link no Bitlink" },
    {
      type: "steps",
      name: "Como criar um smart link de música grátis",
      items: [
        { title: "Copie o link da música ou álbum", text: "No Spotify: *Compartilhar → Copiar link da música*. Também funciona um link do Apple Music, YouTube Music, Deezer, TIDAL ou SoundCloud." },
        { title: "Cole em Links", text: "No seu painel do [Bitlink](/register), cole o link. O Bitlink detecta que é música e transforma em um bloco **Music release**." },
        { title: "Confira o card", text: "Você vê a capa, o nome da faixa, o artista e as plataformas encontradas. Se quiser, mude o título." },
        { title: "Salve e coloque no topo", text: "Arraste para o primeiro lugar da página na semana do lançamento." },
        { title: "Compartilhe seu link na bio", text: "Cole `bitlink.click/seunome` no Instagram, TikTok e YouTube. Para cada campanha, crie um [link curto](/pt/blog/novidade-links-curtos) com UTM." },
      ],
    },
    { type: "h2", text: "O que o card de lançamento inclui" },
    {
      type: "table",
      head: ["Recurso", "O que faz"],
      rows: [
        ["Capa e dados", "Mostra a arte, o título e o artista lidos da loja."],
        ["Todas as plataformas", "Spotify, Apple Music, YouTube Music e Deezer, mais a loja que você colou (TIDAL, SoundCloud…)."],
        ["Prévia de 30 segundos", "Botão de play sobre a capa: dá para ouvir sem sair da página, e a música de fundo pausa."],
        ["Cliques por plataforma", "Em Analytics você vê quantos foram ao Spotify, quantos ao Apple Music etc."],
        ["Links reais", "Cada botão é um link de verdade, que pode abrir o app da plataforma."],
      ],
    },
    {
      type: "callout",
      tone: "tip",
      title: "E o pre-save?",
      text: "Antes da estreia, crie o lançamento como **link agendado** com início no dia do lançamento e deixe o formulário de **newsletter** no topo para avisar o público. No dia da estreia o card aparece sozinho.",
    },
    { type: "h2", text: "Smart link vs. player do Spotify incorporado" },
    {
      type: "table",
      head: ["", "Smart link (Music release)", "Player do Spotify"],
      rows: [
        ["Plataformas", "Todas as que encontramos", "Só Spotify"],
        ["Prévia sem conta", "Sim, 30 segundos", "Depende da sessão do Spotify"],
        ["Peso da página", "Leve (uma imagem e áudio ao dar play)", "Carrega um iframe inteiro"],
        ["Cliques por plataforma", "Sim", "Não"],
      ],
    },
    {
      type: "p",
      text: "Se quase todo o seu público está no Spotify, o player incorporado continua sendo uma boa opção. Para um lançamento, o smart link converte melhor porque ninguém precisa trocar de app.",
    },
    { type: "h2", text: "Dicas para influenciadores e criadores" },
    {
      type: "ul",
      items: [
        "**Música de um vídeo viral**: se o seu som é usado no TikTok ou no Reels, fixe o smart link no topo para quem procurar encontrar no próprio app.",
        "**Podcast**: cole o link do Spotify de um episódio ou do programa e use o bloco como player.",
        "**Parcerias com marcas**: deixe o lançamento no topo e as marcas numa seção à parte; os cliques por plataforma são um ótimo dado para o seu mídia kit.",
        "**Um link por campanha**: `bitlink.click/musica-nova-ig` e `bitlink.click/musica-nova-tt` mostram qual rede trouxe mais ouvintes.",
      ],
    },
    { type: "p", text: "Mais ideias em [link na bio para músicos](/pt/blog/link-na-bio-para-musicos)." },
    { type: "cta", title: "Seu smart link de música, grátis", text: "Cole o link do Spotify e ganhe um card com todas as plataformas e prévia.", href: "/pt/solucoes/musicos", label: "Bitlink para músicos" },
  ],
  faqs: [
    { q: "O que é um smart link de música?", a: "Um só link que abre uma música ou álbum na plataforma de cada pessoa (Spotify, Apple Music, YouTube Music, Deezer…). No Bitlink você cria grátis colando o link da música no seu link na bio." },
    { q: "O smart link do Bitlink é grátis?", a: "Sim. O Bitlink não tem planos pagos: crie quantos lançamentos quiser, com prévia e cliques por plataforma." },
    { q: "Quais links posso colar?", a: "Músicas ou álbuns do Spotify, Apple Music, YouTube Music, Deezer, TIDAL, SoundCloud e Amazon Music, e links do song.link." },
    { q: "De onde vem a prévia de 30 segundos?", a: "Dos trechos públicos que Apple Music, Spotify ou Deezer oferecem para a faixa. Se nenhuma loja tiver prévia, o card aparece sem o botão de play." },
    { q: "Consigo ver em qual plataforma meu público ouve?", a: "Sim. Em Analytics, cada lançamento mostra os cliques por plataforma: Spotify, Apple Music, YouTube Music, Deezer e as demais." },
    { q: "O Bitlink substitui minha distribuidora?", a: "Não. A distribuidora envia a música para as lojas; o Bitlink monta a página para compartilhar. Funciona com qualquer distribuidora." },
  ],
  related: ["link-na-bio-para-musicos", "como-colocar-link-no-tiktok", "metricas-link-na-bio"],
};

export default article;
