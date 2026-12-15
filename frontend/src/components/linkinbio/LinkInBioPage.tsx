import Link from "next/link";
import { LandingNav } from "@/components/landing/LandingNav";
import { SiteFooter } from "@/components/SiteFooter";
import { breadcrumbLd, faqLd, JsonLd, softwareLd } from "@/lib/jsonld";
import { LANG_LABEL, linkInBioPath, SITE_LANGS, type SiteLang } from "@/lib/i18n/site";
import { siteUrl } from "@/lib/site";

type Copy = {
  title: string;
  description: string;
  h1: string;
  lead: string;
  cta: string;
  ctaNote: string;
  featuresTitle: string;
  features: { title: string; text: string }[];
  compareTitle: string;
  compareHead: [string, string, string];
  compareRows: [string, string, string][];
  stepsTitle: string;
  steps: string[];
  faqTitle: string;
  faqs: { q: string; a: string }[];
  guidesTitle: string;
  guides: { href: string; label: string }[];
};

export const LINK_IN_BIO_COPY: Record<SiteLang, Copy> = {
  en: {
    title: "Free Link in Bio: Unlimited Bio Links with Analytics | Bitlink",
    description:
      "Create a free link in bio page in minutes: unlimited links, sections, YouTube and Spotify embeds, QR codes and click analytics. No plans, no card.",
    h1: "Free link in bio, with unlimited links",
    lead: "One short link — bitlink.click/yourname — that opens a page with everything you share: shop, music, videos, WhatsApp, bookings. Paste it in your Instagram, TikTok or YouTube bio.",
    cta: "Create my link in bio",
    ctaNote: "Free forever. No paid plans, no card.",
    featuresTitle: "Everything included, for free",
    features: [
      { title: "Unlimited links and sections", text: "Group links into titled sections and show them as a list or a grid." },
      { title: "Music smart links and embeds", text: "Paste a song link: one card with Spotify, Apple Music, YouTube Music and Deezer and a 30-second preview. YouTube videos play right on your page." },
      { title: "Click analytics", text: "Views, clicks per link, sources, countries and devices, with CSV export." },
      { title: "Short links and QR codes", text: "A short link and a QR code for every campaign, with UTMs." },
      { title: "Sell with 0% commission", text: "Product cards with checkout links (Stripe, PayPal, Mercado Pago…)." },
      { title: "Your own domain", text: "Point a domain you own to your page for the shortest bio link." },
    ],
    compareTitle: "Bitlink vs typical free plans",
    compareHead: ["", "Bitlink", "Typical free plan"],
    compareRows: [
      ["Links on your page", "Unlimited", "Often limited"],
      ["Click analytics", "Included", "Often paid"],
      ["Short links + QR codes", "Unlimited", "Not included or capped"],
      ["Custom domain", "Free", "Paid"],
      ["Price", "$0", "$0 with upsells"],
    ],
    stepsTitle: "How to create your link in bio",
    steps: [
      "Sign up free and claim bitlink.click/yourname.",
      "Add your links, sections and embeds; put your main goal first.",
      "Choose a theme, colors and fonts.",
      "Paste the link in your Instagram, TikTok and YouTube bios.",
    ],
    faqTitle: "Frequently asked questions",
    faqs: [
      { q: "What is a link in bio?", a: "A single URL you put in your social bio that opens a page with all your links. It's sometimes called a bio link, a link of links or a link hub." },
      { q: "Is Bitlink's link in bio really free?", a: "Yes. Every feature is free: unlimited links, analytics, short links, QR codes and custom domains. There are no paid plans." },
      { q: "Does it work for Instagram and TikTok?", a: "Yes. Paste bitlink.click/yourname in the website field of your Instagram, TikTok, YouTube, X or Threads profile." },
      { q: "Can I see who clicks my bio link?", a: "You see anonymous stats: views, clicks per link, countries, devices and traffic sources." },
      { q: "Is Bitlink the same as Bitly or Linktree?", a: "No. Bitlink is an independent product. It's a free alternative to Linktree for bio pages and to Bitly for short links." },
    ],
    guidesTitle: "Guides",
    guides: [
      { href: "/blog/what-is-a-link-in-bio", label: "What is a link in bio?" },
      { href: "/blog/how-to-add-multiple-links-on-instagram", label: "How to add multiple links on Instagram" },
      { href: "/blog/how-to-add-a-link-in-tiktok-bio", label: "How to add a link to your TikTok bio" },
      { href: "/blog/free-linktree-alternatives", label: "Free Linktree alternatives" },
      { href: "/blog/free-music-smart-link", label: "Free music smart link for every platform" },
    ],
  },
  es: {
    title: "Link en bio gratis: links ilimitados con estadísticas | Bitlink",
    description:
      "Crea tu link en bio gratis en minutos: links ilimitados, secciones, YouTube y Spotify, códigos QR y estadísticas de clics. Sin planes ni tarjeta.",
    h1: "Link en bio gratis, con links ilimitados",
    lead: "Un solo link corto — bitlink.click/tunombre — que abre una página con todo lo que compartes: tienda, música, videos, WhatsApp, turnos. Pégalo en la bio de Instagram, TikTok o YouTube.",
    cta: "Crear mi link en bio",
    ctaNote: "Gratis para siempre. Sin planes pagos ni tarjeta.",
    featuresTitle: "Todo incluido, gratis",
    features: [
      { title: "Links y secciones ilimitados", text: "Agrupa tus links en secciones con título y muéstralos en lista o en grilla." },
      { title: "Smart links de música y embeds", text: "Pega el link de una canción: una tarjeta con Spotify, Apple Music, YouTube Music y Deezer y preview de 30 segundos. Los videos de YouTube se reproducen en tu página." },
      { title: "Estadísticas de clics", text: "Visitas, clics por link, orígenes, países y dispositivos, con exportación CSV." },
      { title: "Links cortos y QR", text: "Un link corto y un QR para cada campaña, con UTMs." },
      { title: "Vende con 0% de comisión", text: "Tarjetas de producto con link de pago (Mercado Pago, Stripe, PayPal…)." },
      { title: "Tu propio dominio", text: "Conecta un dominio tuyo para tener el link en bio más corto." },
    ],
    compareTitle: "Bitlink vs los planes gratis habituales",
    compareHead: ["", "Bitlink", "Plan gratis habitual"],
    compareRows: [
      ["Links en tu página", "Ilimitados", "A menudo limitados"],
      ["Estadísticas de clics", "Incluidas", "A menudo pagas"],
      ["Links cortos + QR", "Ilimitados", "No incluidos o con tope"],
      ["Dominio propio", "Gratis", "Pago"],
      ["Precio", "USD 0", "USD 0 con upsells"],
    ],
    stepsTitle: "Cómo crear tu link en bio",
    steps: [
      "Regístrate gratis y reserva bitlink.click/tunombre.",
      "Agrega tus links, secciones y embeds; pon primero tu objetivo principal.",
      "Elige tema, colores y tipografía.",
      "Pega el link en la bio de Instagram, TikTok y YouTube.",
    ],
    faqTitle: "Preguntas frecuentes",
    faqs: [
      { q: "¿Qué es un link en bio?", a: "Un único link que pones en la biografía de tus redes y que abre una página con todos tus enlaces. También se le dice bio link, biolink o link de links." },
      { q: "¿El link en bio de Bitlink es gratis de verdad?", a: "Sí. Todas las funciones son gratis: links ilimitados, estadísticas, links cortos, QR y dominio propio. No hay planes pagos." },
      { q: "¿Sirve para Instagram y TikTok?", a: "Sí. Pega bitlink.click/tunombre en el campo de sitio web de tu perfil de Instagram, TikTok, YouTube, X o Threads." },
      { q: "¿Puedo ver quién hace clic en mi link en bio?", a: "Ves estadísticas anónimas: visitas, clics por link, países, dispositivos y orígenes del tráfico." },
      { q: "¿Bitlink es lo mismo que Bitly o Linktree?", a: "No. Bitlink es un producto independiente: una alternativa gratis a Linktree para la página de bio y a Bitly para los links cortos." },
    ],
    guidesTitle: "Guías",
    guides: [
      { href: "/es/blog/que-es-un-link-en-bio", label: "¿Qué es un link en bio?" },
      { href: "/es/blog/como-poner-varios-links-en-instagram", label: "Cómo poner varios links en Instagram" },
      { href: "/es/blog/como-poner-link-en-tiktok", label: "Cómo poner un link en TikTok" },
      { href: "/es/blog/alternativas-gratis-a-linktree", label: "Alternativas gratis a Linktree" },
      { href: "/es/blog/smart-link-musica-gratis", label: "Smart link de música gratis" },
    ],
  },
  pt: {
    title: "Link na bio grátis: links ilimitados com estatísticas | Bitlink",
    description:
      "Crie seu link na bio grátis em minutos: links ilimitados, seções, YouTube e Spotify, QR codes e estatísticas de cliques. Sem planos, sem cartão.",
    h1: "Link na bio grátis, com links ilimitados",
    lead: "Um só link curto — bitlink.click/seunome — que abre uma página com tudo o que você compartilha: loja, música, vídeos, WhatsApp, agenda. Cole na bio do Instagram, TikTok ou YouTube.",
    cta: "Criar meu link na bio",
    ctaNote: "Grátis para sempre. Sem planos pagos, sem cartão.",
    featuresTitle: "Tudo incluído, de graça",
    features: [
      { title: "Links e seções ilimitados", text: "Agrupe seus links em seções com título e mostre em lista ou grade." },
      { title: "Smart links de música e embeds", text: "Cole o link de uma música: um card com Spotify, Apple Music, YouTube Music e Deezer e prévia de 30 segundos. Vídeos do YouTube tocam na sua página." },
      { title: "Estatísticas de cliques", text: "Visitas, cliques por link, origens, países e dispositivos, com exportação CSV." },
      { title: "Links curtos e QR code", text: "Um link curto e um QR code para cada campanha, com UTMs." },
      { title: "Venda com 0% de comissão", text: "Cards de produto com link de pagamento (Mercado Pago, Stripe, PayPal…)." },
      { title: "Seu próprio domínio", text: "Conecte um domínio seu para ter o link na bio mais curto." },
    ],
    compareTitle: "Bitlink vs os planos grátis comuns",
    compareHead: ["", "Bitlink", "Plano grátis comum"],
    compareRows: [
      ["Links na sua página", "Ilimitados", "Muitas vezes limitados"],
      ["Estatísticas de cliques", "Incluídas", "Muitas vezes pagas"],
      ["Links curtos + QR code", "Ilimitados", "Não incluídos ou com limite"],
      ["Domínio próprio", "Grátis", "Pago"],
      ["Preço", "R$ 0", "R$ 0 com upsells"],
    ],
    stepsTitle: "Como criar seu link na bio",
    steps: [
      "Cadastre-se grátis e garanta bitlink.click/seunome.",
      "Adicione seus links, seções e embeds; coloque primeiro o seu objetivo principal.",
      "Escolha tema, cores e fontes.",
      "Cole o link na bio do Instagram, TikTok e YouTube.",
    ],
    faqTitle: "Perguntas frequentes",
    faqs: [
      { q: "O que é link na bio?", a: "Um único link que você coloca na bio das redes sociais e que abre uma página com todos os seus links. Também chamado de bio link, biolink ou link da bio." },
      { q: "O link na bio do Bitlink é grátis mesmo?", a: "Sim. Todas as funções são grátis: links ilimitados, estatísticas, links curtos, QR codes e domínio próprio. Não há planos pagos." },
      { q: "Funciona no Instagram e no TikTok?", a: "Sim. Cole bitlink.click/seunome no campo de site do seu perfil do Instagram, TikTok, YouTube, X ou Threads." },
      { q: "Quantos links posso colocar na bio do Instagram?", a: "O Instagram aceita até 5 links no perfil, mas só mostra o primeiro. Com o Bitlink, esse primeiro link abre uma página com quantos links você quiser." },
      { q: "O Bitlink é o mesmo que Bitly ou Linktree?", a: "Não. O Bitlink é um produto independente: uma alternativa grátis ao Linktree para a página da bio e ao Bitly para links curtos." },
    ],
    guidesTitle: "Guias",
    guides: [
      { href: "/pt/blog/o-que-e-link-na-bio", label: "O que é link na bio?" },
      { href: "/pt/blog/como-colocar-varios-links-no-instagram", label: "Como colocar mais de um link na bio do Instagram" },
      { href: "/pt/blog/como-colocar-2-links-no-story-do-instagram", label: "Como colocar 2 links no story do Instagram" },
      { href: "/pt/blog/alternativas-gratis-ao-linktree", label: "Alternativas grátis ao Linktree" },
      { href: "/pt/blog/smart-link-musica-gratis", label: "Smart link de música grátis" },
    ],
  },
  id: {
    title: "Link di bio gratis: link tanpa batas dengan statistik | Bitlink",
    description:
      "Buat link di bio gratis dalam hitungan menit: link tanpa batas, bagian, YouTube dan Spotify, kode QR, dan statistik klik. Tanpa paket berbayar, tanpa kartu.",
    h1: "Link di bio gratis, dengan link tanpa batas",
    lead: "Satu link pendek — bitlink.click/namakamu — yang membuka halaman berisi semua yang kamu bagikan: toko, musik, video, WhatsApp, jadwal. Tempel di bio Instagram, TikTok, atau YouTube.",
    cta: "Buat link di bio saya",
    ctaNote: "Gratis selamanya. Tanpa paket berbayar, tanpa kartu.",
    featuresTitle: "Semua termasuk, gratis",
    features: [
      { title: "Link dan bagian tanpa batas", text: "Kelompokkan link dalam bagian berjudul dan tampilkan sebagai daftar atau grid." },
      { title: "Smart link musik dan embed", text: "Tempel link lagu: kartu dengan Spotify, Apple Music, YouTube Music, dan Deezer plus cuplikan 30 detik. Video YouTube diputar langsung di halaman kamu." },
      { title: "Statistik klik", text: "Kunjungan, klik per link, sumber, negara, dan perangkat, dengan ekspor CSV." },
      { title: "Link pendek dan kode QR", text: "Satu link pendek dan kode QR untuk setiap kampanye, dengan UTM." },
      { title: "Jualan dengan komisi 0%", text: "Kartu produk dengan link pembayaran atau link Shopee, Tokopedia, dan WhatsApp kamu." },
      { title: "Domain sendiri", text: "Hubungkan domain milikmu supaya link di bio jadi lebih pendek." },
    ],
    compareTitle: "Bitlink vs paket gratis pada umumnya",
    compareHead: ["", "Bitlink", "Paket gratis biasa"],
    compareRows: [
      ["Link di halaman kamu", "Tanpa batas", "Sering dibatasi"],
      ["Statistik klik", "Termasuk", "Sering berbayar"],
      ["Link pendek + kode QR", "Tanpa batas", "Tidak termasuk atau dibatasi"],
      ["Domain sendiri", "Gratis", "Berbayar"],
      ["Harga", "Rp 0", "Rp 0 dengan tawaran upgrade"],
    ],
    stepsTitle: "Cara membuat link di bio",
    steps: [
      "Daftar gratis dan amankan bitlink.click/namakamu.",
      "Tambahkan link, bagian, dan embed; taruh tujuan utama kamu paling atas.",
      "Pilih tema, warna, dan font.",
      "Tempel link-nya di bio Instagram, TikTok, dan YouTube.",
    ],
    faqTitle: "Pertanyaan yang sering diajukan",
    faqs: [
      { q: "Apa itu link di bio?", a: "Satu link yang kamu pasang di bio media sosial dan membuka halaman berisi semua link kamu. Sering juga disebut bio link, biolink, atau link bio." },
      { q: "Apakah link di bio Bitlink benar-benar gratis?", a: "Ya. Semua fitur gratis: link tanpa batas, statistik, link pendek, kode QR, dan domain sendiri. Tidak ada paket berbayar." },
      { q: "Apakah bisa dipakai di Instagram dan TikTok?", a: "Bisa. Tempel bitlink.click/namakamu di kolom situs web profil Instagram, TikTok, YouTube, X, atau Threads kamu." },
      { q: "Berapa banyak link yang bisa dipasang di bio Instagram?", a: "Instagram menerima hingga 5 link di profil, tapi hanya menampilkan yang pertama. Dengan Bitlink, link pertama itu membuka halaman dengan link sebanyak yang kamu mau." },
      { q: "Apakah Bitlink sama dengan Bitly atau Linktree?", a: "Tidak. Bitlink adalah produk independen: alternatif gratis untuk Linktree sebagai halaman bio dan untuk Bitly sebagai link pendek." },
    ],
    guidesTitle: "Panduan",
    guides: [
      { href: "/id/blog/apa-itu-link-di-bio", label: "Apa itu link di bio?" },
      { href: "/id/blog/cara-menaruh-banyak-link-di-bio-instagram", label: "Cara menaruh banyak link di bio Instagram" },
      { href: "/id/blog/cara-memasang-link-di-bio-tiktok", label: "Cara memasang link di bio TikTok" },
      { href: "/id/blog/jualan-di-instagram-tanpa-toko-online", label: "Jualan di Instagram tanpa toko online" },
      { href: "/id/buat-link-whatsapp", label: "Buat link WhatsApp (wa.me) gratis" },
    ],
  },
  fr: {
    title: "Lien en bio gratuit : liens illimités avec statistiques | Bitlink",
    description:
      "Crée une page de lien en bio gratuite en quelques minutes : liens illimités, sections, intégrations YouTube et Spotify, QR codes et statistiques de clics. Sans abonnement, sans carte bancaire.",
    h1: "Lien en bio gratuit, avec des liens illimités",
    lead: "Un seul lien court — bitlink.click/tonnom — qui ouvre une page avec tout ce que tu partages : boutique, musique, vidéos, WhatsApp, réservations. Colle-le dans ta bio Instagram, TikTok ou YouTube.",
    cta: "Créer mon lien en bio",
    ctaNote: "Gratuit pour toujours. Sans abonnement, sans carte bancaire.",
    featuresTitle: "Tout est inclus, gratuitement",
    features: [
      { title: "Liens et sections illimités", text: "Regroupe tes liens en sections titrées et affiche-les en liste ou en grille." },
      { title: "Smart links musicaux et intégrations", text: "Colle un lien de morceau : une carte avec Spotify, Apple Music, YouTube Music et Deezer, et un extrait de 30 secondes. Les vidéos YouTube se lisent directement sur ta page." },
      { title: "Statistiques de clics", text: "Vues, clics par lien, sources, pays et appareils, avec export CSV." },
      { title: "Liens courts et QR codes", text: "Un lien court et un QR code pour chaque campagne, avec UTM." },
      { title: "Vends avec 0 % de commission", text: "Des cartes produit avec des liens de paiement (Stripe, PayPal…)." },
      { title: "Ton propre domaine", text: "Pointe un domaine que tu possèdes vers ta page pour le lien en bio le plus court." },
    ],
    compareTitle: "Bitlink vs les offres gratuites habituelles",
    compareHead: ["", "Bitlink", "Offre gratuite habituelle"],
    compareRows: [
      ["Liens sur ta page", "Illimités", "Souvent limités"],
      ["Statistiques de clics", "Incluses", "Souvent payantes"],
      ["Liens courts + QR codes", "Illimités", "Non inclus ou plafonnés"],
      ["Domaine personnalisé", "Gratuit", "Payant"],
      ["Prix", "0 €", "0 € avec des options payantes"],
    ],
    stepsTitle: "Comment créer ton lien en bio",
    steps: [
      "Inscris-toi gratuitement et réserve bitlink.click/tonnom.",
      "Ajoute tes liens, sections et intégrations ; mets ton objectif principal en premier.",
      "Choisis un thème, des couleurs et des polices.",
      "Colle le lien dans tes bios Instagram, TikTok et YouTube.",
    ],
    faqTitle: "Questions fréquentes",
    faqs: [
      { q: "Qu’est-ce qu’un lien en bio ?", a: "Une URL unique que tu mets dans la bio de tes réseaux sociaux et qui ouvre une page avec tous tes liens. On parle aussi de « bio link », de « lien de liens » ou de hub de liens." },
      { q: "Le lien en bio de Bitlink est-il vraiment gratuit ?", a: "Oui. Toutes les fonctionnalités sont gratuites : liens illimités, statistiques, liens courts, QR codes et domaines personnalisés. Il n’y a aucun abonnement." },
      { q: "Ça marche pour Instagram et TikTok ?", a: "Oui. Colle bitlink.click/tonnom dans le champ site web de ton profil Instagram, TikTok, YouTube, X ou Threads." },
      { q: "Puis-je voir qui clique sur mon lien en bio ?", a: "Tu vois des statistiques anonymes : vues, clics par lien, pays, appareils et sources de trafic." },
      { q: "Bitlink, c’est la même chose que Bitly ou Linktree ?", a: "Non. Bitlink est un produit indépendant. C’est une alternative gratuite à Linktree pour les pages de bio et à Bitly pour les liens courts." },
    ],
    guidesTitle: "Outils gratuits",
    guides: [
      { href: "/fr/generateur-lien-whatsapp", label: "Créer un lien WhatsApp (wa.me) gratuit" },
      { href: "/fr/generateur-de-qr-code", label: "Créer un QR code avec logo" },
      { href: "/fr/generateur-utm", label: "Créer un lien avec paramètres UTM" },
      { href: "/raccourcisseur-de-liens", label: "Raccourcisseur d’URL gratuit" },
      { href: "/fr/verificateur-de-liens-courts", label: "Vérifier où mène un lien court" },
    ],
  },
  tr: {
    title: "Ücretsiz bio linki: istatistikli sınırsız link | Bitlink",
    description:
      "Birkaç dakikada ücretsiz bir bio linki sayfası oluştur: sınırsız link, bölümler, YouTube ve Spotify gömme, QR kodları ve tıklama istatistikleri. Abonelik yok, kredi kartı yok.",
    h1: "Sınırsız linkli ücretsiz bio linki",
    lead: "Tek bir kısa link — bitlink.click/adin — paylaştığın her şeyi tek sayfada açar: mağaza, müzik, videolar, WhatsApp, rezervasyonlar. Instagram, TikTok veya YouTube biyografine yapıştır.",
    cta: "Bio linkimi oluştur",
    ctaNote: "Sonsuza kadar ücretsiz. Abonelik yok, kredi kartı yok.",
    featuresTitle: "Her şey ücretsiz ve dahil",
    features: [
      { title: "Sınırsız link ve bölüm", text: "Linklerini başlıklı bölümlerde grupla, liste ya da ızgara olarak göster." },
      { title: "Müzik smart link’leri ve gömülü içerik", text: "Bir şarkı linki yapıştır: Spotify, Apple Music, YouTube Music ve Deezer’lı bir kart ve 30 saniyelik önizleme. YouTube videoları doğrudan sayfanda oynar." },
      { title: "Tıklama istatistikleri", text: "Görüntülenme, link başına tıklama, kaynak, ülke ve cihaz; CSV dışa aktarma." },
      { title: "Kısa linkler ve QR kodları", text: "Her kampanya için UTM’li bir kısa link ve bir QR kodu." },
      { title: "%0 komisyonla sat", text: "Ödeme linkli ürün kartları (iyzico, PayTR, Shopier…)." },
      { title: "Kendi alan adın", text: "Sahip olduğun bir alan adını sayfana yönlendir, en kısa bio linkine sahip ol." },
    ],
    compareTitle: "Bitlink ile her zamanki ücretsiz planlar",
    compareHead: ["", "Bitlink", "Her zamanki ücretsiz plan"],
    compareRows: [
      ["Sayfandaki linkler", "Sınırsız", "Genellikle sınırlı"],
      ["Tıklama istatistikleri", "Dahil", "Genellikle ücretli"],
      ["Kısa linkler + QR kodları", "Sınırsız", "Dahil değil ya da sınırlı"],
      ["Özel alan adı", "Ücretsiz", "Ücretli"],
      ["Fiyat", "₺0", "Ücretli seçeneklerle ₺0"],
    ],
    stepsTitle: "Bio linkini nasıl oluşturursun",
    steps: [
      "Ücretsiz kaydol ve bitlink.click/adin adresini al.",
      "Linklerini, bölümlerini ve gömülü içeriklerini ekle; ana hedefini en üste koy.",
      "Bir tema, renkler ve yazı tipleri seç.",
      "Linki Instagram, TikTok ve YouTube biyografilerine yapıştır.",
    ],
    faqTitle: "Sık sorulan sorular",
    faqs: [
      { q: "Bio linki nedir?", a: "Sosyal medya biyografine koyduğun ve tüm linklerinin olduğu bir sayfayı açan tek bir URL’dir. “Bio link”, “link ağacı” veya link merkezi de denir." },
      { q: "Bitlink’in bio linki gerçekten ücretsiz mi?", a: "Evet. Tüm özellikler ücretsiz: sınırsız link, istatistikler, kısa linkler, QR kodları ve özel alan adları. Abonelik yok." },
      { q: "Instagram ve TikTok’ta çalışır mı?", a: "Evet. bitlink.click/adin adresini Instagram, TikTok, YouTube, X veya Threads profilinin web sitesi alanına yapıştır." },
      { q: "Bio linkime kimin tıkladığını görebilir miyim?", a: "Anonim istatistikler görürsün: görüntülenme, link başına tıklama, ülke, cihaz ve trafik kaynakları." },
      { q: "Bitlink, Bitly veya Linktree ile aynı mı?", a: "Hayır. Bitlink bağımsız bir üründür. Bio sayfaları için Linktree’ye, kısa linkler için Bitly’ye ücretsiz bir alternatiftir." },
    ],
    guidesTitle: "Ücretsiz araçlar",
    guides: [
      { href: "/tr/whatsapp-link-olusturucu", label: "Ücretsiz WhatsApp linki (wa.me) oluştur" },
      { href: "/tr/qr-kod-olusturucu", label: "Logolu QR kodu oluştur" },
      { href: "/tr/utm-olusturucu", label: "UTM parametreli link oluştur" },
      { href: "/link-kisaltici", label: "Ücretsiz URL kısaltıcı" },
      { href: "/tr/kisa-link-kontrol", label: "Kısa linkin nereye gittiğini kontrol et" },
    ],
  },
};

export function LinkInBioPage({ lang }: { lang: SiteLang }) {
  const t = LINK_IN_BIO_COPY[lang];
  const path = linkInBioPath(lang);
  const alternates = Object.fromEntries(SITE_LANGS.map((l) => [l, linkInBioPath(l)])) as Record<SiteLang, string>;
  const WEB = siteUrl();
  return (
    <div lang={LANG_LABEL[lang].html} className="landing-root min-h-screen overflow-x-clip bg-white text-ink">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            softwareLd(),
            faqLd([...t.faqs], `${WEB}${path}#faq`),
            breadcrumbLd([
              { name: "Bitlink", path: lang === "en" ? "/" : `/${lang}` },
              { name: t.h1, path },
            ]),
          ],
        }}
      />
      <LandingNav lang={lang} alternates={alternates} />
      <main id="main" className="px-5 py-16 md:px-8 md:py-24">
        <div className="mx-auto max-w-3xl">
          <h1 className="font-display text-4xl font-extrabold tracking-tight md:text-6xl">{t.h1}</h1>
          <p className="mt-4 max-w-xl text-lg text-meetup-muted">{t.lead}</p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link href="/register" className="mu-btn-primary">
              {t.cta}
            </Link>
            <span className="text-sm text-meetup-muted">{t.ctaNote}</span>
          </div>

          <section className="mt-16">
            <h2 className="font-display text-2xl font-bold md:text-3xl">{t.featuresTitle}</h2>
            <ul className="mt-6 grid gap-6 sm:grid-cols-2">
              {t.features.map((f) => (
                <li key={f.title}>
                  <p className="font-semibold">
                    <span className="text-emerald-600">✓</span> {f.title}
                  </p>
                  <p className="mt-1 text-meetup-muted">{f.text}</p>
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-16">
            <h2 className="font-display text-2xl font-bold md:text-3xl">{t.compareTitle}</h2>
            <div className="mt-6 overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-ink/10">
                    {t.compareHead.map((h, i) => (
                      <th key={i} className="py-2 pr-4 font-semibold">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {t.compareRows.map((row) => (
                    <tr key={row[0]} className="border-b border-ink/5">
                      <td className="py-2 pr-4 font-medium">{row[0]}</td>
                      <td className="py-2 pr-4">{row[1]}</td>
                      <td className="py-2 pr-4 text-meetup-muted">{row[2]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="mt-16">
            <h2 className="font-display text-2xl font-bold md:text-3xl">{t.stepsTitle}</h2>
            <ol className="mt-4 list-decimal space-y-2 pl-5 text-ink/80">
              {t.steps.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
          </section>

          <section id="faq" className="mt-16 scroll-mt-24">
            <h2 className="font-display text-2xl font-bold md:text-3xl">{t.faqTitle}</h2>
            <dl className="mt-6 space-y-6">
              {t.faqs.map((f) => (
                <div key={f.q}>
                  <dt className="font-semibold">{f.q}</dt>
                  <dd className="mt-1 text-meetup-muted">{f.a}</dd>
                </div>
              ))}
            </dl>
          </section>

          <nav aria-label={t.guidesTitle} className="mt-12">
            <h2 className="font-display text-xl font-bold">{t.guidesTitle}</h2>
            <ul className="mt-3 space-y-2">
              {t.guides.map((g) => (
                <li key={g.href}>
                  <a href={g.href} className="font-medium text-ink underline underline-offset-4 hover:text-ink/70">
                    {g.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-14">
            <Link href="/register" className="mu-btn-primary">
              {t.cta}
            </Link>
          </div>
        </div>
      </main>
      <SiteFooter lang={lang} />
    </div>
  );
}
