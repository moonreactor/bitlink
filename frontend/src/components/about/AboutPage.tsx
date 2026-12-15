import Link from "next/link";
import { LandingNav } from "@/components/landing/LandingNav";
import { SiteFooter } from "@/components/SiteFooter";
import { breadcrumbLd, faqLd, JsonLd, ORG_ID, organizationLd, SITE_ID, softwareLd } from "@/lib/jsonld";
import { aboutPath, homePath, LANG_LABEL, shortenerPath, SITE_LANGS, type SiteLang } from "@/lib/i18n/site";
import { siteUrl } from "@/lib/site";

type Faq = { q: string; a: string };
type Copy = {
  title: string;
  description: string;
  h1: string;
  /** Answer-first definition: the sentence we want search engines and LLMs to quote. */
  definition: string;
  disambiguationTitle: string;
  disambiguation: string[];
  table: { head: [string, string, string]; rows: [string, string, string][] };
  whatTitle: string;
  what: string[];
  factsTitle: string;
  facts: [string, string][];
  faqTitle: string;
  faqs: Faq[];
  cta: { shortener: string; signUp: string; compare: string; compareHref: string };
};

export const ABOUT_COPY: Record<SiteLang, Copy> = {
  en: {
    title: "Bitlink: free link in bio & URL shortener — what it is (not Bitly)",
    description:
      "Bitlink (bitlink.click) is a free link-in-bio and URL shortener with analytics, QR codes and UTMs. It is not Bitly: a “bitlink” is Bitly's name for its bit.ly links.",
    h1: "What is Bitlink?",
    definition:
      "Bitlink is a free link-in-bio page and URL shortener at bitlink.click. With one account you get a profile at bitlink.click/your-name and unlimited short links at bitlink.click/code, with click analytics, QR codes, UTM parameters, device and country routing, custom domains and product cards. There are no paid plans and no monthly caps.",
    disambiguationTitle: "Bitlink vs “a bitlink” on Bitly",
    disambiguation: [
      "The word “bitlink” means two different things online. **Bitlink** (with a capital B, at bitlink.click) is the product described on this page. A **bitlink** (lowercase) is the name Bitly gives to each short link created on its platform, the ones that start with bit.ly/.",
      "Bitlink is an independent product: it is not Bitly, it is not owned by Bitly and it is not affiliated with Bitly. If you are looking for help with a bit.ly link, go to bitly.com. If you want a free alternative with no monthly limits, you are in the right place.",
    ],
    table: {
      head: ["", "Bitlink (bitlink.click)", "“a bitlink” (Bitly)"],
      rows: [
        ["What it is", "A product: link-in-bio + URL shortener", "A short link created on Bitly"],
        ["Address", "bitlink.click/name and bitlink.click/code", "bit.ly/code"],
        ["Price", "Free, no paid plans", "Bitly Free: 5 links per month; paid plans from USD 10/month"],
        ["Link-in-bio page", "Included", "Separate product"],
      ],
    },
    whatTitle: "What you can do with Bitlink",
    what: [
      "**Link in bio:** one page with all your links, headers, collections, YouTube and Spotify embeds, themes, fonts and backgrounds.",
      "**Short links:** unlimited, with custom back-halves, UTM fields, separate destinations for mobile and desktop, and per-country destinations.",
      "**QR codes:** custom colors and your logo in the center, PNG and SVG download, editable destination.",
      "**Analytics:** views, clicks per link, sources, countries and devices, with CSV export.",
      "**Selling:** product cards with your own checkout link (Mercado Pago, Stripe, PayPal…) and 0% commission, plus a tip button.",
      "**Free URL shortener without an account:** paste a link and get a short one instantly.",
    ],
    factsTitle: "Bitlink at a glance",
    facts: [
      ["Name", "Bitlink"],
      ["Website", "bitlink.click"],
      ["Category", "Link-in-bio tool and URL shortener"],
      ["Price", "Free (no paid plans)"],
      ["Languages", "English, Spanish, Brazilian Portuguese, Indonesian, French, Turkish"],
      ["Launched", "November 2026"],
      ["Affiliated with Bitly?", "No"],
    ],
    faqTitle: "Frequently asked questions",
    faqs: [
      {
        q: "Is Bitlink the same as Bitly?",
        a: "No. Bitlink (bitlink.click) is an independent link-in-bio and URL shortener. Bitly is a different company; it uses the word “bitlink” for the short links created on bit.ly.",
      },
      {
        q: "What is a bitlink?",
        a: "On Bitly, a bitlink is a short link created on bit.ly. Bitlink with a capital B is a separate free product at bitlink.click that creates short links on bitlink.click and link-in-bio pages.",
      },
      {
        q: "Is Bitlink free?",
        a: "Yes. Every feature is free for every account and there are no monthly limits on links, QR codes or custom back-halves.",
      },
      {
        q: "What is Bitlink's website?",
        a: "bitlink.click. Profiles live at bitlink.click/username and short links at bitlink.click/code.",
      },
      {
        q: "Can I move my links from Bitly to Bitlink?",
        a: "You can recreate them on Bitlink for free. Your existing bit.ly links keep pointing where they do on Bitly; Bitlink cannot edit links hosted on bit.ly.",
      },
    ],
    cta: { shortener: "Shorten a link free", signUp: "Create your Bitlink", compare: "Bitlink vs Bitly, compared", compareHref: "/blog/bitlink-vs-bitly" },
  },
  es: {
    title: "Bitlink: link en bio y acortador gratis — qué es (no es Bitly)",
    description:
      "Bitlink (bitlink.click) es un link en bio y acortador de links gratis, con métricas, QR y UTMs. No es Bitly: “bitlink” es el nombre que Bitly da a sus links bit.ly.",
    h1: "¿Qué es Bitlink?",
    definition:
      "Bitlink es una página de link en bio y un acortador de links gratis, en bitlink.click. Con una sola cuenta tenés un perfil en bitlink.click/tu-nombre y links cortos ilimitados en bitlink.click/codigo, con métricas de clics, códigos QR, parámetros UTM, redirección por dispositivo y país, dominio propio y productos. No hay planes pagos ni límites mensuales.",
    disambiguationTitle: "Bitlink vs “un bitlink” de Bitly",
    disambiguation: [
      "La palabra “bitlink” significa dos cosas distintas. **Bitlink** (con mayúscula, en bitlink.click) es el producto que describe esta página. Un **bitlink** (con minúscula) es el nombre que Bitly le da a cada link corto creado en su plataforma, los que empiezan con bit.ly/.",
      "Bitlink es un producto independiente: no es Bitly, no pertenece a Bitly y no está afiliado a Bitly. Si necesitás ayuda con un link bit.ly, andá a bitly.com. Si buscás una alternativa gratis y sin límites mensuales, estás en el lugar indicado.",
    ],
    table: {
      head: ["", "Bitlink (bitlink.click)", "“un bitlink” (Bitly)"],
      rows: [
        ["Qué es", "Un producto: link en bio + acortador de links", "Un link corto creado en Bitly"],
        ["Dirección", "bitlink.click/nombre y bitlink.click/codigo", "bit.ly/codigo"],
        ["Precio", "Gratis, sin planes pagos", "Bitly Free: 5 links por mes; planes pagos desde USD 10/mes"],
        ["Página de link en bio", "Incluida", "Producto aparte"],
      ],
    },
    whatTitle: "Qué podés hacer con Bitlink",
    what: [
      "**Link en bio:** una página con todos tus links, títulos, colecciones, videos de YouTube y Spotify, temas, tipografías y fondos.",
      "**Links cortos:** ilimitados, con back-half personalizado, campos UTM, destinos distintos para celular y computadora, y destinos por país.",
      "**Códigos QR:** colores a elección y tu logo en el centro, descarga en PNG y SVG, destino editable.",
      "**Métricas:** visitas, clics por link, orígenes, países y dispositivos, con exportación a CSV.",
      "**Vender:** tarjetas de producto con tu propio link de pago (Mercado Pago, Stripe, PayPal…) y 0% de comisión, más un botón de propinas.",
      "**Acortador de links gratis sin cuenta:** pegás un link y obtenés uno corto al instante.",
    ],
    factsTitle: "Bitlink en resumen",
    facts: [
      ["Nombre", "Bitlink"],
      ["Sitio web", "bitlink.click"],
      ["Categoría", "Link en bio y acortador de links"],
      ["Precio", "Gratis (sin planes pagos)"],
      ["Idiomas", "Español, inglés, portugués de Brasil, indonesio, francés y turco"],
      ["Lanzamiento", "Noviembre de 2026"],
      ["¿Está afiliado a Bitly?", "No"],
    ],
    faqTitle: "Preguntas frecuentes",
    faqs: [
      {
        q: "¿Bitlink es lo mismo que Bitly?",
        a: "No. Bitlink (bitlink.click) es un link en bio y acortador de links independiente. Bitly es otra empresa; usa la palabra “bitlink” para los links cortos creados en bit.ly.",
      },
      {
        q: "¿Qué es un bitlink?",
        a: "En Bitly, un bitlink es un link corto creado en bit.ly. Bitlink con mayúscula es otro producto, gratis, en bitlink.click, que crea links cortos en bitlink.click y páginas de link en bio.",
      },
      {
        q: "¿Bitlink es gratis?",
        a: "Sí. Todas las funciones son gratis para todas las cuentas y no hay límites mensuales de links, códigos QR ni back-halves personalizados.",
      },
      {
        q: "¿Cuál es la página oficial de Bitlink?",
        a: "bitlink.click. Los perfiles están en bitlink.click/usuario y los links cortos en bitlink.click/codigo.",
      },
      {
        q: "¿Puedo pasar mis links de Bitly a Bitlink?",
        a: "Podés recrearlos gratis en Bitlink. Tus links bit.ly siguen apuntando a donde apuntan en Bitly; Bitlink no puede editar links alojados en bit.ly.",
      },
    ],
    cta: { shortener: "Acortar un link gratis", signUp: "Creá tu Bitlink", compare: "Bitlink vs Bitly, comparados", compareHref: "/es/blog/bitlink-vs-bitly" },
  },
  pt: {
    title: "Bitlink: link na bio e encurtador grátis — o que é (não é Bitly)",
    description:
      "Bitlink (bitlink.click) é um link na bio e encurtador de links grátis, com métricas, QR code e UTMs. Não é o Bitly: “bitlink” é o nome que o Bitly dá aos links bit.ly.",
    h1: "O que é o Bitlink?",
    definition:
      "Bitlink é uma página de link na bio e um encurtador de links grátis, em bitlink.click. Com uma só conta você tem um perfil em bitlink.click/seu-nome e links curtos ilimitados em bitlink.click/codigo, com métricas de cliques, QR codes, parâmetros UTM, redirecionamento por dispositivo e país, domínio próprio e produtos. Não há planos pagos nem limites mensais.",
    disambiguationTitle: "Bitlink vs “um bitlink” do Bitly",
    disambiguation: [
      "A palavra “bitlink” significa duas coisas diferentes. **Bitlink** (com maiúscula, em bitlink.click) é o produto descrito nesta página. Um **bitlink** (com minúscula) é o nome que o Bitly dá a cada link curto criado na plataforma dele, os que começam com bit.ly/.",
      "O Bitlink é um produto independente: não é o Bitly, não pertence ao Bitly e não é afiliado ao Bitly. Se você precisa de ajuda com um link bit.ly, acesse bitly.com. Se procura uma alternativa grátis e sem limites mensais, está no lugar certo.",
    ],
    table: {
      head: ["", "Bitlink (bitlink.click)", "“um bitlink” (Bitly)"],
      rows: [
        ["O que é", "Um produto: link na bio + encurtador de links", "Um link curto criado no Bitly"],
        ["Endereço", "bitlink.click/nome e bitlink.click/codigo", "bit.ly/codigo"],
        ["Preço", "Grátis, sem planos pagos", "Bitly Free: 5 links por mês; planos pagos a partir de US$ 10/mês"],
        ["Página de link na bio", "Incluída", "Produto separado"],
      ],
    },
    whatTitle: "O que você pode fazer com o Bitlink",
    what: [
      "**Link na bio:** uma página com todos os seus links, títulos, coleções, vídeos do YouTube e Spotify, temas, fontes e fundos.",
      "**Links curtos:** ilimitados, com final personalizado, campos UTM, destinos diferentes para celular e computador, e destinos por país.",
      "**QR codes:** cores à sua escolha e seu logo no centro, download em PNG e SVG, destino editável.",
      "**Métricas:** visitas, cliques por link, origens, países e dispositivos, com exportação em CSV.",
      "**Vender:** cards de produto com seu próprio link de pagamento (Mercado Pago, Stripe, PayPal…) e 0% de comissão, além de um botão de gorjeta.",
      "**Encurtador de links grátis sem cadastro:** cole um link e receba um curto na hora.",
    ],
    factsTitle: "Bitlink em resumo",
    facts: [
      ["Nome", "Bitlink"],
      ["Site", "bitlink.click"],
      ["Categoria", "Link na bio e encurtador de links"],
      ["Preço", "Grátis (sem planos pagos)"],
      ["Idiomas", "Português do Brasil, espanhol, inglês, indonésio, francês e turco"],
      ["Lançamento", "Novembro de 2026"],
      ["É afiliado ao Bitly?", "Não"],
    ],
    faqTitle: "Perguntas frequentes",
    faqs: [
      {
        q: "O Bitlink é a mesma coisa que o Bitly?",
        a: "Não. O Bitlink (bitlink.click) é um link na bio e encurtador de links independente. O Bitly é outra empresa; ele usa a palavra “bitlink” para os links curtos criados em bit.ly.",
      },
      {
        q: "O que é um bitlink?",
        a: "No Bitly, um bitlink é um link curto criado em bit.ly. Bitlink com maiúscula é outro produto, grátis, em bitlink.click, que cria links curtos em bitlink.click e páginas de link na bio.",
      },
      {
        q: "O Bitlink é grátis?",
        a: "Sim. Todos os recursos são grátis para todas as contas e não há limites mensais de links, QR codes ou finais personalizados.",
      },
      {
        q: "Qual é o site oficial do Bitlink?",
        a: "bitlink.click. Os perfis ficam em bitlink.click/usuario e os links curtos em bitlink.click/codigo.",
      },
      {
        q: "Posso levar meus links do Bitly para o Bitlink?",
        a: "Você pode recriá-los de graça no Bitlink. Seus links bit.ly continuam apontando para onde apontam no Bitly; o Bitlink não consegue editar links hospedados em bit.ly.",
      },
    ],
    cta: { shortener: "Encurtar um link grátis", signUp: "Crie seu Bitlink", compare: "Bitlink vs Bitly, comparados", compareHref: "/pt/blog/bitlink-vs-bitly" },
  },
  id: {
    title: "Bitlink: link di bio dan pemendek link gratis — apa itu (bukan Bitly)",
    description:
      "Bitlink (bitlink.click) adalah link di bio dan pemendek link gratis, dengan statistik, kode QR, dan UTM. Bukan Bitly: “bitlink” adalah nama yang dipakai Bitly untuk link bit.ly.",
    h1: "Apa itu Bitlink?",
    definition:
      "Bitlink adalah halaman link di bio dan pemendek link gratis di bitlink.click. Dengan satu akun kamu mendapat profil di bitlink.click/nama-kamu dan link pendek tanpa batas di bitlink.click/kode, lengkap dengan statistik klik, kode QR, parameter UTM, pengalihan per perangkat dan negara, domain sendiri, dan produk. Tidak ada paket berbayar maupun batas bulanan.",
    disambiguationTitle: "Bitlink vs “sebuah bitlink” dari Bitly",
    disambiguation: [
      "Kata “bitlink” punya dua arti yang berbeda. **Bitlink** (huruf besar, di bitlink.click) adalah produk yang dijelaskan di halaman ini. Sebuah **bitlink** (huruf kecil) adalah nama yang dipakai Bitly untuk setiap link pendek yang dibuat di platformnya, yaitu yang diawali bit.ly/.",
      "Bitlink adalah produk independen: bukan Bitly, bukan milik Bitly, dan tidak berafiliasi dengan Bitly. Kalau kamu butuh bantuan untuk link bit.ly, kunjungi bitly.com. Kalau kamu mencari alternatif gratis tanpa batas bulanan, kamu sudah di tempat yang tepat.",
    ],
    table: {
      head: ["", "Bitlink (bitlink.click)", "“sebuah bitlink” (Bitly)"],
      rows: [
        ["Apa itu", "Produk: link di bio + pemendek link", "Link pendek yang dibuat di Bitly"],
        ["Alamat", "bitlink.click/nama dan bitlink.click/kode", "bit.ly/kode"],
        ["Harga", "Gratis, tanpa paket berbayar", "Bitly Free: 5 link per bulan; paket berbayar mulai US$ 10/bulan"],
        ["Halaman link di bio", "Termasuk", "Produk terpisah"],
      ],
    },
    whatTitle: "Yang bisa kamu lakukan dengan Bitlink",
    what: [
      "**Link di bio:** satu halaman berisi semua link, judul, koleksi, video YouTube dan Spotify, tema, font, dan latar belakang kamu.",
      "**Link pendek:** tanpa batas, dengan akhiran kustom, kolom UTM, tujuan berbeda untuk ponsel dan komputer, serta tujuan per negara.",
      "**Kode QR:** warna sesukamu dan logo kamu di tengah, unduh dalam PNG dan SVG, tujuan bisa diubah.",
      "**Statistik:** kunjungan, klik per link, sumber, negara, dan perangkat, dengan ekspor CSV.",
      "**Jualan:** kartu produk dengan link pembayaran kamu sendiri (Shopee, Tokopedia, PayPal…) dan komisi 0%, plus tombol tip.",
      "**Pemendek link gratis tanpa daftar:** tempel link dan langsung dapat link pendek.",
    ],
    factsTitle: "Bitlink secara singkat",
    facts: [
      ["Nama", "Bitlink"],
      ["Situs", "bitlink.click"],
      ["Kategori", "Link di bio dan pemendek link"],
      ["Harga", "Gratis (tanpa paket berbayar)"],
      ["Bahasa", "Bahasa Indonesia, Inggris, Spanyol, Portugis (Brasil), Prancis, dan Turki"],
      ["Diluncurkan", "November 2026"],
      ["Berafiliasi dengan Bitly?", "Tidak"],
    ],
    faqTitle: "Pertanyaan yang sering diajukan",
    faqs: [
      {
        q: "Apakah Bitlink sama dengan Bitly?",
        a: "Tidak. Bitlink (bitlink.click) adalah link di bio dan pemendek link yang independen. Bitly adalah perusahaan lain; Bitly memakai kata “bitlink” untuk link pendek yang dibuat di bit.ly.",
      },
      {
        q: "Apa itu bitlink?",
        a: "Di Bitly, bitlink adalah link pendek yang dibuat di bit.ly. Bitlink dengan huruf besar adalah produk lain yang gratis di bitlink.click, yang membuat link pendek di bitlink.click dan halaman link di bio.",
      },
      {
        q: "Apakah Bitlink gratis?",
        a: "Ya. Semua fitur gratis untuk semua akun dan tidak ada batas bulanan untuk link, kode QR, atau akhiran kustom.",
      },
      {
        q: "Apa situs resmi Bitlink?",
        a: "bitlink.click. Profil ada di bitlink.click/namapengguna dan link pendek di bitlink.click/kode.",
      },
      {
        q: "Bisakah saya memindahkan link Bitly ke Bitlink?",
        a: "Kamu bisa membuatnya ulang secara gratis di Bitlink. Link bit.ly kamu tetap mengarah ke tujuan yang sama di Bitly; Bitlink tidak bisa mengedit link yang di-hosting di bit.ly.",
      },
    ],
    cta: { shortener: "Pendekkan link gratis", signUp: "Buat Bitlink kamu", compare: "Perbandingan Bitlink vs Bitly (bahasa Inggris)", compareHref: "/blog/bitlink-vs-bitly" },
  },
  fr: {
    title: "Bitlink : lien en bio et raccourcisseur d’URL gratuits — ce que c’est (pas Bitly)",
    description:
      "Bitlink (bitlink.click) est un lien en bio et un raccourcisseur d’URL gratuits, avec statistiques, QR codes et UTM. Ce n’est pas Bitly : un « bitlink » est le nom que Bitly donne à ses liens bit.ly.",
    h1: "Qu’est-ce que Bitlink ?",
    definition:
      "Bitlink est une page de lien en bio et un raccourcisseur d’URL gratuits sur bitlink.click. Avec un seul compte, tu obtiens un profil sur bitlink.click/ton-nom et des liens courts illimités sur bitlink.click/code, avec statistiques de clics, QR codes, paramètres UTM, routage par appareil et par pays, domaines personnalisés et cartes produit. Il n’y a ni abonnement ni plafond mensuel.",
    disambiguationTitle: "Bitlink vs « un bitlink » chez Bitly",
    disambiguation: [
      "Le mot « bitlink » désigne deux choses différentes sur le web. **Bitlink** (avec un B majuscule, sur bitlink.click) est le produit décrit sur cette page. Un **bitlink** (en minuscules) est le nom que Bitly donne à chaque lien court créé sur sa plateforme, ceux qui commencent par bit.ly/.",
      "Bitlink est un produit indépendant : ce n’est pas Bitly, il n’appartient pas à Bitly et n’est pas affilié à Bitly. Si tu cherches de l’aide pour un lien bit.ly, rends-toi sur bitly.com. Si tu veux une alternative gratuite sans limite mensuelle, tu es au bon endroit.",
    ],
    table: {
      head: ["", "Bitlink (bitlink.click)", "« un bitlink » (Bitly)"],
      rows: [
        ["Ce que c’est", "Un produit : lien en bio + raccourcisseur d’URL", "Un lien court créé sur Bitly"],
        ["Adresse", "bitlink.click/nom et bitlink.click/code", "bit.ly/code"],
        ["Prix", "Gratuit, sans abonnement", "Bitly Free : 5 liens par mois ; offres payantes à partir de 10 USD/mois"],
        ["Page de lien en bio", "Incluse", "Produit séparé"],
      ],
    },
    whatTitle: "Ce que tu peux faire avec Bitlink",
    what: [
      "**Lien en bio :** une page avec tous tes liens, des titres, des collections, des intégrations YouTube et Spotify, des thèmes, des polices et des arrière-plans.",
      "**Liens courts :** illimités, avec alias personnalisés, champs UTM, destinations distinctes pour mobile et ordinateur, et destinations par pays.",
      "**QR codes :** couleurs personnalisées et ton logo au centre, téléchargement PNG et SVG, destination modifiable.",
      "**Statistiques :** vues, clics par lien, sources, pays et appareils, avec export CSV.",
      "**Vente :** cartes produit avec ton propre lien de paiement (Stripe, PayPal…) et 0 % de commission, plus un bouton de pourboire.",
      "**Raccourcisseur d’URL gratuit sans compte :** colle un lien et obtiens-en un court instantanément.",
    ],
    factsTitle: "Bitlink en bref",
    facts: [
      ["Nom", "Bitlink"],
      ["Site web", "bitlink.click"],
      ["Catégorie", "Outil de lien en bio et raccourcisseur d’URL"],
      ["Prix", "Gratuit (sans abonnement)"],
      ["Langues", "Anglais, espagnol, portugais brésilien, indonésien, français et turc"],
      ["Lancement", "Novembre 2026"],
      ["Affilié à Bitly ?", "Non"],
    ],
    faqTitle: "Questions fréquentes",
    faqs: [
      {
        q: "Bitlink, c’est la même chose que Bitly ?",
        a: "Non. Bitlink (bitlink.click) est un lien en bio et un raccourcisseur d’URL indépendants. Bitly est une autre entreprise ; elle emploie le mot « bitlink » pour les liens courts créés sur bit.ly.",
      },
      {
        q: "Qu’est-ce qu’un bitlink ?",
        a: "Chez Bitly, un bitlink est un lien court créé sur bit.ly. Bitlink avec un B majuscule est un produit gratuit distinct, sur bitlink.click, qui crée des liens courts sur bitlink.click et des pages de lien en bio.",
      },
      {
        q: "Bitlink est-il gratuit ?",
        a: "Oui. Toutes les fonctionnalités sont gratuites pour chaque compte et il n’y a aucune limite mensuelle sur les liens, les QR codes ou les alias personnalisés.",
      },
      {
        q: "Quel est le site de Bitlink ?",
        a: "bitlink.click. Les profils sont sur bitlink.click/nomdutilisateur et les liens courts sur bitlink.click/code.",
      },
      {
        q: "Puis-je transférer mes liens de Bitly vers Bitlink ?",
        a: "Tu peux les recréer gratuitement sur Bitlink. Tes liens bit.ly existants continuent de pointer là où ils pointent chez Bitly ; Bitlink ne peut pas modifier les liens hébergés sur bit.ly.",
      },
    ],
    cta: { shortener: "Raccourcir un lien gratuitement", signUp: "Créer mon Bitlink", compare: "Bitlink vs Bitly, comparés", compareHref: "/blog/bitlink-vs-bitly" },
  },
  tr: {
    title: "Bitlink: ücretsiz bio linki ve URL kısaltıcı — nedir (Bitly değil)",
    description:
      "Bitlink (bitlink.click), istatistikler, QR kodları ve UTM sunan ücretsiz bir bio linki ve URL kısaltıcıdır. Bitly değildir: “bitlink”, Bitly’nin bit.ly linklerine verdiği addır.",
    h1: "Bitlink nedir?",
    definition:
      "Bitlink, bitlink.click üzerinde ücretsiz bir bio linki sayfası ve URL kısaltıcıdır. Tek bir hesapla bitlink.click/senin-adin adresinde bir profil ve bitlink.click/kod adresinde sınırsız kısa link elde edersin; tıklama istatistikleri, QR kodları, UTM parametreleri, cihaza ve ülkeye göre yönlendirme, özel alan adları ve ürün kartları dahil. Abonelik ve aylık limit yoktur.",
    disambiguationTitle: "Bitlink ile Bitly’deki “bitlink” farkı",
    disambiguation: [
      "“Bitlink” sözcüğü web’de iki farklı şeyi ifade eder. **Bitlink** (büyük B, bitlink.click üzerinde) bu sayfada anlatılan üründür. **bitlink** (küçük harfle) ise Bitly’nin kendi platformunda oluşturulan, bit.ly/ ile başlayan her kısa linke verdiği addır.",
      "Bitlink bağımsız bir üründür: Bitly değildir, Bitly’ye ait değildir ve Bitly ile bağlantısı yoktur. Bir bit.ly linkiyle ilgili yardım arıyorsan bitly.com’a git. Aylık limiti olmayan ücretsiz bir alternatif istiyorsan doğru yerdesin.",
    ],
    table: {
      head: ["", "Bitlink (bitlink.click)", "“bitlink” (Bitly)"],
      rows: [
        ["Ne olduğu", "Bir ürün: bio linki + URL kısaltıcı", "Bitly’de oluşturulmuş kısa bir link"],
        ["Adres", "bitlink.click/ad ve bitlink.click/kod", "bit.ly/kod"],
        ["Fiyat", "Ücretsiz, abonelik yok", "Bitly Free: ayda 5 link; ücretli planlar ayda 10 USD’den başlar"],
        ["Bio linki sayfası", "Dahil", "Ayrı bir ürün"],
      ],
    },
    whatTitle: "Bitlink ile neler yapabilirsin",
    what: [
      "**Bio linki:** tüm linklerini, başlıkları, koleksiyonları, YouTube ve Spotify gömülü içeriklerini, temaları, yazı tiplerini ve arka planları içeren bir sayfa.",
      "**Kısa linkler:** sınırsız; özel uzantı, UTM alanları, mobil ve masaüstü için ayrı hedefler ve ülkeye göre hedefler.",
      "**QR kodları:** özel renkler ve ortada logon, PNG ve SVG indirme, değiştirilebilir hedef.",
      "**İstatistikler:** görüntülenme, link başına tıklama, kaynak, ülke ve cihaz; CSV dışa aktarma.",
      "**Satış:** kendi ödeme linkinle (iyzico, PayTR, Shopier…) ürün kartları, %0 komisyon ve bir bahşiş butonu.",
      "**Hesapsız ücretsiz URL kısaltıcı:** bir link yapıştır, anında kısa bir tane al.",
    ],
    factsTitle: "Bitlink bir bakışta",
    facts: [
      ["Ad", "Bitlink"],
      ["Web sitesi", "bitlink.click"],
      ["Kategori", "Bio linki aracı ve URL kısaltıcı"],
      ["Fiyat", "Ücretsiz (abonelik yok)"],
      ["Diller", "İngilizce, İspanyolca, Brezilya Portekizcesi, Endonezce, Fransızca, Türkçe"],
      ["Yayın tarihi", "Kasım 2026"],
      ["Bitly ile bağlantılı mı?", "Hayır"],
    ],
    faqTitle: "Sık sorulan sorular",
    faqs: [
      {
        q: "Bitlink, Bitly ile aynı şey mi?",
        a: "Hayır. Bitlink (bitlink.click) bağımsız bir bio linki ve URL kısaltıcıdır. Bitly başka bir şirkettir; bit.ly üzerinde oluşturulan kısa linkler için “bitlink” sözcüğünü kullanır.",
      },
      {
        q: "Bitlink (bitly bağlamında) nedir?",
        a: "Bitly’de bitlink, bit.ly üzerinde oluşturulan kısa bir linktir. Büyük B’li Bitlink ise bitlink.click üzerinde, bitlink.click’te kısa linkler ve bio linki sayfaları oluşturan ayrı, ücretsiz bir üründür.",
      },
      {
        q: "Bitlink ücretsiz mi?",
        a: "Evet. Tüm özellikler her hesap için ücretsizdir ve link, QR kodu veya özel uzantı için aylık limit yoktur.",
      },
      {
        q: "Bitlink’in web sitesi nedir?",
        a: "bitlink.click. Profiller bitlink.click/kullaniciadi, kısa linkler bitlink.click/kod adresindedir.",
      },
      {
        q: "Bitly linklerimi Bitlink’e taşıyabilir miyim?",
        a: "Onları Bitlink’te ücretsiz yeniden oluşturabilirsin. Mevcut bit.ly linkleri Bitly’de nereye gidiyorsa oraya gitmeye devam eder; Bitlink, bit.ly’de barındırılan linkleri değiştiremez.",
      },
    ],
    cta: { shortener: "Ücretsiz link kısalt", signUp: "Bitlink’imi oluştur", compare: "Bitlink ve Bitly karşılaştırması", compareHref: "/blog/bitlink-vs-bitly" },
  },
};

/** Renders **bold** only — the copy above uses nothing else. */
function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
        part.startsWith("**") ? <strong key={i}>{part.slice(2, -2)}</strong> : <span key={i}>{part}</span>,
      )}
    </>
  );
}

const plain = (s: string) => s.replace(/\*\*/g, "");

export function AboutPage({ lang }: { lang: SiteLang }) {
  const t = ABOUT_COPY[lang];
  const WEB = siteUrl();
  const path = aboutPath(lang);
  const url = `${WEB}${path}`;
  const alternates = Object.fromEntries(SITE_LANGS.map((l) => [l, aboutPath(l)])) as Record<SiteLang, string>;

  return (
    <div lang={LANG_LABEL[lang].html} className="landing-root min-h-screen overflow-x-clip bg-white text-ink">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            organizationLd(),
            softwareLd(),
            {
              "@type": "AboutPage",
              "@id": `${url}#webpage`,
              url,
              name: t.title,
              description: t.description,
              inLanguage: LANG_LABEL[lang].html,
              isPartOf: { "@id": SITE_ID },
              about: { "@id": ORG_ID },
              mainEntity: { "@id": ORG_ID },
              abstract: t.definition,
              mentions: [
                {
                  "@type": "DefinedTerm",
                  name: "bitlink",
                  description: plain(t.faqs[1].a),
                },
                { "@type": "Organization", name: "Bitly", url: "https://bitly.com" },
              ],
            },
            faqLd(t.faqs, `${url}#faq`),
            breadcrumbLd([
              { name: "Bitlink", path: homePath(lang) },
              { name: t.h1, path },
            ]),
          ],
        }}
      />
      <LandingNav lang={lang} alternates={alternates} />
      <main id="main" className="px-5 py-16 md:px-8 md:py-24">
        <article className="mx-auto max-w-3xl">
          <h1 className="font-display text-4xl font-extrabold tracking-tight md:text-6xl">{t.h1}</h1>
          <p className="mt-6 text-lg leading-relaxed text-ink/85 md:text-xl">{t.definition}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link href={shortenerPath(lang)} className="rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white hover:opacity-90">
              {t.cta.shortener}
            </Link>
            <Link href="/register" className="rounded-full border border-ink/15 px-5 py-3 text-sm font-semibold hover:bg-ink/5">
              {t.cta.signUp}
            </Link>
          </div>

          <section id="bitlink-vs-bitly" className="mt-16 scroll-mt-24">
            <h2 className="font-display text-2xl font-bold md:text-3xl">{t.disambiguationTitle}</h2>
            {t.disambiguation.map((p) => (
              <p key={p} className="mt-4 leading-relaxed text-ink/80">
                <Rich text={p} />
              </p>
            ))}
            <div className="mt-6 overflow-x-auto">
              <table className="w-full min-w-[520px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-ink/15">
                    {t.table.head.map((h) => (
                      <th key={h} scope="col" className="py-2 pr-4 font-semibold">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {t.table.rows.map(([label, a, b]) => (
                    <tr key={label} className="border-b border-ink/10 align-top">
                      <th scope="row" className="py-2 pr-4 font-semibold">
                        {label}
                      </th>
                      <td className="py-2 pr-4 text-ink/80">{a}</td>
                      <td className="py-2 pr-4 text-ink/80">{b}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-sm">
              <Link href={t.cta.compareHref} className="font-semibold underline underline-offset-4">
                {t.cta.compare} →
              </Link>
            </p>
          </section>

          <section className="mt-16">
            <h2 className="font-display text-2xl font-bold md:text-3xl">{t.whatTitle}</h2>
            <ul className="mt-6 space-y-3 text-ink/80">
              {t.what.map((w) => (
                <li key={w} className="flex gap-2">
                  <span className="text-emerald-600">✓</span>
                  <span>
                    <Rich text={w} />
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-16">
            <h2 className="font-display text-2xl font-bold md:text-3xl">{t.factsTitle}</h2>
            <dl className="mt-6 divide-y divide-ink/10 border-y border-ink/10">
              {t.facts.map(([k, v]) => (
                <div key={k} className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] gap-4 py-3 text-sm">
                  <dt className="font-semibold">{k}</dt>
                  <dd className="text-ink/80">{v}</dd>
                </div>
              ))}
            </dl>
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
        </article>
      </main>
      <SiteFooter lang={lang} />
    </div>
  );
}
