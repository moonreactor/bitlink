import type { SiteLang } from "./site";

const en = {
  meta: {
    title: "Bitlink — Link-in-bio + short links, free forever",
    description:
      "Unlimited link-in-bio and short links with analytics, QR, UTMs, embeds, and themes — free forever. No monthly caps.",
  },
  common: { skip: "Skip to main content", mainNav: "Main navigation", verified: "Verified", examplePages: "Example pages" },
  nav: {
    shorten: "Shorten a link",
    how: "How it works",
    product: "Product",
    faq: "FAQ",
    blog: "Blog",
    resources: "Resources",
    about: "What is Bitlink",
    login: "Log in",
    cta: "Get your link",
    ctaShort: "Get link",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    menu: "Menu",
    language: "Language",
  },
  claim: {
    placeholder: "yourname",
    aria: "Claim your Bitlink username",
    idle: "Claim your Bitlink username",
    checking: "Checking…",
    available: "Looking good — that name is free",
    taken: "Taken — try another",
    invalid: "Use 3+ letters, numbers or _",
    claimFree: "Claim free",
    getFree: "Get Bitlink free",
  },
  hero: {
    badge: "Free forever · no plans",
    line1: "One link for",
    words: ["musicians", "chefs", "creators", "coaches", "shops", "podcasters"],
    lead: "Your music, videos, products and bookings on one page — plus short links, QR codes and stats to see what actually gets clicked.",
    shortenPrompt: "Just need a short link?",
    shortenLink: "Shorten a URL free, no sign-up →",
    included: ["Unlimited links", "Short links + QR", "Products & tips", "Custom domain"],
  },
  shortener: {
    eyebrow: "Free URL shortener",
    title: "Shorten a link right now.",
    body: "No account needed, no limits. Sign up free to see click stats and keep your links forever.",
    more: "Learn more",
  },
  creators: {
    title: "Made for people who make things.",
    body: "The pages below are examples of what you can build in a few minutes.",
    showcase: ["Musicians", "Chefs", "Photographers", "Coaches", "Shops", "DJs", "Podcasters", "Fashion", "Creators", "Startups"],
  },
  product: {
    eyebrow: "Your page",
    title: "More than a list of links.",
    play: {
      title: "Play it right there",
      body: "Paste a YouTube or Spotify link — it turns into a player on your page. Paste a song link and fans get every platform plus a 30-second preview.",
      single: "Single",
      videoTitle: "Live in Buenos Aires — full set",
    },
    sell: {
      title: "Sell without a store",
      body: "Product cards with your price and checkout link. We take 0%.",
      items: ["12-week program", "1:1 coaching call"],
      gateways: "Mercado Pago · Stripe · PayPal · Gumroad",
    },
    collections: { title: "Collections in a grid", body: "Group links with photos — a portfolio, a menu, a lookbook." },
    tips: {
      title: "Tips & a mailing list",
      body: "Let fans support you and keep in touch — off the algorithm.",
      coffee: "Buy me a coffee ☕",
      emailPlaceholder: "you@email.com",
      join: "Join",
    },
    drops: {
      title: "Drops & private links",
      body: "Schedule a link to go live at launch time, or lock it with a password.",
      merch: "Merch drop",
      when: "Fri 18:00",
      presskit: "Presskit",
      locked: "🔒 Locked",
    },
  },
  design: {
    eyebrow: "Design",
    title: "Make it look like you.",
    body: "Upload your own background, pick fonts and button shapes, add motion to the links that matter — and serve it on your own domain.",
    variants: { paper: "Paper", photo: "Photo background", midnight: "Midnight", blush: "Blush" },
    chips: ["Background photo", "Pill · rounded · square", "Link animations ✨"],
  },
  share: {
    eyebrow: "Share",
    title: "Wherever your people find you.",
    body: "One URL for every bio and video description, and a QR code for the menu, the poster or the merch table.",
    steps: [
      { title: "Claim your name", body: "Pick bitlink.click/yourname — it takes seconds." },
      { title: "Add what you share", body: "Links, videos, songs, products, a tip jar, a sign-up form." },
      { title: "Put it everywhere", body: "Bio, video descriptions, a printed QR. Then watch the clicks." },
    ],
    cards: { qr: "Printed on the menu", youtube: "Video description", tiktok: "TikTok bio", instagram: "Instagram bio" },
    scan: "Scan for recipes & bookings",
  },
  shortLinks: {
    eyebrow: "Short links",
    title: "Short links, no monthly cap.",
    body: "Custom back-halves, UTM tags, send iPhone and Android users to different stores, route by country — and change the destination after you’ve printed the QR.",
    cta: "Create a short link",
    panel: "Short links",
    newBtn: "+ New",
    clicks: "clicks",
    rows: [
      { dest: "tickets.luciarios.com/tour", clicks: "4,812", rule: "utm_source=ig" },
      { dest: "iOS → App Store · Android → Play", clicks: "1,306", rule: "Device routing" },
      { dest: "valefit.cl/oferta", clicks: "967", rule: "Chile only" },
    ],
  },
  analytics: {
    eyebrow: "Analytics",
    title: "Know what gets clicked.",
    body: "Views, clicks, sources and countries for every link. Export to CSV anytime.",
    last14: "Clicks · last 14 days",
    total: "8,214",
    topSources: "Top sources",
    sources: ["Instagram", "TikTok", "QR code", "Direct"],
    countries: [
      { flag: "🇦🇷", name: "Argentina", n: "3.1k" },
      { flag: "🇲🇽", name: "Mexico", n: "2.4k" },
      { flag: "🇪🇸", name: "Spain", n: "1.2k" },
    ],
  },
  domain: {
    eyebrow: "Custom domain",
    title: "Your brand in the address bar.",
    body: "Add a TXT record to verify, point a CNAME to Bitlink, and your page lives at links.yourbrand.com.",
    portfolio: "Portfolio",
    book: "Book a session",
  },
  faqTitle: "Questions",
  faqs: [
    {
      q: "What is Bitlink? Is it the same as Bitly?",
      a: "Bitlink (bitlink.click) is a free link-in-bio and URL shortener. It is an independent product, not Bitly and not affiliated with it; Bitly uses the word “bitlink” for the short links created on bit.ly.",
    },
    {
      q: "Can I share a song on every streaming platform with one link?",
      a: "Yes. Paste a Spotify, Apple Music, YouTube Music or Deezer link and Bitlink turns it into a free music smart link: one card with every platform, a 30-second preview and clicks per platform.",
    },
    {
      q: "Is it free?",
      a: "Yes. Link-in-bio, short links, themes, analytics, QR, email/phone capture, scheduling, locks, products, and custom domains — all included. No plans.",
    },
    {
      q: "Can I shorten a link without an account?",
      a: "Yes. Use the free URL shortener on bitlink.click, paste any link and get a short URL instantly, no sign-up. Create a free account afterwards if you want click stats.",
    },
    {
      q: "Short links too?",
      a: "Yes. Unlimited shorts with custom back-halves, UTMs, device/geo rules, editable destinations, click stats, and QR — unlike Bitly’s free cap.",
    },
    {
      q: "Custom domain?",
      a: "Yes. Verify ownership with a DNS TXT record, CNAME to Bitlink, and serve your profile on links.yourbrand.com.",
    },
    {
      q: "Can I sell products?",
      a: "Yes. Add product cards with a price label and an external checkout URL (Mercado Pago, Stripe, Gumroad…). We don’t take a cut.",
    },
    {
      q: "Do I need a website?",
      a: "No. Bitlink is your page. Put one URL on Instagram, TikTok, YouTube, or print a QR.",
    },
    {
      q: "Can I lock or schedule links?",
      a: "Yes. Password-lock the page or a link, and schedule when links appear.",
    },
    {
      q: "Can I hide the Bitlink CTA?",
      a: "No. Every public page shows “Create your Bitlink” so visitors can start their own.",
    },
  ],
  finalCta: { title: "Claim your name.", body: "No card. No plan. Your page is live in minutes." },
  footer: {
    tagline: "Link in bio + short links, free forever. No plans, no monthly caps.",
    product: "Product",
    linkInBio: "Link in bio",
    freeShortener: "Free URL shortener",
    shortAndQr: "Short links & QR",
    faq: "FAQ",
    signUp: "Sign up free",
    login: "Log in",
    guides: "Guides",
    blog: "Blog",
    note: "Example pages and photos are for illustration.",
    about: "What is Bitlink?",
    notBitly: "Bitlink is an independent product and is not affiliated with Bitly. A “bitlink” on bit.ly is Bitly's name for its own short links.",
  },
};

/** Prices on the "sell" mockup; defaults to US dollars when a language leaves them out. */
export type LandingCopy = typeof en & { product: { sell: { prices?: [string, string] } } };

const es: LandingCopy = {
  meta: {
    title: "Bitlink — Link en bio + links cortos, gratis para siempre",
    description:
      "Link en bio y links cortos ilimitados con métricas, QR, UTMs, embeds y temas — gratis para siempre. Sin límites mensuales.",
  },
  common: { skip: "Saltar al contenido principal", mainNav: "Navegación principal", verified: "Verificado", examplePages: "Páginas de ejemplo" },
  nav: {
    shorten: "Acortar un link",
    how: "Cómo funciona",
    product: "Producto",
    faq: "Preguntas",
    blog: "Blog",
    resources: "Recursos",
    about: "Qué es Bitlink",
    login: "Iniciar sesión",
    cta: "Creá tu link",
    ctaShort: "Crear link",
    openMenu: "Abrir menú",
    closeMenu: "Cerrar menú",
    menu: "Menú",
    language: "Idioma",
  },
  claim: {
    placeholder: "tunombre",
    aria: "Reservá tu usuario de Bitlink",
    idle: "Reservá tu usuario de Bitlink",
    checking: "Revisando…",
    available: "Perfecto, ese nombre está libre",
    taken: "Ya está en uso, probá con otro",
    invalid: "Usá 3 o más letras, números o _",
    claimFree: "Reservar gratis",
    getFree: "Conseguí Bitlink gratis",
  },
  hero: {
    badge: "Gratis para siempre · sin planes",
    line1: "Un link para",
    words: ["músicos", "chefs", "creadores", "coaches", "tiendas", "podcasters"],
    lead: "Tu música, videos, productos y reservas en una sola página — más links cortos, códigos QR y métricas para ver qué se clickea de verdad.",
    shortenPrompt: "¿Solo necesitás un link corto?",
    shortenLink: "Acortá una URL gratis, sin registro →",
    included: ["Links ilimitados", "Links cortos + QR", "Productos y propinas", "Dominio propio"],
  },
  shortener: {
    eyebrow: "Acortador de links gratis",
    title: "Acortá un link ahora mismo.",
    body: "Sin cuenta y sin límites. Registrate gratis para ver las métricas de clics y conservar tus links para siempre.",
    more: "Más información",
  },
  creators: {
    title: "Hecho para quienes crean cosas.",
    body: "Las páginas de abajo son ejemplos de lo que podés armar en pocos minutos.",
    showcase: ["Músicos", "Chefs", "Fotógrafos", "Coaches", "Tiendas", "DJs", "Podcasters", "Moda", "Creadores", "Startups"],
  },
  product: {
    eyebrow: "Tu página",
    title: "Mucho más que una lista de links.",
    play: {
      title: "Reproducilo ahí mismo",
      body: "Pega un link de YouTube o Spotify y se convierte en un reproductor en tu página. Con el link de una canción, tu público ve todas las plataformas y un preview de 30 segundos.",
      single: "Sencillo",
      videoTitle: "En vivo en Buenos Aires — show completo",
    },
    sell: {
      title: "Vendé sin tienda",
      body: "Tarjetas de producto con tu precio y link de pago. No cobramos comisión.",
      items: ["Programa de 12 semanas", "Llamada de coaching 1:1"],
      gateways: "Mercado Pago · Stripe · PayPal · Gumroad",
    },
    collections: { title: "Colecciones en grilla", body: "Agrupá links con fotos: un portfolio, un menú, un lookbook." },
    tips: {
      title: "Propinas y lista de correo",
      body: "Dejá que tus fans te apoyen y mantené el contacto, sin depender del algoritmo.",
      coffee: "Invitame un café ☕",
      emailPlaceholder: "vos@email.com",
      join: "Sumarme",
    },
    drops: {
      title: "Lanzamientos y links privados",
      body: "Programá un link para que aparezca a la hora del lanzamiento, o protegelo con contraseña.",
      merch: "Lanzamiento de merch",
      when: "Vie 18:00",
      presskit: "Presskit",
      locked: "🔒 Bloqueado",
    },
  },
  design: {
    eyebrow: "Diseño",
    title: "Que se vea como vos.",
    body: "Subí tu propio fondo, elegí tipografías y formas de botón, sumá movimiento a los links que importan — y publicalo en tu propio dominio.",
    variants: { paper: "Papel", photo: "Fondo con foto", midnight: "Medianoche", blush: "Rosado" },
    chips: ["Foto de fondo", "Píldora · redondeado · cuadrado", "Animaciones en links ✨"],
  },
  share: {
    eyebrow: "Compartí",
    title: "Donde sea que te encuentre tu gente.",
    body: "Una sola URL para cada bio y descripción de video, y un código QR para el menú, el afiche o la mesa de merch.",
    steps: [
      { title: "Reservá tu nombre", body: "Elegí bitlink.click/tunombre — toma unos segundos." },
      { title: "Sumá lo que compartís", body: "Links, videos, canciones, productos, propinas, un formulario de suscripción." },
      { title: "Ponelo en todos lados", body: "Bio, descripciones de video, un QR impreso. Y mirá cómo suben los clics." },
    ],
    cards: { qr: "Impreso en el menú", youtube: "Descripción del video", tiktok: "Bio de TikTok", instagram: "Bio de Instagram" },
    scan: "Escaneá para ver recetas y reservar",
  },
  shortLinks: {
    eyebrow: "Links cortos",
    title: "Links cortos, sin límite mensual.",
    body: "Alias personalizados, etiquetas UTM, enviá a usuarios de iPhone y Android a tiendas distintas, redirigí por país — y cambiá el destino aunque ya hayas impreso el QR.",
    cta: "Crear un link corto",
    panel: "Links cortos",
    newBtn: "+ Nuevo",
    clicks: "clics",
    rows: [
      { dest: "tickets.luciarios.com/tour", clicks: "4.812", rule: "utm_source=ig" },
      { dest: "iOS → App Store · Android → Play", clicks: "1.306", rule: "Redirección por dispositivo" },
      { dest: "valefit.cl/oferta", clicks: "967", rule: "Solo Chile" },
    ],
  },
  analytics: {
    eyebrow: "Métricas",
    title: "Sabé qué se clickea.",
    body: "Visitas, clics, orígenes y países de cada link. Exportá a CSV cuando quieras.",
    last14: "Clics · últimos 14 días",
    total: "8.214",
    topSources: "Principales orígenes",
    sources: ["Instagram", "TikTok", "Código QR", "Directo"],
    countries: [
      { flag: "🇦🇷", name: "Argentina", n: "3,1 mil" },
      { flag: "🇲🇽", name: "México", n: "2,4 mil" },
      { flag: "🇪🇸", name: "España", n: "1,2 mil" },
    ],
  },
  domain: {
    eyebrow: "Dominio propio",
    title: "Tu marca en la barra de direcciones.",
    body: "Agregá un registro TXT para verificar, apuntá un CNAME a Bitlink y tu página vive en links.tumarca.com.",
    portfolio: "Portfolio",
    book: "Reservar una sesión",
  },
  faqTitle: "Preguntas frecuentes",
  faqs: [
    {
      q: "¿Qué es Bitlink? ¿Es lo mismo que Bitly?",
      a: "Bitlink (bitlink.click) es un link en bio y acortador de links gratis. Es un producto independiente: no es Bitly ni está afiliado a Bitly, que usa la palabra “bitlink” para los links cortos creados en bit.ly.",
    },
    {
      q: "¿Puedo compartir una canción en todas las plataformas con un solo link?",
      a: "Sí. Pega un link de Spotify, Apple Music, YouTube Music o Deezer y Bitlink lo convierte en un smart link de música gratis: una tarjeta con todas las plataformas, preview de 30 segundos y clics por plataforma.",
    },
    {
      q: "¿Es gratis?",
      a: "Sí. Link en bio, links cortos, temas, métricas, QR, captura de emails y teléfonos, programación, bloqueos, productos y dominios propios — todo incluido. Sin planes.",
    },
    {
      q: "¿Puedo acortar un link sin cuenta?",
      a: "Sí. Usá el acortador gratis de bitlink.click, pegá cualquier link y obtenés una URL corta al instante, sin registro. Después podés crear una cuenta gratis si querés ver las métricas de clics.",
    },
    {
      q: "¿También links cortos?",
      a: "Sí. Links cortos ilimitados con alias personalizados, UTMs, reglas por dispositivo y ubicación, destinos editables, métricas de clics y QR — a diferencia del límite gratuito de Bitly.",
    },
    {
      q: "¿Dominio propio?",
      a: "Sí. Verificás que sos el dueño con un registro DNS TXT, apuntás un CNAME a Bitlink y servís tu perfil en links.tumarca.com.",
    },
    {
      q: "¿Puedo vender productos?",
      a: "Sí. Agregá tarjetas de producto con un precio y una URL de pago externa (Mercado Pago, Stripe, Gumroad…). No nos quedamos con ninguna comisión.",
    },
    {
      q: "¿Necesito un sitio web?",
      a: "No. Bitlink es tu página. Poné una sola URL en Instagram, TikTok, YouTube, o imprimí un QR.",
    },
    {
      q: "¿Puedo bloquear o programar links?",
      a: "Sí. Protegé la página o un link con contraseña y programá cuándo aparecen los links.",
    },
    {
      q: "¿Puedo ocultar el botón de Bitlink?",
      a: "No. Cada página pública muestra “Creá tu Bitlink” para que los visitantes puedan empezar la suya.",
    },
  ],
  finalCta: { title: "Reservá tu nombre.", body: "Sin tarjeta. Sin planes. Tu página lista en minutos." },
  footer: {
    tagline: "Link en bio + links cortos, gratis para siempre. Sin planes ni límites mensuales.",
    product: "Producto",
    linkInBio: "Link en bio",
    freeShortener: "Acortador de links gratis",
    shortAndQr: "Links cortos y QR",
    faq: "Preguntas frecuentes",
    signUp: "Registrate gratis",
    login: "Iniciar sesión",
    guides: "Guías",
    blog: "Blog",
    note: "Las páginas y fotos de ejemplo son solo ilustrativas.",
    about: "¿Qué es Bitlink?",
    notBitly: "Bitlink es un producto independiente y no está afiliado a Bitly. Un “bitlink” en bit.ly es el nombre que Bitly da a sus propios links cortos.",
  },
};

const pt: LandingCopy = {
  meta: {
    title: "Bitlink — Link na bio + links curtos, grátis para sempre",
    description:
      "Link na bio e links curtos ilimitados com estatísticas, QR code, UTMs, embeds e temas — grátis para sempre. Sem limites mensais.",
  },
  common: { skip: "Pular para o conteúdo principal", mainNav: "Navegação principal", verified: "Verificado", examplePages: "Páginas de exemplo" },
  nav: {
    shorten: "Encurtar um link",
    how: "Como funciona",
    product: "Produto",
    faq: "Perguntas",
    blog: "Blog",
    resources: "Recursos",
    about: "O que é o Bitlink",
    login: "Entrar",
    cta: "Crie seu link",
    ctaShort: "Criar link",
    openMenu: "Abrir menu",
    closeMenu: "Fechar menu",
    menu: "Menu",
    language: "Idioma",
  },
  claim: {
    placeholder: "seunome",
    aria: "Reserve seu usuário no Bitlink",
    idle: "Reserve seu usuário no Bitlink",
    checking: "Verificando…",
    available: "Boa escolha — esse nome está livre",
    taken: "Já está em uso — tente outro",
    invalid: "Use 3 ou mais letras, números ou _",
    claimFree: "Reservar grátis",
    getFree: "Crie seu Bitlink grátis",
  },
  hero: {
    badge: "Grátis para sempre · sem planos",
    line1: "Um link para",
    words: ["músicos", "chefs", "criadores", "coaches", "lojas", "podcasters"],
    lead: "Sua música, vídeos, produtos e agendamentos em uma só página — além de links curtos, QR codes e estatísticas para ver o que realmente recebe cliques.",
    shortenPrompt: "Só precisa de um link curto?",
    shortenLink: "Encurte uma URL grátis, sem cadastro →",
    included: ["Links ilimitados", "Links curtos + QR", "Produtos e gorjetas", "Domínio próprio"],
  },
  shortener: {
    eyebrow: "Encurtador de links grátis",
    title: "Encurte um link agora mesmo.",
    body: "Sem conta e sem limites. Cadastre-se grátis para ver as estatísticas de cliques e manter seus links para sempre.",
    more: "Saiba mais",
  },
  creators: {
    title: "Feito para quem cria coisas.",
    body: "As páginas abaixo são exemplos do que você pode montar em poucos minutos.",
    showcase: ["Músicos", "Chefs", "Fotógrafos", "Coaches", "Lojas", "DJs", "Podcasters", "Moda", "Criadores", "Startups"],
  },
  product: {
    eyebrow: "Sua página",
    title: "Muito mais que uma lista de links.",
    play: {
      title: "Toque ali mesmo",
      body: "Cole um link do YouTube ou do Spotify e ele vira um player na sua página. Com o link de uma música, o público vê todas as plataformas e uma prévia de 30 segundos.",
      single: "Single",
      videoTitle: "Ao vivo em Buenos Aires — show completo",
    },
    sell: {
      title: "Venda sem loja",
      body: "Cartões de produto com seu preço e link de pagamento. Não cobramos comissão.",
      items: ["Programa de 12 semanas", "Sessão de coaching 1:1"],
      gateways: "Mercado Pago · Stripe · PayPal · Hotmart",
    },
    collections: { title: "Coleções em grade", body: "Agrupe links com fotos: um portfólio, um cardápio, um lookbook." },
    tips: {
      title: "Gorjetas e lista de e-mails",
      body: "Deixe seus fãs apoiarem você e mantenha o contato, longe do algoritmo.",
      coffee: "Me pague um café ☕",
      emailPlaceholder: "voce@email.com",
      join: "Entrar",
    },
    drops: {
      title: "Lançamentos e links privados",
      body: "Agende um link para entrar no ar na hora do lançamento, ou proteja com senha.",
      merch: "Lançamento de merch",
      when: "Sex 18:00",
      presskit: "Press kit",
      locked: "🔒 Bloqueado",
    },
  },
  design: {
    eyebrow: "Design",
    title: "Deixe com a sua cara.",
    body: "Envie seu próprio fundo, escolha fontes e formatos de botão, adicione movimento aos links que importam — e publique no seu próprio domínio.",
    variants: { paper: "Papel", photo: "Fundo com foto", midnight: "Meia-noite", blush: "Rosado" },
    chips: ["Foto de fundo", "Pílula · arredondado · quadrado", "Animações nos links ✨"],
  },
  share: {
    eyebrow: "Compartilhe",
    title: "Onde seu público estiver.",
    body: "Uma única URL para cada bio e descrição de vídeo, e um QR code para o cardápio, o cartaz ou a mesa de merch.",
    steps: [
      { title: "Reserve seu nome", body: "Escolha bitlink.click/seunome — leva poucos segundos." },
      { title: "Adicione o que você compartilha", body: "Links, vídeos, músicas, produtos, gorjetas, um formulário de inscrição." },
      { title: "Coloque em todo lugar", body: "Bio, descrições de vídeo, um QR impresso. Depois é só acompanhar os cliques." },
    ],
    cards: { qr: "Impresso no cardápio", youtube: "Descrição do vídeo", tiktok: "Bio do TikTok", instagram: "Bio do Instagram" },
    scan: "Escaneie para ver receitas e reservar",
  },
  shortLinks: {
    eyebrow: "Links curtos",
    title: "Links curtos, sem limite mensal.",
    body: "Apelidos personalizados, tags UTM, envie usuários de iPhone e Android para lojas diferentes, redirecione por país — e mude o destino mesmo depois de imprimir o QR.",
    cta: "Criar um link curto",
    panel: "Links curtos",
    newBtn: "+ Novo",
    clicks: "cliques",
    rows: [
      { dest: "tickets.luciarios.com/tour", clicks: "4.812", rule: "utm_source=ig" },
      { dest: "iOS → App Store · Android → Play", clicks: "1.306", rule: "Redirecionamento por dispositivo" },
      { dest: "valefit.cl/oferta", clicks: "967", rule: "Somente Chile" },
    ],
  },
  analytics: {
    eyebrow: "Estatísticas",
    title: "Saiba o que recebe cliques.",
    body: "Visualizações, cliques, origens e países de cada link. Exporte para CSV quando quiser.",
    last14: "Cliques · últimos 14 dias",
    total: "8.214",
    topSources: "Principais origens",
    sources: ["Instagram", "TikTok", "QR code", "Direto"],
    countries: [
      { flag: "🇧🇷", name: "Brasil", n: "3,1 mil" },
      { flag: "🇦🇷", name: "Argentina", n: "2,4 mil" },
      { flag: "🇵🇹", name: "Portugal", n: "1,2 mil" },
    ],
  },
  domain: {
    eyebrow: "Domínio próprio",
    title: "Sua marca na barra de endereço.",
    body: "Adicione um registro TXT para verificar, aponte um CNAME para o Bitlink e sua página fica em links.suamarca.com.",
    portfolio: "Portfólio",
    book: "Agendar uma sessão",
  },
  faqTitle: "Perguntas frequentes",
  faqs: [
    {
      q: "O que é o Bitlink? É a mesma coisa que o Bitly?",
      a: "O Bitlink (bitlink.click) é um link na bio e encurtador de links grátis. É um produto independente: não é o Bitly nem é afiliado ao Bitly, que usa a palavra “bitlink” para os links curtos criados em bit.ly.",
    },
    {
      q: "Posso compartilhar uma música em todas as plataformas com um só link?",
      a: "Sim. Cole um link do Spotify, Apple Music, YouTube Music ou Deezer e o Bitlink transforma num smart link de música grátis: um card com todas as plataformas, prévia de 30 segundos e cliques por plataforma.",
    },
    {
      q: "É grátis?",
      a: "Sim. Link na bio, links curtos, temas, estatísticas, QR code, captura de e-mail e telefone, agendamento, bloqueios, produtos e domínios próprios — tudo incluído. Sem planos.",
    },
    {
      q: "Posso encurtar um link sem criar conta?",
      a: "Sim. Use o encurtador grátis do bitlink.click, cole qualquer link e receba uma URL curta na hora, sem cadastro. Depois, se quiser ver as estatísticas de cliques, é só criar uma conta grátis.",
    },
    {
      q: "Também tem links curtos?",
      a: "Sim. Links curtos ilimitados com apelidos personalizados, UTMs, regras por dispositivo e localização, destinos editáveis, estatísticas de cliques e QR code — diferente do limite gratuito do Bitly.",
    },
    {
      q: "Posso usar meu domínio?",
      a: "Sim. Você verifica a propriedade com um registro DNS TXT, aponta um CNAME para o Bitlink e publica seu perfil em links.suamarca.com.",
    },
    {
      q: "Posso vender produtos?",
      a: "Sim. Adicione cartões de produto com um preço e uma URL de pagamento externa (Mercado Pago, Stripe, Hotmart…). Não ficamos com nenhuma comissão.",
    },
    {
      q: "Preciso de um site?",
      a: "Não. O Bitlink é a sua página. Coloque uma única URL no Instagram, TikTok, YouTube ou imprima um QR code.",
    },
    {
      q: "Posso bloquear ou agendar links?",
      a: "Sim. Proteja a página ou um link com senha e agende quando os links aparecem.",
    },
    {
      q: "Posso esconder o botão do Bitlink?",
      a: "Não. Toda página pública mostra “Crie seu Bitlink” para que os visitantes possam começar a sua.",
    },
  ],
  finalCta: { title: "Reserve seu nome.", body: "Sem cartão. Sem planos. Sua página no ar em minutos." },
  footer: {
    tagline: "Link na bio + links curtos, grátis para sempre. Sem planos, sem limites mensais.",
    product: "Produto",
    linkInBio: "Link na bio",
    freeShortener: "Encurtador de links grátis",
    shortAndQr: "Links curtos e QR code",
    faq: "Perguntas frequentes",
    signUp: "Cadastre-se grátis",
    login: "Entrar",
    guides: "Guias",
    blog: "Blog",
    note: "As páginas e fotos de exemplo são apenas ilustrativas.",
    about: "O que é o Bitlink?",
    notBitly: "O Bitlink é um produto independente e não é afiliado ao Bitly. Um “bitlink” em bit.ly é o nome que o Bitly dá aos próprios links curtos.",
  },
};

const id: LandingCopy = {
  meta: {
    title: "Bitlink — Link di bio + link pendek, gratis selamanya",
    description:
      "Link di bio dan link pendek tanpa batas dengan statistik, kode QR, UTM, embed, dan tema — gratis selamanya. Tanpa batas bulanan.",
  },
  common: { skip: "Langsung ke konten utama", mainNav: "Navigasi utama", verified: "Terverifikasi", examplePages: "Contoh halaman" },
  nav: {
    shorten: "Pendekkan link",
    how: "Cara kerja",
    product: "Produk",
    faq: "Pertanyaan",
    blog: "Blog",
    resources: "Sumber daya",
    about: "Apa itu Bitlink",
    login: "Masuk",
    cta: "Buat link kamu",
    ctaShort: "Buat link",
    openMenu: "Buka menu",
    closeMenu: "Tutup menu",
    menu: "Menu",
    language: "Bahasa",
  },
  claim: {
    placeholder: "namakamu",
    aria: "Amankan nama pengguna kamu di Bitlink",
    idle: "Amankan nama pengguna kamu di Bitlink",
    checking: "Mengecek…",
    available: "Pilihan bagus — nama ini masih tersedia",
    taken: "Sudah dipakai — coba yang lain",
    invalid: "Gunakan minimal 3 huruf, angka, atau _",
    claimFree: "Amankan gratis",
    getFree: "Buat Bitlink kamu gratis",
  },
  hero: {
    badge: "Gratis selamanya · tanpa paket berbayar",
    line1: "Satu link untuk",
    words: ["musisi", "chef", "kreator", "coach", "toko online", "podcaster"],
    lead: "Musik, video, produk, dan jadwal kamu dalam satu halaman — plus link pendek, kode QR, dan statistik untuk melihat apa yang benar-benar diklik.",
    shortenPrompt: "Cuma butuh link pendek?",
    shortenLink: "Pendekkan URL gratis, tanpa daftar →",
    included: ["Link tanpa batas", "Link pendek + QR", "Produk dan tip", "Domain sendiri"],
  },
  shortener: {
    eyebrow: "Pemendek link gratis",
    title: "Pendekkan link sekarang juga.",
    body: "Tanpa akun dan tanpa batas. Daftar gratis untuk melihat statistik klik dan menyimpan link kamu selamanya.",
    more: "Selengkapnya",
  },
  creators: {
    title: "Dibuat untuk orang yang berkarya.",
    body: "Halaman di bawah ini adalah contoh yang bisa kamu buat dalam beberapa menit.",
    showcase: ["Musisi", "Chef", "Fotografer", "Coach", "Toko online", "DJ", "Podcaster", "Fashion", "Kreator", "Startup"],
  },
  product: {
    eyebrow: "Halaman kamu",
    title: "Lebih dari sekadar daftar link.",
    play: {
      title: "Putar langsung di halaman",
      body: "Tempel link YouTube atau Spotify dan link itu jadi pemutar di halaman kamu. Dengan link lagu, pengunjung melihat semua platform dan cuplikan 30 detik.",
      single: "Single",
      videoTitle: "Live di Jakarta — konser lengkap",
    },
    sell: {
      title: "Jualan tanpa toko online",
      body: "Kartu produk dengan harga dan link pembayaran kamu sendiri. Kami tidak mengambil komisi.",
      items: ["Program 12 minggu", "Sesi coaching 1:1"],
      prices: ["Rp 249rb", "Rp 150rb"],
      gateways: "Shopee · Tokopedia · PayPal · WhatsApp",
    },
    collections: { title: "Koleksi dalam grid", body: "Kelompokkan link dengan foto: portofolio, menu, atau lookbook." },
    tips: {
      title: "Tip dan daftar email",
      body: "Biarkan penggemar mendukung kamu dan tetap terhubung, tanpa bergantung pada algoritma.",
      coffee: "Traktir aku kopi ☕",
      emailPlaceholder: "kamu@email.com",
      join: "Gabung",
    },
    drops: {
      title: "Rilis terjadwal dan link privat",
      body: "Jadwalkan link agar tayang tepat saat rilis, atau lindungi dengan kata sandi.",
      merch: "Rilis merchandise",
      when: "Jum 18.00",
      presskit: "Press kit",
      locked: "🔒 Terkunci",
    },
  },
  design: {
    eyebrow: "Desain",
    title: "Buat sesuai gayamu.",
    body: "Unggah latar belakang sendiri, pilih font dan bentuk tombol, tambahkan animasi pada link penting — lalu terbitkan di domain kamu sendiri.",
    variants: { paper: "Kertas", photo: "Latar foto", midnight: "Tengah malam", blush: "Merah muda" },
    chips: ["Foto latar", "Pil · bulat · kotak", "Animasi link ✨"],
  },
  share: {
    eyebrow: "Bagikan",
    title: "Di mana pun audiens kamu berada.",
    body: "Satu URL untuk setiap bio dan deskripsi video, plus kode QR untuk menu, poster, atau meja merchandise.",
    steps: [
      { title: "Amankan nama kamu", body: "Pilih bitlink.click/namakamu — hanya butuh beberapa detik." },
      { title: "Tambahkan yang kamu bagikan", body: "Link, video, musik, produk, tip, formulir pendaftaran." },
      { title: "Pasang di mana saja", body: "Bio, deskripsi video, QR yang dicetak. Lalu pantau kliknya." },
    ],
    cards: { qr: "Dicetak di menu", youtube: "Deskripsi video", tiktok: "Bio TikTok", instagram: "Bio Instagram" },
    scan: "Pindai untuk lihat resep dan reservasi",
  },
  shortLinks: {
    eyebrow: "Link pendek",
    title: "Link pendek, tanpa batas bulanan.",
    body: "Alias kustom, tag UTM, arahkan pengguna iPhone dan Android ke toko aplikasi yang berbeda, alihkan per negara — dan ubah tujuan bahkan setelah QR dicetak.",
    cta: "Buat link pendek",
    panel: "Link pendek",
    newBtn: "+ Baru",
    clicks: "klik",
    rows: [
      { dest: "tiket.dimasaditya.id/tur", clicks: "4.812", rule: "utm_source=ig" },
      { dest: "iOS → App Store · Android → Play", clicks: "1.306", rule: "Pengalihan per perangkat" },
      { dest: "tokosari.id/promo", clicks: "967", rule: "Hanya Indonesia" },
    ],
  },
  analytics: {
    eyebrow: "Statistik",
    title: "Ketahui apa yang diklik.",
    body: "Tayangan, klik, sumber, dan negara untuk setiap link. Ekspor ke CSV kapan saja.",
    last14: "Klik · 14 hari terakhir",
    total: "8.214",
    topSources: "Sumber teratas",
    sources: ["Instagram", "TikTok", "Kode QR", "Langsung"],
    countries: [
      { flag: "🇮🇩", name: "Indonesia", n: "5,3 rb" },
      { flag: "🇲🇾", name: "Malaysia", n: "1,4 rb" },
      { flag: "🇸🇬", name: "Singapura", n: "720" },
    ],
  },
  domain: {
    eyebrow: "Domain sendiri",
    title: "Merek kamu di bilah alamat.",
    body: "Tambahkan record TXT untuk verifikasi, arahkan CNAME ke Bitlink, dan halaman kamu tayang di links.merekkamu.com.",
    portfolio: "Portofolio",
    book: "Pesan sesi",
  },
  faqTitle: "Pertanyaan yang sering diajukan",
  faqs: [
    {
      q: "Apa itu Bitlink? Apakah sama dengan Bitly?",
      a: "Bitlink (bitlink.click) adalah link di bio dan pemendek link gratis. Bitlink adalah produk independen: bukan Bitly dan tidak berafiliasi dengan Bitly, yang memakai kata “bitlink” untuk link pendek yang dibuat di bit.ly.",
    },
    {
      q: "Bisakah saya membagikan lagu ke semua platform dengan satu link?",
      a: "Bisa. Tempel link Spotify, Apple Music, YouTube Music, atau Deezer dan Bitlink mengubahnya menjadi smart link musik gratis: kartu dengan semua platform, cuplikan 30 detik, dan jumlah klik per platform.",
    },
    {
      q: "Apakah gratis?",
      a: "Ya. Link di bio, link pendek, tema, statistik, kode QR, pengumpulan email dan nomor telepon, penjadwalan, kunci kata sandi, produk, dan domain sendiri — semuanya termasuk. Tanpa paket berbayar.",
    },
    {
      q: "Bisakah saya memendekkan link tanpa membuat akun?",
      a: "Bisa. Pakai pemendek link gratis di bitlink.click, tempel link apa saja, dan langsung dapat URL pendek tanpa daftar. Kalau ingin melihat statistik klik, cukup buat akun gratis.",
    },
    {
      q: "Ada fitur link pendek juga?",
      a: "Ada. Link pendek tanpa batas dengan alias kustom, UTM, aturan per perangkat dan lokasi, tujuan yang bisa diubah, statistik klik, dan kode QR — tanpa batas gratis seperti di Bitly.",
    },
    {
      q: "Bisakah saya memakai domain sendiri?",
      a: "Bisa. Verifikasi kepemilikan dengan record DNS TXT, arahkan CNAME ke Bitlink, dan terbitkan profil kamu di links.merekkamu.com.",
    },
    {
      q: "Bisakah saya menjual produk?",
      a: "Bisa. Tambahkan kartu produk dengan harga dan URL pembayaran eksternal (Shopee, Tokopedia, link pembayaran, WhatsApp…). Kami tidak mengambil komisi sama sekali.",
    },
    {
      q: "Apakah saya perlu website?",
      a: "Tidak. Bitlink adalah halaman kamu. Pasang satu URL di Instagram, TikTok, YouTube, atau cetak kode QR.",
    },
    {
      q: "Bisakah saya mengunci atau menjadwalkan link?",
      a: "Bisa. Lindungi halaman atau satu link dengan kata sandi dan atur kapan link muncul.",
    },
    {
      q: "Bisakah tombol Bitlink disembunyikan?",
      a: "Tidak. Setiap halaman publik menampilkan “Buat Bitlink kamu” agar pengunjung juga bisa membuat halamannya sendiri.",
    },
  ],
  finalCta: { title: "Amankan nama kamu.", body: "Tanpa kartu. Tanpa paket berbayar. Halaman kamu tayang dalam hitungan menit." },
  footer: {
    tagline: "Link di bio + link pendek, gratis selamanya. Tanpa paket berbayar, tanpa batas bulanan.",
    product: "Produk",
    linkInBio: "Link di bio",
    freeShortener: "Pemendek link gratis",
    shortAndQr: "Link pendek dan kode QR",
    faq: "Pertanyaan umum",
    signUp: "Daftar gratis",
    login: "Masuk",
    guides: "Panduan",
    blog: "Blog",
    note: "Halaman dan foto contoh hanya ilustrasi.",
    about: "Apa itu Bitlink?",
    notBitly: "Bitlink adalah produk independen dan tidak berafiliasi dengan Bitly. “Bitlink” di bit.ly adalah nama yang dipakai Bitly untuk link pendeknya sendiri.",
  },
};

export const LANDING: Record<SiteLang, LandingCopy> = { en, es, pt, id };

/* ------------------------------------------------------------------ */
/* Example profiles shown in the phone mockups (text overlays by id).  */
/* ------------------------------------------------------------------ */

export type BlockText = {
  title?: string;
  description?: string;
  artist?: string;
  prompt?: string;
  label?: string;
  cta?: string;
  placeholder?: string;
  itemTitles?: string[];
  price?: string;
};

export type ExampleText = {
  tag: string;
  role: string;
  bio: string;
  stat: string;
  blocks: BlockText[];
  /** Local name/handle/domain, so a market sees names that look like its own creators. */
  name?: string;
  handle?: string;
  domain?: string;
};

export const EXAMPLES_TEXT: Record<Exclude<SiteLang, "en">, Record<string, ExampleText>> = {
  es: {
    music: {
      tag: "Música",
      role: "Cantautora",
      bio: "Mi nuevo sencillo “Marea” ya salió 🌊 Gira 2026",
      stat: "+2,4 mil reproducciones esta semana",
      blocks: [
        {},
        { title: "Entradas de la gira — Buenos Aires" },
        { title: "EP Sesiones acústicas", description: "Descarga digital · 5 temas" },
        { label: "Invitame un café ☕" },
      ],
    },
    chef: {
      tag: "Comida",
      role: "Chef y creador de recetas",
      bio: "Recetas fáciles para la semana · Cenas privadas en CDMX",
      stat: "38 reservas de cenas",
      blocks: [
        { title: "Tinga de pollo en 15 min" },
        { title: "Recetas", itemTitles: ["Poke bowl", "Pastel de frutos rojos"] },
        { title: "Recetario de entre semana", description: "PDF · 60 recetas" },
        { title: "Reservá una cena privada" },
      ],
    },
    photo: {
      tag: "Fotografía",
      role: "Fotógrafa de viajes",
      bio: "Cazando luz en lugares lejanos 📷",
      stat: "312 nuevos suscriptores",
      blocks: [
        { title: "Portfolio", itemTitles: ["Bosque", "Equipo"] },
        { title: "Presets de Lightroom", description: "12 looks de película · descarga inmediata" },
        { title: "Reservá una sesión" },
        { prompt: "Carta mensual de fotos", cta: "Sumarme", placeholder: "vos@email.com" },
      ],
    },
    fitness: {
      tag: "Fitness",
      role: "Entrenadora de fuerza",
      bio: "Más fuerte en 20 min al día. Coaching online 🇨🇱",
      stat: "US$ 1.240 en ventas",
      blocks: [
        { title: "Programa de 12 semanas", description: "Entrenamientos + guía de comidas" },
        { title: "Coaching 1:1 — postulate" },
        { title: "Cuerpo completo en 20 min" },
        { title: "Escribime por WhatsApp" },
      ],
    },
  },
  pt: {
    music: {
      tag: "Música",
      role: "Cantora e compositora",
      bio: "Meu novo single “Marea” já saiu 🌊 Turnê 2026",
      stat: "+2,4 mil plays esta semana",
      blocks: [
        {},
        { title: "Ingressos da turnê — Buenos Aires" },
        { title: "EP Sessões acústicas", description: "Download digital · 5 faixas" },
        { label: "Me pague um café ☕" },
      ],
    },
    chef: {
      tag: "Culinária",
      role: "Chef e criador de receitas",
      bio: "Receitas fáceis para o dia a dia · Jantares privados na Cidade do México",
      stat: "38 reservas de jantar",
      blocks: [
        { title: "Tinga de frango em 15 min" },
        { title: "Receitas", itemTitles: ["Poke bowl", "Bolo de frutas vermelhas"] },
        { title: "Livro de receitas do dia a dia", description: "PDF · 60 receitas" },
        { title: "Reserve um jantar privado" },
      ],
    },
    photo: {
      tag: "Fotografia",
      role: "Fotógrafa de viagem",
      bio: "Caçando luz em lugares distantes 📷",
      stat: "312 novos inscritos",
      blocks: [
        { title: "Portfólio", itemTitles: ["Floresta", "Equipamento"] },
        { title: "Presets de Lightroom", description: "12 looks de filme · download imediato" },
        { title: "Agende uma sessão" },
        { prompt: "Carta mensal de fotos", cta: "Entrar", placeholder: "voce@email.com" },
      ],
    },
    fitness: {
      tag: "Fitness",
      role: "Treinadora de força",
      bio: "Mais forte em 20 min por dia. Coaching online 🇨🇱",
      stat: "US$ 1.240 em vendas",
      blocks: [
        { title: "Programa de 12 semanas", description: "Treinos + guia alimentar" },
        { title: "Coaching 1:1 — inscreva-se" },
        { title: "Corpo inteiro em 20 min" },
        { title: "Me chame no WhatsApp" },
      ],
    },
  },
  id: {
    music: {
      name: "Laras Wulandari",
      handle: "laraswulan",
      tag: "Musik",
      role: "Penyanyi dan penulis lagu",
      bio: "Single baruku “Marea” sudah rilis 🌊 Tur 2026",
      stat: "+2,4 rb pemutaran minggu ini",
      blocks: [
        { artist: "Laras Wulandari" },
        { title: "Tiket tur — Jakarta" },
        { title: "EP Sesi Akustik", description: "Unduhan digital · 5 lagu", price: "Rp 49rb" },
        { label: "Traktir aku kopi ☕" },
      ],
    },
    chef: {
      name: "Dimas Pratama",
      handle: "dapurdimas",
      tag: "Kuliner",
      role: "Chef dan pembuat resep",
      bio: "Resep gampang untuk sehari-hari · Private dining di Bandung",
      stat: "38 reservasi makan malam",
      blocks: [
        { title: "Nasi goreng kampung 15 menit" },
        { title: "Resep", itemTitles: ["Sate ayam", "Es cendol"] },
        { title: "Buku resep harian", description: "PDF · 60 resep", price: "Rp 79rb" },
        { title: "Pesan private dining" },
      ],
    },
    photo: {
      name: "Ayu Kartika",
      handle: "ayukartika",
      domain: "links.ayukartika.com",
      tag: "Fotografi",
      role: "Fotografer perjalanan",
      bio: "Berburu cahaya di tempat-tempat jauh 📷",
      stat: "312 pelanggan baru",
      blocks: [
        { title: "Portofolio", itemTitles: ["Tanah Lot", "Peralatan"] },
        { title: "Preset Lightroom", description: "12 nuansa film · langsung unduh", price: "Rp 99rb" },
        { title: "Pesan sesi foto" },
        { prompt: "Surat foto bulanan", cta: "Gabung", placeholder: "kamu@email.com" },
      ],
    },
    fitness: {
      name: "Putri Anggraini",
      handle: "putrifit",
      tag: "Kebugaran",
      role: "Pelatih kekuatan",
      bio: "Lebih kuat dalam 20 menit sehari. Coaching online 🇮🇩",
      stat: "Rp 18,6 jt penjualan",
      blocks: [
        { title: "Program 12 minggu", description: "Latihan + panduan makan", price: "Rp 249rb" },
        { title: "Coaching 1:1 — daftar" },
        { title: "Latihan seluruh tubuh 20 menit" },
        { title: "Chat aku di WhatsApp" },
      ],
    },
  },
};
