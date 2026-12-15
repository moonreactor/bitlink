import type { SiteLang } from "@/lib/i18n/site";

/** Industry / use-case landings (/solutions/{slug}, /es/soluciones/{slug}, /pt/solucoes/{slug}). */
export type SolutionId = "restaurants" | "musicians" | "shops" | "creators" | "whatsapp" | "events" | "print";

export type Solution = {
  slug: string;
  nav: string;
  title: string;
  description: string;
  h1: string;
  lead: string;
  benefits: { title: string; text: string }[];
  /** Concrete setups visitors can copy (optional; merged from landingExtras). */
  examples?: { title: string; text: string }[];
  steps: string[];
  faqs: { q: string; a: string }[];
  /** Blog slugs in the same language */
  guides: { slug: string; label: string }[];
};

export const SOLUTION_IDS: SolutionId[] = ["restaurants", "musicians", "shops", "creators", "whatsapp", "events", "print"];

export const SOLUTION_IMAGE: Record<SolutionId, string> = {
  "restaurants": "/landing/1504674900247-0877df9cc836-900x1100.webp",
  "musicians": "/landing/1459749411175-04bf5292ceea-900x600.webp",
  "shops": "/landing/1490481651871-ab68de25d43d-360x440.webp",
  "creators": "/landing/1517841905240-472988babdf9-360x440.webp",
  "whatsapp": "/landing/1490481651871-ab68de25d43d-360x440.webp",
  "events": "/landing/1459749411175-04bf5292ceea-900x600.webp",
  "print": "/landing/1460925895917-afdab827c52f-360x440.webp"
};

export const SOLUTIONS: Record<SolutionId, Record<SiteLang, Solution>> = {
  restaurants: {
    en: {
      slug: "restaurants",
      nav: "Restaurants",
      title: "QR menu and link page for restaurants, free | Bitlink",
      description: "A free page for your restaurant: menu, reservations, delivery and WhatsApp behind one editable QR code. Scan stats included, no plans.",
      "h1": "One QR on the table, everything your guests need",
      lead: "Put your menu, reservations, delivery apps and WhatsApp on one fast page, and print a QR code you can repoint without reprinting.",
      benefits: [
        {
          title: "An editable QR code",
          text: "The code points to a short link, so you can change the menu or promo behind it any time."
        },
        {
          title: "Menu, bookings and delivery together",
          text: "Group links into sections: lunch menu, drinks, reserve a table, order delivery, find us."
        },
        {
          title: "Scheduled links",
          text: "Show a weekend brunch or holiday menu only when it applies."
        },
        {
          title: "Know what gets opened",
          text: "Clicks per link and scans per day, so you know what guests look for."
        }
      ],
      steps: [
        "Create your page and claim your restaurant's name.",
        "Add your menu (a PDF or web link), booking, delivery and WhatsApp links.",
        "Create a QR code and print it for tables and the window.",
        "Check clicks weekly and move the most used link to the top."
      ],
      faqs: [
        {
          q: "Is the QR menu free?",
          a: "Yes. The page, the QR code, short links and stats are free, with no paid plans."
        },
        {
          q: "Can I change the menu without reprinting the QR?",
          a: "Yes, as long as the QR points to a short link or your page: edit the destination and the printed code keeps working."
        },
        {
          q: "Does Bitlink take orders or payments?",
          a: "No. It links to your booking, delivery and payment tools; Bitlink doesn't process payments."
        }
      ],
      guides: [
        {
          slug: "qr-code-menu-for-restaurants",
          label: "QR code menu for restaurants"
        },
        {
          slug: "editable-dynamic-qr-code",
          label: "Editable QR codes"
        }
      ]
    },
    es: {
      slug: "restaurantes",
      nav: "Restaurantes",
      title: "Menú QR y página de links para restaurantes, gratis | Bitlink",
      description: "Una página gratis para tu restaurante: menú, reservas, delivery y WhatsApp detrás de un QR editable. Con estadísticas y sin planes.",
      "h1": "Un QR en la mesa y todo lo que tus clientes necesitan",
      lead: "Reúne menú, reservas, apps de delivery y WhatsApp en una página rápida, e imprime un QR que puedes redirigir sin volver a imprimir.",
      benefits: [
        {
          title: "QR editable",
          text: "El código apunta a un link corto, así cambias el menú o la promo cuando quieras."
        },
        {
          title: "Menú, reservas y delivery juntos",
          text: "Agrupa en secciones: almuerzo, bebidas, reservar mesa, pedir a domicilio, cómo llegar."
        },
        {
          title: "Links programados",
          text: "Muestra el brunch del fin de semana o el menú de fiestas solo cuando corresponde."
        },
        {
          title: "Sabe qué se abre",
          text: "Clics por link y escaneos por día para saber qué buscan tus clientes."
        }
      ],
      steps: [
        "Crea tu página y reserva el nombre de tu restaurante.",
        "Agrega el menú (PDF o web), reservas, delivery y WhatsApp.",
        "Crea el QR e imprímelo para las mesas y la vidriera.",
        "Revisa los clics cada semana y sube el link más usado."
      ],
      faqs: [
        {
          q: "¿El menú QR es gratis?",
          a: "Sí. La página, el QR, los links cortos y las estadísticas son gratis, sin planes pagos."
        },
        {
          q: "¿Puedo cambiar el menú sin reimprimir el QR?",
          a: "Sí, si el QR apunta a un link corto o a tu página: editas el destino y el código impreso sigue funcionando."
        },
        {
          q: "¿Bitlink toma pedidos o cobra?",
          a: "No. Enlaza a tus herramientas de reservas, delivery y pago; Bitlink no procesa pagos."
        }
      ],
      guides: [
        {
          slug: "menu-qr-para-restaurantes",
          label: "Menú con QR para restaurantes"
        },
        {
          slug: "codigo-qr-editable",
          label: "Códigos QR editables"
        }
      ]
    },
    pt: {
      slug: "restaurantes",
      nav: "Restaurantes",
      title: "Cardápio QR e página de links para restaurantes, grátis | Bitlink",
      description: "Uma página grátis para o seu restaurante: cardápio, reservas, delivery e WhatsApp atrás de um QR code editável. Com estatísticas e sem planos.",
      "h1": "Um QR na mesa e tudo o que o cliente precisa",
      lead: "Junte cardápio, reservas, apps de delivery e WhatsApp numa página rápida, e imprima um QR code que dá para redirecionar sem reimprimir.",
      benefits: [
        {
          title: "QR code editável",
          text: "O código aponta para um link curto, então você troca o cardápio ou a promoção quando quiser."
        },
        {
          title: "Cardápio, reservas e delivery juntos",
          text: "Organize em seções: almoço, bebidas, reservar mesa, pedir delivery, como chegar."
        },
        {
          title: "Links programados",
          text: "Mostre o brunch de fim de semana ou o menu de festas só quando fizer sentido."
        },
        {
          title: "Saiba o que é aberto",
          text: "Cliques por link e leituras por dia para entender o que o cliente procura."
        }
      ],
      steps: [
        "Crie sua página e garanta o nome do restaurante.",
        "Adicione cardápio (PDF ou site), reservas, delivery e WhatsApp.",
        "Crie o QR code e imprima para as mesas e a vitrine.",
        "Veja os cliques toda semana e suba o link mais usado."
      ],
      faqs: [
        {
          q: "O cardápio QR é grátis?",
          a: "Sim. A página, o QR code, os links curtos e as estatísticas são grátis, sem planos pagos."
        },
        {
          q: "Posso mudar o cardápio sem reimprimir o QR?",
          a: "Sim, se o QR apontar para um link curto ou para a sua página: você edita o destino e o código impresso continua funcionando."
        },
        {
          q: "O Bitlink recebe pedidos ou pagamentos?",
          a: "Não. Ele leva às suas ferramentas de reserva, delivery e pagamento; o Bitlink não processa pagamentos."
        }
      ],
      guides: [
        {
          slug: "cardapio-qr-para-restaurantes",
          label: "Cardápio com QR code para restaurantes"
        },
        {
          slug: "codigo-qr-editavel",
          label: "QR code editável"
        }
      ]
    },
    tr: {
      "slug": "restoranlar",
      "nav": "Restoranlar",
      "title": "Restoranlar için QR menü ve link sayfası, ücretsiz | Bitlink",
      "description": "Restoranın için ücretsiz bir sayfa: menü, rezervasyon, paket servis ve WhatsApp, değiştirilebilir tek bir QR kodunun ardında. Tarama istatistikleri dahil, plan yok.",
      "h1": "Masada tek bir QR, misafirlerinin ihtiyacı olan her şey",
      "lead": "Menünü, rezervasyonunu, paket servis uygulamalarını ve WhatsApp’ı hızlı tek bir sayfaya koy; yeniden basmadan yönlendirebileceğin bir QR kodu bas.",
      "benefits": [
        {
          "title": "Değiştirilebilir QR kod",
          "text": "Kod bir kısa linke işaret eder; arkasındaki menüyü ya da kampanyayı istediğin an değiştirebilirsin."
        },
        {
          "title": "Menü, rezervasyon ve paket servis bir arada",
          "text": "Linkleri bölümlere ayır: öğle menüsü, içecekler, masa ayırt, paket sipariş, bizi bul."
        },
        {
          "title": "Zamanlanmış linkler",
          "text": "Hafta sonu kahvaltısı ya da bayram menüsünü yalnızca geçerli olduğu zamanda göster."
        },
        {
          "title": "Neyin açıldığını bil",
          "text": "Link başına tıklamalar ve günlük taramalar; misafirlerin neyi aradığını bilirsin."
        }
      ],
      "steps": [
        "Sayfanı oluştur ve restoranının adını al.",
        "Menünü (bir PDF veya web linki), rezervasyon, paket servis ve WhatsApp linklerini ekle.",
        "Bir QR kodu oluştur ve masalar ile vitrin için bas.",
        "Her hafta tıklamalara bak ve en çok kullanılan linki en üste taşı."
      ],
      "faqs": [
        {
          "q": "QR menü ücretsiz mi?",
          "a": "Evet. Sayfa, QR kodu, kısa linkler ve istatistikler ücretsizdir; ücretli plan yok."
        },
        {
          "q": "QR’ı yeniden basmadan menüyü değiştirebilir miyim?",
          "a": "Evet, QR bir kısa linke veya sayfana işaret ettiği sürece: hedefi düzenle, basılı kod çalışmaya devam eder."
        },
        {
          "q": "Bitlink sipariş veya ödeme alıyor mu?",
          "a": "Hayır. Rezervasyon, paket servis ve ödeme araçlarına yönlendirir; Bitlink ödeme işlemez."
        }
      ],
      "guides": [{"slug": "restoranlar-icin-qr-menu", "label": "Restoranlar için QR menü"}, {"slug": "whatsapp-linki-olusturma", "label": "WhatsApp linki oluşturma"}]
    },
    fr: {
      "slug": "restaurants",
      "nav": "Restaurants",
      "title": "Menu QR et page de liens pour restaurants, gratuit | Bitlink",
      "description": "Une page gratuite pour ton restaurant : menu, réservations, livraison et WhatsApp derrière un seul QR code modifiable. Statistiques de scan incluses, sans abonnement.",
      "h1": "Un QR sur la table, tout ce dont tes clients ont besoin",
      "lead": "Mets ton menu, tes réservations, tes applis de livraison et WhatsApp sur une seule page rapide, et imprime un QR code que tu peux rediriger sans réimprimer.",
      "benefits": [
        {
          "title": "Un QR code modifiable",
          "text": "Le code pointe vers un lien court : tu peux changer le menu ou la promo derrière à tout moment."
        },
        {
          "title": "Menu, réservations et livraison réunis",
          "text": "Regroupe les liens en sections : carte du midi, boissons, réserver une table, commander en livraison, nous trouver."
        },
        {
          "title": "Liens programmés",
          "text": "Affiche un brunch du week-end ou un menu de fête uniquement quand il s’applique."
        },
        {
          "title": "Sache ce qui est ouvert",
          "text": "Clics par lien et scans par jour, pour savoir ce que cherchent tes clients."
        }
      ],
      "steps": [
        "Crée ta page et réserve le nom de ton restaurant.",
        "Ajoute ton menu (un PDF ou un lien web), tes liens de réservation, de livraison et WhatsApp.",
        "Crée un QR code et imprime-le pour les tables et la vitrine.",
        "Regarde les clics chaque semaine et remonte le lien le plus utilisé."
      ],
      "faqs": [
        {
          "q": "Le menu QR est-il gratuit ?",
          "a": "Oui. La page, le QR code, les liens courts et les statistiques sont gratuits, sans offres payantes."
        },
        {
          "q": "Puis-je changer le menu sans réimprimer le QR ?",
          "a": "Oui, tant que le QR pointe vers un lien court ou ta page : modifie la destination et le code imprimé continue de fonctionner."
        },
        {
          "q": "Bitlink prend-il des commandes ou des paiements ?",
          "a": "Non. Il renvoie vers tes outils de réservation, de livraison et de paiement ; Bitlink ne traite aucun paiement."
        }
      ],
      "guides": [
        { "slug": "menu-qr-code-restaurant", "label": "Menu QR code pour restaurants" }
      ]
    },
    id: {
      "slug": "restoran",
      "nav": "Restoran",
      "title": "Menu QR dan halaman link untuk restoran, gratis | Bitlink",
      "description": "Halaman gratis untuk restoran kamu: menu, reservasi, pesan antar, dan WhatsApp di balik kode QR yang bisa diubah. Dengan statistik, tanpa paket berbayar.",
      "h1": "Satu QR di meja dan semua yang dibutuhkan pelanggan",
      "lead": "Satukan menu, reservasi, aplikasi pesan antar (GoFood, GrabFood, ShopeeFood), dan WhatsApp di satu halaman cepat, lalu cetak kode QR yang tujuannya bisa diganti tanpa cetak ulang.",
      "benefits": [
        {
          "title": "Kode QR yang bisa diubah",
          "text": "Kode mengarah ke link pendek, jadi kamu bisa mengganti menu atau promo kapan saja."
        },
        {
          "title": "Menu, reservasi, dan pesan antar jadi satu",
          "text": "Atur dalam bagian: makan siang, minuman, reservasi meja, pesan antar, petunjuk arah."
        },
        {
          "title": "Link terjadwal",
          "text": "Tampilkan menu brunch akhir pekan atau menu Ramadan hanya saat waktunya tepat."
        },
        {
          "title": "Ketahui apa yang dibuka",
          "text": "Klik per link dan pindaian per hari untuk memahami apa yang dicari pelanggan."
        }
      ],
      "steps": [
        "Buat halaman kamu dan amankan nama restoran.",
        "Tambahkan menu (PDF atau situs), reservasi, pesan antar, dan WhatsApp.",
        "Buat kode QR dan cetak untuk meja dan etalase.",
        "Pantau klik setiap minggu dan naikkan link yang paling sering dipakai."
      ],
      "faqs": [
        {
          "q": "Apakah menu QR gratis?",
          "a": "Ya. Halaman, kode QR, link pendek, dan statistik semuanya gratis, tanpa paket berbayar."
        },
        {
          "q": "Bisakah saya mengganti menu tanpa mencetak ulang QR?",
          "a": "Bisa, kalau QR mengarah ke link pendek atau ke halaman kamu: kamu mengubah tujuannya dan kode yang sudah dicetak tetap berfungsi."
        },
        {
          "q": "Apakah Bitlink menerima pesanan atau pembayaran?",
          "a": "Tidak. Bitlink mengarahkan ke alat reservasi, pesan antar, dan pembayaran milikmu; Bitlink tidak memproses pembayaran."
        }
      ],
      "guides": [{"slug": "menu-qr-untuk-restoran-dan-kafe", "label": "Menu QR untuk restoran dan kafe"}, {"slug": "cara-membuat-link-whatsapp", "label": "Cara membuat link WhatsApp"}]
    }
  },
  musicians: {
    en: {
      slug: "musicians",
      nav: "Musicians",
      title: "Free link in bio for musicians with music smart links | Bitlink",
      description: "One page for your releases: Spotify, Apple Music, YouTube Music and Deezer on one card, with 30-second previews and clicks per platform. Free.",
      "h1": "Release once, let every fan choose their platform",
      lead: "A link in bio built for releases: music cards, YouTube and Spotify embeds, tour tickets, merch and a tip jar on one page.",
      benefits: [
        {
          title: "Release cards",
          text: "One card with Spotify, Apple Music, YouTube Music and Deezer, plus a 30-second preview."
        },
        {
          title: "Clicks per platform",
          text: "See where your listeners actually go."
        },
        {
          title: "Fans you can reach",
          text: "Capture emails or phone numbers from your page."
        },
        {
          title: "Tickets, merch and tips",
          text: "Product cards link to your own checkout with 0% commission, and there's a tip button."
        }
      ],
      steps: [
        "Create your page with your artist name.",
        "Add a release card for your latest song or album.",
        "Add tour dates, merch and your videos.",
        "Put the link in your Instagram, TikTok and YouTube bios."
      ],
      faqs: [
        {
          q: "Is the music smart link free?",
          a: "Yes, including previews and per-platform clicks. There are no paid plans."
        },
        {
          q: "Can I schedule a release?",
          a: "You can schedule links so they appear on release day."
        },
        {
          q: "Do you take a cut of merch or tips?",
          a: "No. Fans pay on your own platform."
        }
      ],
      guides: [
        {
          slug: "free-music-smart-link",
          label: "Free music smart link"
        },
        {
          slug: "link-in-bio-for-musicians",
          label: "Link in bio for musicians"
        }
      ]
    },
    es: {
      slug: "musicos",
      nav: "Músicos",
      title: "Link en bio para músicos con smart link de música, gratis | Bitlink",
      description: "Una página para tus lanzamientos: Spotify, Apple Music, YouTube Music y Deezer en una tarjeta, con adelanto de 30 segundos y clics por plataforma. Gratis.",
      "h1": "Lanza una vez y que cada fan elija su plataforma",
      lead: "Un link en bio pensado para lanzamientos: tarjetas de música, videos de YouTube y Spotify, entradas, merch y propinas en una sola página.",
      benefits: [
        {
          title: "Tarjetas de lanzamiento",
          text: "Una tarjeta con Spotify, Apple Music, YouTube Music y Deezer, más un adelanto de 30 segundos."
        },
        {
          title: "Clics por plataforma",
          text: "Mira a dónde van realmente tus oyentes."
        },
        {
          title: "Fans que puedes contactar",
          text: "Pide email o teléfono desde tu página."
        },
        {
          title: "Entradas, merch y propinas",
          text: "Tarjetas de producto con tu propio checkout sin comisión, y botón de propina."
        }
      ],
      steps: [
        "Crea tu página con tu nombre artístico.",
        "Agrega una tarjeta para tu última canción o álbum.",
        "Suma fechas, merch y videos.",
        "Pon el link en tu bio de Instagram, TikTok y YouTube."
      ],
      faqs: [
        {
          q: "¿El smart link de música es gratis?",
          a: "Sí, incluidos los adelantos y los clics por plataforma. No hay planes pagos."
        },
        {
          q: "¿Puedo programar un lanzamiento?",
          a: "Puedes programar links para que aparezcan el día del estreno."
        },
        {
          q: "¿Se quedan una parte del merch o las propinas?",
          a: "No. Tus fans pagan en tu propia plataforma."
        }
      ],
      guides: [
        {
          slug: "smart-link-musica-gratis",
          label: "Smart link de música gratis"
        },
        {
          slug: "link-en-bio-para-musicos",
          label: "Link en bio para músicos"
        }
      ]
    },
    pt: {
      slug: "musicos",
      nav: "Músicos",
      title: "Link na bio para músicos com smart link de música, grátis | Bitlink",
      description: "Uma página para os seus lançamentos: Spotify, Apple Music, YouTube Music e Deezer num card, com prévia de 30 segundos e cliques por plataforma. Grátis.",
      "h1": "Lance uma vez e deixe cada fã escolher a plataforma",
      lead: "Um link na bio pensado para lançamentos: cards de música, vídeos do YouTube e Spotify, ingressos, merch e gorjetas numa só página.",
      benefits: [
        {
          title: "Cards de lançamento",
          text: "Um card com Spotify, Apple Music, YouTube Music e Deezer, mais uma prévia de 30 segundos."
        },
        {
          title: "Cliques por plataforma",
          text: "Veja para onde os seus ouvintes realmente vão."
        },
        {
          title: "Fãs que você alcança",
          text: "Capture e-mail ou telefone pela página."
        },
        {
          title: "Ingressos, merch e gorjetas",
          text: "Cards de produto com o seu próprio checkout sem comissão, e botão de gorjeta."
        }
      ],
      steps: [
        "Crie sua página com o nome artístico.",
        "Adicione um card da sua última música ou álbum.",
        "Inclua datas de shows, merch e vídeos.",
        "Coloque o link na bio do Instagram, TikTok e YouTube."
      ],
      faqs: [
        {
          q: "O smart link de música é grátis?",
          a: "Sim, com prévias e cliques por plataforma. Não há planos pagos."
        },
        {
          q: "Posso programar um lançamento?",
          a: "Você pode programar links para aparecerem no dia da estreia."
        },
        {
          q: "Vocês ficam com parte do merch ou das gorjetas?",
          a: "Não. Os fãs pagam na sua própria plataforma."
        }
      ],
      guides: [
        {
          slug: "smart-link-musica-gratis",
          label: "Smart link de música grátis"
        },
        {
          slug: "link-na-bio-para-musicos",
          label: "Link na bio para músicos"
        }
      ]
    },
    tr: {
      "slug": "muzisyenler",
      "nav": "Müzisyenler",
      "title": "Müzisyenler için ücretsiz bio linki ve müzik smart link’leri | Bitlink",
      "description": "Çıkışların için tek sayfa: Spotify, Apple Music, YouTube Music ve Deezer tek kartta, 30 saniyelik önizlemeler ve platform başına tıklamalarla. Ücretsiz.",
      "h1": "Bir kez yayınla, her hayran kendi platformunu seçsin",
      "lead": "Çıkışlar için tasarlanmış bir bio linki: müzik kartları, YouTube ve Spotify gömmeleri, konser biletleri, merch ve bahşiş kutusu tek sayfada.",
      "benefits": [
        {
          "title": "Çıkış kartları",
          "text": "Spotify, Apple Music, YouTube Music ve Deezer’lı tek kart, artı 30 saniyelik önizleme."
        },
        {
          "title": "Platform başına tıklama",
          "text": "Dinleyicilerinin gerçekte nereye gittiğini gör."
        },
        {
          "title": "Ulaşabileceğin hayranlar",
          "text": "Sayfandan e-posta veya telefon numarası topla."
        },
        {
          "title": "Biletler, merch ve bahşiş",
          "text": "Ürün kartları, %0 komisyonla kendi ödeme sayfana gider ve bir bahşiş butonu vardır."
        }
      ],
      "steps": [
        "Sanatçı adınla sayfanı oluştur.",
        "En son şarkın veya albümün için bir çıkış kartı ekle.",
        "Tur tarihlerini, merch’ünü ve videolarını ekle.",
        "Linki Instagram, TikTok ve YouTube biyografilerine koy."
      ],
      "faqs": [
        {
          "q": "Müzik smart link ücretsiz mi?",
          "a": "Evet; önizlemeler ve platform başına tıklamalar dahil. Ücretli plan yok."
        },
        {
          "q": "Bir çıkışı zamanlayabilir miyim?",
          "a": "Linkleri çıkış gününde görünecek şekilde zamanlayabilirsin."
        },
        {
          "q": "Merch veya bahşişten pay alıyor musunuz?",
          "a": "Hayır. Hayranlar kendi platformunda öder."
        }
      ],
      "guides": [{"slug": "bio-linki-nedir", "label": "Bio linki nedir"}, {"slug": "tiktok-biyografisine-link-ekleme", "label": "TikTok biyografisine link"}]
    },
    fr: {
      "slug": "musiciens",
      "nav": "Musiciens",
      "title": "Lien en bio gratuit pour musiciens avec smart links musicaux | Bitlink",
      "description": "Une page pour tes sorties : Spotify, Apple Music, YouTube Music et Deezer sur une seule carte, avec extraits de 30 secondes et clics par plateforme. Gratuit.",
      "h1": "Sors-le une fois, laisse chaque fan choisir sa plateforme",
      "lead": "Un lien en bio pensé pour les sorties : cartes musicales, intégrations YouTube et Spotify, billets de concert, merch et pot à pourboires sur une seule page.",
      "benefits": [
        {
          "title": "Cartes de sortie",
          "text": "Une carte avec Spotify, Apple Music, YouTube Music et Deezer, plus un extrait de 30 secondes."
        },
        {
          "title": "Clics par plateforme",
          "text": "Vois où vont vraiment tes auditeurs."
        },
        {
          "title": "Des fans que tu peux joindre",
          "text": "Collecte des e-mails ou des numéros de téléphone depuis ta page."
        },
        {
          "title": "Billets, merch et pourboires",
          "text": "Les cartes produit renvoient vers ton propre paiement avec 0 % de commission, et il y a un bouton de pourboire."
        }
      ],
      "steps": [
        "Crée ta page avec ton nom d’artiste.",
        "Ajoute une carte de sortie pour ton dernier morceau ou album.",
        "Ajoute tes dates de concert, ton merch et tes vidéos.",
        "Mets le lien dans tes bios Instagram, TikTok et YouTube."
      ],
      "faqs": [
        {
          "q": "Le smart link musical est-il gratuit ?",
          "a": "Oui, extraits et clics par plateforme compris. Il n’y a pas d’offres payantes."
        },
        {
          "q": "Puis-je programmer une sortie ?",
          "a": "Tu peux programmer des liens pour qu’ils apparaissent le jour de la sortie."
        },
        {
          "q": "Prenez-vous une commission sur le merch ou les pourboires ?",
          "a": "Non. Tes fans paient sur ta propre plateforme."
        }
      ],
      "guides": []
    },
    id: {
      "slug": "musisi",
      "nav": "Musisi",
      "title": "Link di bio untuk musisi dengan smart link musik, gratis | Bitlink",
      "description": "Satu halaman untuk rilisan kamu: Spotify, Apple Music, YouTube Music, dan Deezer dalam satu kartu, dengan cuplikan 30 detik dan klik per platform. Gratis.",
      "h1": "Rilis sekali dan biarkan setiap penggemar memilih platformnya",
      "lead": "Link di bio yang dirancang untuk rilisan: kartu musik, video YouTube dan Spotify, tiket, merchandise, dan tip dalam satu halaman.",
      "benefits": [
        {
          "title": "Kartu rilisan",
          "text": "Satu kartu dengan Spotify, Apple Music, YouTube Music, dan Deezer, plus cuplikan 30 detik."
        },
        {
          "title": "Klik per platform",
          "text": "Lihat ke mana pendengar kamu benar-benar pergi."
        },
        {
          "title": "Penggemar yang bisa kamu hubungi",
          "text": "Kumpulkan email atau nomor telepon lewat halaman kamu."
        },
        {
          "title": "Tiket, merchandise, dan tip",
          "text": "Kartu produk dengan checkout milikmu tanpa komisi, plus tombol tip."
        }
      ],
      "steps": [
        "Buat halaman dengan nama panggung kamu.",
        "Tambahkan kartu lagu atau album terbaru.",
        "Masukkan jadwal manggung, merchandise, dan video.",
        "Pasang link-nya di bio Instagram, TikTok, dan YouTube."
      ],
      "faqs": [
        {
          "q": "Apakah smart link musik gratis?",
          "a": "Ya, lengkap dengan cuplikan dan klik per platform. Tidak ada paket berbayar."
        },
        {
          "q": "Bisakah saya menjadwalkan rilisan?",
          "a": "Kamu bisa menjadwalkan link agar muncul tepat di hari rilis."
        },
        {
          "q": "Apakah kalian mengambil bagian dari merchandise atau tip?",
          "a": "Tidak. Penggemar membayar di platform milikmu sendiri."
        }
      ],
      "guides": [{"slug": "cara-memasang-link-di-bio-tiktok", "label": "Cara memasang link di bio TikTok"}]
    }
  },
  shops: {
    en: {
      slug: "online-shops",
      nav: "Online shops",
      title: "Free link in bio store for Instagram sellers | Bitlink",
      description: "Show products with prices and your own payment links from your Instagram or TikTok bio. 0% commission, UTMs and Meta Pixel included.",
      "h1": "Sell from your bio without building a store",
      lead: "Product cards with photo, price and your checkout link (Mercado Pago, Stripe, PayPal, Gumroad…), on a page your followers open from Instagram or TikTok.",
      benefits: [
        {
          title: "Product cards",
          text: "Photo, price and a button to your own checkout."
        },
        {
          title: "0% commission",
          text: "Bitlink doesn't process payments or take a cut."
        },
        {
          title: "Measure your campaigns",
          text: "UTM short links, Meta Pixel and Google Analytics."
        },
        {
          title: "Build your list",
          text: "Collect emails or phone numbers from interested buyers."
        }
      ],
      steps: [
        "Create your page.",
        "Add products with their payment links.",
        "Link your WhatsApp for questions.",
        "Share a short link per campaign and compare results."
      ],
      faqs: [
        {
          q: "Do I need an online store?",
          a: "No. You need a payment link from your provider; Bitlink shows the product and sends buyers there."
        },
        {
          q: "Is there a sales commission?",
          a: "Bitlink charges 0%. Your payment provider may charge its own fees."
        },
        {
          q: "Does it manage stock or shipping?",
          a: "No. For inventory and shipping use an e-commerce platform and link to it."
        }
      ],
      guides: [
        {
          slug: "sell-on-instagram-without-a-store",
          label: "Sell on Instagram without a store"
        },
        {
          slug: "link-in-bio-analytics",
          label: "Link in bio analytics"
        }
      ]
    },
    es: {
      slug: "tiendas-online",
      nav: "Tiendas online",
      title: "Link en bio para vender por Instagram, gratis | Bitlink",
      description: "Muestra productos con precio y tus propios links de pago desde la bio de Instagram o TikTok. 0% de comisión, UTM y Meta Pixel incluidos.",
      "h1": "Vende desde tu bio sin armar una tienda",
      lead: "Tarjetas de producto con foto, precio y tu link de pago (Mercado Pago, Stripe, PayPal, Gumroad…), en una página que tus seguidores abren desde Instagram o TikTok.",
      benefits: [
        {
          title: "Tarjetas de producto",
          text: "Foto, precio y botón a tu propio checkout."
        },
        {
          title: "0% de comisión",
          text: "Bitlink no procesa pagos ni se queda con una parte."
        },
        {
          title: "Mide tus campañas",
          text: "Links cortos con UTM, Meta Pixel y Google Analytics."
        },
        {
          title: "Arma tu lista",
          text: "Junta emails o teléfonos de interesados."
        }
      ],
      steps: [
        "Crea tu página.",
        "Agrega productos con sus links de pago.",
        "Suma tu WhatsApp para consultas.",
        "Comparte un link corto por campaña y compara resultados."
      ],
      faqs: [
        {
          q: "¿Necesito una tienda online?",
          a: "No. Solo un link de pago de tu proveedor; Bitlink muestra el producto y lleva al comprador."
        },
        {
          q: "¿Hay comisión por venta?",
          a: "Bitlink cobra 0%. Tu proveedor de pagos puede cobrar sus propias comisiones."
        },
        {
          q: "¿Maneja stock o envíos?",
          a: "No. Para inventario y envíos usa una plataforma de e-commerce y enlázala."
        }
      ],
      guides: [
        {
          slug: "vender-por-instagram-sin-tienda",
          label: "Vender por Instagram sin tienda"
        },
        {
          slug: "metricas-link-en-bio",
          label: "Métricas de tu link en bio"
        }
      ]
    },
    pt: {
      slug: "lojas-online",
      nav: "Lojas online",
      title: "Link na bio para vender no Instagram, grátis | Bitlink",
      description: "Mostre produtos com preço e os seus próprios links de pagamento na bio do Instagram ou TikTok. 0% de comissão, com UTM e Meta Pixel.",
      "h1": "Venda pela bio sem montar uma loja",
      lead: "Cards de produto com foto, preço e o seu link de pagamento (Mercado Pago, Stripe, PayPal, Gumroad…), numa página que os seguidores abrem pelo Instagram ou TikTok.",
      benefits: [
        {
          title: "Cards de produto",
          text: "Foto, preço e botão para o seu checkout."
        },
        {
          title: "0% de comissão",
          text: "O Bitlink não processa pagamentos nem fica com parte."
        },
        {
          title: "Meça suas campanhas",
          text: "Links curtos com UTM, Meta Pixel e Google Analytics."
        },
        {
          title: "Monte sua lista",
          text: "Colete e-mails ou telefones de interessados."
        }
      ],
      steps: [
        "Crie sua página.",
        "Adicione produtos com os links de pagamento.",
        "Inclua o WhatsApp para dúvidas.",
        "Divulgue um link curto por campanha e compare."
      ],
      faqs: [
        {
          q: "Preciso de uma loja online?",
          a: "Não. Só um link de pagamento; o Bitlink mostra o produto e leva o comprador até lá."
        },
        {
          q: "Há comissão por venda?",
          a: "O Bitlink cobra 0%. O seu meio de pagamento pode cobrar taxas próprias."
        },
        {
          q: "Controla estoque ou frete?",
          a: "Não. Para isso use uma plataforma de e-commerce e coloque o link."
        }
      ],
      guides: [
        {
          slug: "vender-no-instagram-sem-loja",
          label: "Vender no Instagram sem loja"
        },
        {
          slug: "metricas-link-na-bio",
          label: "Métricas do link na bio"
        }
      ]
    },
    tr: {
      "slug": "online-magazalar",
      "nav": "Online mağazalar",
      "title": "Instagram satıcıları için ücretsiz bio linki mağazası | Bitlink",
      "description": "Instagram veya TikTok biyografinden ürünleri fiyatlarıyla ve kendi ödeme linklerinle göster. %0 komisyon, UTM ve Meta Pixel dahil.",
      "h1": "Mağaza kurmadan biyografinden sat",
      "lead": "Fotoğraf, fiyat ve ödeme linkinle (iyzico, PayTR, Shopier, Papara…) ürün kartları; takipçilerinin Instagram veya TikTok’tan açtığı bir sayfada.",
      "benefits": [
        {
          "title": "Ürün kartları",
          "text": "Fotoğraf, fiyat ve kendi ödeme sayfana bir buton."
        },
        {
          "title": "%0 komisyon",
          "text": "Bitlink ödeme işlemez ve pay almaz."
        },
        {
          "title": "Kampanyalarını ölç",
          "text": "UTM’li kısa linkler, Meta Pixel ve Google Analytics."
        },
        {
          "title": "Listeni oluştur",
          "text": "İlgilenen alıcılardan e-posta veya telefon numarası topla."
        }
      ],
      "steps": [
        "Sayfanı oluştur.",
        "Ürünlerini ödeme linkleriyle ekle.",
        "Sorular için WhatsApp’ını bağla.",
        "Her kampanya için bir kısa link paylaş ve sonuçları karşılaştır."
      ],
      "faqs": [
        {
          "q": "Online mağazaya ihtiyacım var mı?",
          "a": "Hayır. Ödeme sağlayıcından bir ödeme linki yeterli; Bitlink ürünü gösterir ve alıcıları oraya gönderir."
        },
        {
          "q": "Satış komisyonu var mı?",
          "a": "Bitlink %0 alır. Ödeme sağlayıcın kendi ücretlerini uygulayabilir."
        },
        {
          "q": "Stok veya kargoyu yönetiyor mu?",
          "a": "Hayır. Stok ve kargo için bir e-ticaret platformu kullan ve ona yönlendir."
        }
      ],
      "guides": [{"slug": "magaza-olmadan-instagramdan-satis", "label": "Mağaza olmadan Instagram’dan satış"}, {"slug": "whatsapp-linki-olusturma", "label": "WhatsApp linki oluşturma"}]
    },
    fr: {
      "slug": "boutiques-en-ligne",
      "nav": "Boutiques en ligne",
      "title": "Lien en bio boutique gratuit pour vendeurs sur Instagram | Bitlink",
      "description": "Présente tes produits avec leurs prix et tes propres liens de paiement depuis ta bio Instagram ou TikTok. 0 % de commission, UTM et Meta Pixel inclus.",
      "h1": "Vends depuis ta bio sans monter de boutique",
      "lead": "Des cartes produit avec photo, prix et ton lien de paiement (Stripe, PayPal, Lydia, Gumroad…), sur une page que tes abonnés ouvrent depuis Instagram ou TikTok.",
      "benefits": [
        {
          "title": "Cartes produit",
          "text": "Photo, prix et un bouton vers ton propre paiement."
        },
        {
          "title": "0 % de commission",
          "text": "Bitlink ne traite pas les paiements et ne prélève rien."
        },
        {
          "title": "Mesure tes campagnes",
          "text": "Liens courts UTM, Meta Pixel et Google Analytics."
        },
        {
          "title": "Construis ta liste",
          "text": "Collecte les e-mails ou numéros de téléphone des acheteurs intéressés."
        }
      ],
      "steps": [
        "Crée ta page.",
        "Ajoute tes produits avec leurs liens de paiement.",
        "Relie ton WhatsApp pour les questions.",
        "Partage un lien court par campagne et compare les résultats."
      ],
      "faqs": [
        {
          "q": "Ai-je besoin d’une boutique en ligne ?",
          "a": "Non. Il te faut un lien de paiement de ton prestataire ; Bitlink présente le produit et y envoie les acheteurs."
        },
        {
          "q": "Y a-t-il une commission sur les ventes ?",
          "a": "Bitlink prélève 0 %. Ton prestataire de paiement peut appliquer ses propres frais."
        },
        {
          "q": "Gère-t-il les stocks ou les expéditions ?",
          "a": "Non. Pour les stocks et les expéditions, utilise une plateforme e-commerce et renvoie vers elle."
        }
      ],
      "guides": [
        { "slug": "vendre-sur-instagram-sans-boutique-en-ligne", "label": "Vendre sur Instagram sans boutique en ligne" }
      ]
    },
    id: {
      "slug": "toko-online",
      "nav": "Toko online",
      "title": "Link di bio untuk jualan di Instagram, gratis | Bitlink",
      "description": "Tampilkan produk dengan harga dan link pembayaran atau link Shopee dan Tokopedia kamu di bio Instagram atau TikTok. Komisi 0%, dengan UTM dan Meta Pixel.",
      "h1": "Jualan lewat bio tanpa harus bikin toko online",
      "lead": "Kartu produk dengan foto, harga, dan link pembelian kamu (Shopee, Tokopedia, link pembayaran, WhatsApp…), di satu halaman yang dibuka pengikut dari Instagram atau TikTok.",
      "benefits": [
        {
          "title": "Kartu produk",
          "text": "Foto, harga, dan tombol menuju checkout kamu."
        },
        {
          "title": "Komisi 0%",
          "text": "Bitlink tidak memproses pembayaran dan tidak mengambil bagian."
        },
        {
          "title": "Ukur kampanye kamu",
          "text": "Link pendek dengan UTM, Meta Pixel, dan Google Analytics."
        },
        {
          "title": "Bangun daftar pelanggan",
          "text": "Kumpulkan email atau nomor WhatsApp calon pembeli."
        }
      ],
      "steps": [
        "Buat halaman kamu.",
        "Tambahkan produk dengan link pembelian atau pembayarannya.",
        "Sertakan WhatsApp untuk pertanyaan.",
        "Sebarkan satu link pendek per kampanye dan bandingkan hasilnya."
      ],
      "faqs": [
        {
          "q": "Apakah saya perlu toko online?",
          "a": "Tidak. Cukup link pembelian atau pembayaran; Bitlink menampilkan produk dan mengarahkan pembeli ke sana."
        },
        {
          "q": "Apakah ada komisi per penjualan?",
          "a": "Bitlink mengenakan 0%. Marketplace atau metode pembayaran kamu mungkin punya biaya sendiri."
        },
        {
          "q": "Apakah Bitlink mengatur stok atau ongkir?",
          "a": "Tidak. Untuk itu gunakan marketplace atau platform e-commerce dan pasang link-nya."
        }
      ],
      "guides": [{"slug": "jualan-di-instagram-tanpa-toko-online", "label": "Jualan di Instagram tanpa toko online"}, {"slug": "cara-membuat-link-whatsapp", "label": "Cara membuat link WhatsApp"}]
    }
  },
  creators: {
    en: {
      slug: "creators",
      nav: "Creators",
      title: "Free link in bio for creators with analytics | Bitlink",
      description: "One page for videos, collabs and products: embeds, analytics with CSV export, short links, verified badge and your own domain. All free.",
      "h1": "All your content behind one link you control",
      lead: "For YouTube, TikTok and Instagram creators: embed your latest videos, group your links and see which platform sends people.",
      benefits: [
        {
          title: "Embeds that play",
          text: "YouTube and Spotify play right on your page."
        },
        {
          title: "Analytics you can export",
          text: "Sources, countries and clicks per link, with CSV for brand reports."
        },
        {
          title: "A short link per collab",
          text: "Custom endings and UTMs to prove what each campaign delivered."
        },
        {
          title: "Verified badge and your domain",
          text: "Request free verification and connect a domain you own."
        }
      ],
      steps: [
        "Claim the same handle you use on social.",
        "Add your latest content and group it in sections.",
        "Create a short link for each sponsor.",
        "Review stats and send them with your reports."
      ],
      faqs: [
        {
          q: "Is it free for creators?",
          a: "Yes, every feature, with no paid plans."
        },
        {
          q: "Can I show brands my results?",
          a: "Export your analytics to CSV and share clicks per link."
        },
        {
          q: "Can I use my own domain?",
          a: "Yes, for your profile page, at no cost from Bitlink."
        }
      ],
      guides: [
        {
          slug: "what-is-a-link-in-bio",
          label: "What is a link in bio"
        },
        {
          slug: "verified-badge-on-bitlink",
          label: "Bitlink verified badge"
        },
        {
          slug: "connect-custom-domain-link-in-bio",
          label: "Connect a custom domain"
        }
      ]
    },
    es: {
      slug: "creadores",
      nav: "Creadores",
      title: "Link en bio para creadores con estadísticas, gratis | Bitlink",
      description: "Una página para videos, colaboraciones y productos: embeds, estadísticas con CSV, links cortos, insignia de verificado y dominio propio. Gratis.",
      "h1": "Todo tu contenido detrás de un link que tú controlas",
      lead: "Para creadores de YouTube, TikTok e Instagram: inserta tus últimos videos, agrupa tus links y mira desde qué red llega la gente.",
      benefits: [
        {
          title: "Embeds que se reproducen",
          text: "YouTube y Spotify suenan en tu propia página."
        },
        {
          title: "Estadísticas exportables",
          text: "Orígenes, países y clics por link, con CSV para reportar a marcas."
        },
        {
          title: "Un link corto por colaboración",
          text: "Finales personalizados y UTM para demostrar el resultado de cada campaña."
        },
        {
          title: "Verificado y con tu dominio",
          text: "Pide la verificación gratis y conecta un dominio propio."
        }
      ],
      steps: [
        "Reserva el mismo usuario que usas en redes.",
        "Agrega tu contenido reciente y agrúpalo en secciones.",
        "Crea un link corto para cada patrocinador.",
        "Revisa las estadísticas y adjúntalas a tus reportes."
      ],
      faqs: [
        {
          q: "¿Es gratis para creadores?",
          a: "Sí, todas las funciones, sin planes pagos."
        },
        {
          q: "¿Puedo mostrar resultados a las marcas?",
          a: "Exporta tus estadísticas a CSV y comparte los clics por link."
        },
        {
          q: "¿Puedo usar mi dominio?",
          a: "Sí, para tu página de perfil, sin costo de parte de Bitlink."
        }
      ],
      guides: [
        {
          slug: "que-es-un-link-en-bio",
          label: "Qué es un link en bio"
        },
        {
          slug: "insignia-de-verificado-en-bitlink",
          label: "Insignia de verificado"
        },
        {
          slug: "conectar-dominio-propio",
          label: "Conectar dominio propio"
        }
      ]
    },
    pt: {
      slug: "criadores",
      nav: "Criadores",
      title: "Link na bio para criadores com estatísticas, grátis | Bitlink",
      description: "Uma página para vídeos, parcerias e produtos: embeds, estatísticas com CSV, links curtos, selo de verificado e domínio próprio. Grátis.",
      "h1": "Todo o seu conteúdo atrás de um link que você controla",
      lead: "Para criadores do YouTube, TikTok e Instagram: incorpore os vídeos mais recentes, organize os links e veja de qual rede vem o público.",
      benefits: [
        {
          title: "Embeds que tocam",
          text: "YouTube e Spotify rodam na sua própria página."
        },
        {
          title: "Estatísticas exportáveis",
          text: "Origens, países e cliques por link, com CSV para relatórios às marcas."
        },
        {
          title: "Um link curto por parceria",
          text: "Finais personalizados e UTM para provar o resultado de cada campanha."
        },
        {
          title: "Verificado e com o seu domínio",
          text: "Peça a verificação grátis e conecte um domínio próprio."
        }
      ],
      steps: [
        "Garanta o mesmo usuário das redes.",
        "Adicione o conteúdo recente e organize em seções.",
        "Crie um link curto para cada patrocinador.",
        "Acompanhe as estatísticas e anexe aos relatórios."
      ],
      faqs: [
        {
          q: "É grátis para criadores?",
          a: "Sim, todos os recursos, sem planos pagos."
        },
        {
          q: "Posso mostrar resultados às marcas?",
          a: "Exporte as estatísticas em CSV e compartilhe os cliques por link."
        },
        {
          q: "Posso usar meu domínio?",
          a: "Sim, na sua página de perfil, sem custo por parte do Bitlink."
        }
      ],
      guides: [
        {
          slug: "o-que-e-link-na-bio",
          label: "O que é link na bio"
        },
        {
          slug: "selo-de-verificado-no-bitlink",
          label: "Selo de verificado"
        },
        {
          slug: "conectar-dominio-proprio",
          label: "Conectar domínio próprio"
        }
      ]
    },
    tr: {
      "slug": "icerik-ureticileri",
      "nav": "İçerik üreticileri",
      "title": "İstatistikli, içerik üreticileri için ücretsiz bio linki | Bitlink",
      "description": "Videoların, iş birliklerin ve ürünlerin için tek sayfa: gömmeler, CSV dışa aktarmalı istatistikler, kısa linkler, doğrulanmış rozet ve kendi alan adın. Hepsi ücretsiz.",
      "h1": "Tüm içeriğin, kontrol ettiğin tek bir linkin ardında",
      "lead": "YouTube, TikTok ve Instagram içerik üreticileri için: son videolarını göm, linklerini grupla ve hangi platformun sana kitle getirdiğini gör.",
      "benefits": [
        {
          "title": "Oynayan gömmeler",
          "text": "YouTube ve Spotify doğrudan sayfanda oynar."
        },
        {
          "title": "Dışa aktarılabilir istatistikler",
          "text": "Marka raporları için CSV ile kaynaklar, ülkeler ve link başına tıklamalar."
        },
        {
          "title": "İş birliği başına bir kısa link",
          "text": "Her kampanyanın ne getirdiğini kanıtlamak için özel uzantılar ve UTM’ler."
        },
        {
          "title": "Doğrulanmış rozet ve alan adın",
          "text": "Ücretsiz doğrulama iste ve sahip olduğun bir alan adını bağla."
        }
      ],
      "steps": [
        "Sosyal medyada kullandığın kullanıcı adını al.",
        "Son içeriklerini ekle ve bölümlere ayır.",
        "Her sponsor için bir kısa link oluştur.",
        "İstatistikleri incele ve raporlarına ekle."
      ],
      "faqs": [
        {
          "q": "İçerik üreticileri için ücretsiz mi?",
          "a": "Evet, tüm özellikler; ücretli plan yok."
        },
        {
          "q": "Sonuçlarımı markalara gösterebilir miyim?",
          "a": "İstatistiklerini CSV’ye aktar ve link başına tıklamaları paylaş."
        },
        {
          "q": "Kendi alan adımı kullanabilir miyim?",
          "a": "Evet, profil sayfan için; Bitlink’ten ücret alınmaz."
        }
      ],
      "guides": [{"slug": "tiktok-biyografisine-link-ekleme", "label": "TikTok biyografisine link"}, {"slug": "instagram-biyografisine-birden-fazla-link-ekleme", "label": "Instagram’da birden fazla link"}]
    },
    fr: {
      "slug": "createurs",
      "nav": "Créateurs",
      "title": "Lien en bio gratuit pour créateurs avec statistiques | Bitlink",
      "description": "Une page pour tes vidéos, collabs et produits : intégrations, statistiques avec export CSV, liens courts, badge de vérification et ton propre domaine. Tout est gratuit.",
      "h1": "Tout ton contenu derrière un lien que tu contrôles",
      "lead": "Pour les créateurs YouTube, TikTok et Instagram : intègre tes dernières vidéos, regroupe tes liens et vois quelle plateforme t’envoie du monde.",
      "benefits": [
        {
          "title": "Des intégrations qui se lisent",
          "text": "YouTube et Spotify se lisent directement sur ta page."
        },
        {
          "title": "Des statistiques exportables",
          "text": "Sources, pays et clics par lien, avec CSV pour les bilans de marques."
        },
        {
          "title": "Un lien court par collab",
          "text": "Alias personnalisés et UTM pour prouver ce que chaque campagne a apporté."
        },
        {
          "title": "Badge de vérification et ton domaine",
          "text": "Demande la vérification gratuite et connecte un domaine que tu possèdes."
        }
      ],
      "steps": [
        "Réserve le même pseudo que sur tes réseaux.",
        "Ajoute ton contenu récent et regroupe-le en sections.",
        "Crée un lien court pour chaque sponsor.",
        "Consulte les statistiques et joins-les à tes bilans."
      ],
      "faqs": [
        {
          "q": "C’est gratuit pour les créateurs ?",
          "a": "Oui, toutes les fonctionnalités, sans offres payantes."
        },
        {
          "q": "Puis-je montrer mes résultats aux marques ?",
          "a": "Exporte tes statistiques en CSV et partage les clics par lien."
        },
        {
          "q": "Puis-je utiliser mon propre domaine ?",
          "a": "Oui, pour ta page de profil, sans frais de la part de Bitlink."
        }
      ],
      "guides": [
        { "slug": "qu-est-ce-qu-un-lien-en-bio", "label": "Qu’est-ce qu’un lien en bio" }
      ]
    },
    id: {
      "slug": "kreator",
      "nav": "Kreator",
      "title": "Link di bio untuk kreator dengan statistik, gratis | Bitlink",
      "description": "Satu halaman untuk video, kerja sama brand, dan produk: embed, statistik dengan CSV, link pendek, lencana terverifikasi, dan domain sendiri. Gratis.",
      "h1": "Semua konten kamu di balik satu link yang kamu kendalikan",
      "lead": "Untuk kreator YouTube, TikTok, dan Instagram: sematkan video terbaru, rapikan link, dan lihat dari media sosial mana audiens datang.",
      "benefits": [
        {
          "title": "Embed yang bisa diputar",
          "text": "YouTube dan Spotify diputar langsung di halaman kamu."
        },
        {
          "title": "Statistik yang bisa diekspor",
          "text": "Sumber, negara, dan klik per link, dengan CSV untuk laporan ke brand."
        },
        {
          "title": "Satu link pendek per kerja sama",
          "text": "Akhiran kustom dan UTM untuk membuktikan hasil setiap kampanye."
        },
        {
          "title": "Terverifikasi dan dengan domain sendiri",
          "text": "Ajukan verifikasi gratis dan hubungkan domain milikmu."
        }
      ],
      "steps": [
        "Amankan nama pengguna yang sama dengan media sosialmu.",
        "Tambahkan konten terbaru dan atur dalam bagian.",
        "Buat link pendek untuk setiap sponsor.",
        "Pantau statistik dan lampirkan di laporan."
      ],
      "faqs": [
        {
          "q": "Apakah gratis untuk kreator?",
          "a": "Ya, semua fitur, tanpa paket berbayar."
        },
        {
          "q": "Bisakah saya menunjukkan hasil ke brand?",
          "a": "Ekspor statistik ke CSV dan bagikan klik per link."
        },
        {
          "q": "Bisakah saya memakai domain sendiri?",
          "a": "Bisa, untuk halaman profil kamu, tanpa biaya dari Bitlink."
        }
      ],
      "guides": [{"slug": "apa-itu-link-di-bio", "label": "Apa itu link di bio"}, {"slug": "cara-menaruh-banyak-link-di-bio-instagram", "label": "Banyak link di bio Instagram"}]
    }
  },
  whatsapp: {
    en: {
      slug: "whatsapp",
      nav: "WhatsApp",
      title: "Bitlink for WhatsApp: one link for groups, status and Business | Bitlink",
      description: "Put one Bitlink in your WhatsApp Business profile, pin it in a group and see how many people open it. Free, no plans.",
      "h1": "One link for everything you share on WhatsApp",
      lead: "Group your catalog, form, map and social networks on one page, share it in groups and chats, and see which ones get opened.",
      benefits: [
        {
          title: "One link instead of ten",
          text: "Bundle your links on one page and share a single address."
        },
        {
          title: "Pin it in a group",
          text: "WhatsApp lets you pin up to four messages in a chat, for 24 hours, 7 days or always."
        },
        {
          title: "Business profile",
          text: "Use your Bitlink as the website in your WhatsApp Business profile, so people reach all your networks."
        },
        {
          title: "Know where clicks come from",
          text: "Add ?src=whatsapp or use the WhatsApp button in your dashboard, and your stats show “whatsapp”."
        }
      ],
      steps: [
        "Create your Bitlink page and add your links.",
        "Copy your link with the WhatsApp button in the dashboard, or add ?src=whatsapp yourself.",
        "Paste it in your WhatsApp Business profile or send it to a group and pin it.",
        "Check the clicks in your stats."
      ],
      faqs: [
        {
          q: "Is Bitlink connected to WhatsApp?",
          a: "No. Bitlink isn't affiliated with WhatsApp or Meta. You copy your link and paste it in WhatsApp."
        },
        {
          q: "Can I pin the link in a group?",
          a: "Yes, if you are allowed to. Group admins can let members pin messages in Group permissions, according to WhatsApp's help center."
        },
        {
          q: "Why do clicks from WhatsApp show as direct?",
          a: "WhatsApp doesn't send a referrer. Tag the link with ?src=whatsapp and Bitlink labels those visits “whatsapp”."
        }
      ],
      guides: [
        {
          slug: "pin-several-links-in-a-whatsapp-group",
          label: "Pin several links in a WhatsApp group"
        },
        {
          slug: "whatsapp-business-link-in-bio",
          label: "Link in bio for WhatsApp Business"
        },
        {
          slug: "create-a-whatsapp-link",
          label: "Create a WhatsApp link"
        },
        {
          slug: "track-clicks-from-whatsapp",
          label: "Track clicks from WhatsApp"
        }
      ]
    },
    es: {
      slug: "whatsapp",
      nav: "WhatsApp",
      title: "Bitlink para WhatsApp: un link para grupos, estados y Business | Bitlink",
      description: "Pon un Bitlink en tu perfil de WhatsApp Business, fíjalo en un grupo y mira cuántas personas lo abren. Gratis, sin planes.",
      "h1": "Un solo link para todo lo que compartes por WhatsApp",
      lead: "Reúne tu catálogo, formulario, mapa y redes en una página, compártela en grupos y chats, y mira cuáles se abren.",
      benefits: [
        {
          title: "Un link en vez de diez",
          text: "Junta tus links en una página y comparte una sola dirección."
        },
        {
          title: "Fíjalo en un grupo",
          text: "WhatsApp permite fijar hasta cuatro mensajes en un chat, por 24 horas, 7 días o siempre."
        },
        {
          title: "Perfil de empresa",
          text: "Usa tu Bitlink como sitio web en el perfil de WhatsApp Business para que lleguen a todas tus redes."
        },
        {
          title: "Sabe de dónde vienen los clics",
          text: "Agrega ?src=whatsapp o usa el botón de WhatsApp del panel y tus estadísticas mostrarán “whatsapp”."
        }
      ],
      steps: [
        "Crea tu página Bitlink y agrega tus links.",
        "Copia tu link con el botón de WhatsApp del panel, o agrega ?src=whatsapp tú mismo.",
        "Pégalo en tu perfil de WhatsApp Business o envíalo a un grupo y fíjalo.",
        "Revisa los clics en tus estadísticas."
      ],
      faqs: [
        {
          q: "¿Bitlink está conectado a WhatsApp?",
          a: "No. Bitlink no tiene relación con WhatsApp ni con Meta. Copias tu link y lo pegas en WhatsApp."
        },
        {
          q: "¿Puedo fijar el link en un grupo?",
          a: "Sí, si tienes permiso. Los administradores pueden dejar que los miembros fijen mensajes en Permisos del grupo, según el centro de ayuda de WhatsApp."
        },
        {
          q: "¿Por qué los clics desde WhatsApp aparecen como directos?",
          a: "WhatsApp no envía el origen. Etiqueta el link con ?src=whatsapp y Bitlink marcará esas visitas como “whatsapp”."
        }
      ],
      guides: [
        {
          slug: "fijar-varios-links-en-un-grupo-de-whatsapp",
          label: "Fijar varios links en un grupo de WhatsApp"
        },
        {
          slug: "link-en-bio-en-whatsapp-business",
          label: "Link en bio para WhatsApp Business"
        },
        {
          slug: "como-crear-un-link-de-whatsapp",
          label: "Crear un link de WhatsApp"
        },
        {
          slug: "medir-clics-desde-whatsapp",
          label: "Medir clics desde WhatsApp"
        }
      ]
    },
    pt: {
      slug: "whatsapp",
      nav: "WhatsApp",
      title: "Bitlink para WhatsApp: um link para grupos, status e Business | Bitlink",
      description: "Coloque um Bitlink no perfil do WhatsApp Business, fixe em um grupo e veja quantas pessoas abrem. Grátis, sem planos.",
      "h1": "Um só link para tudo o que você compartilha no WhatsApp",
      lead: "Reúna catálogo, formulário, mapa e redes sociais em uma página, compartilhe em grupos e conversas e veja quais são abertos.",
      benefits: [
        {
          title: "Um link no lugar de dez",
          text: "Junte seus links em uma página e compartilhe um único endereço."
        },
        {
          title: "Fixe em um grupo",
          text: "O WhatsApp permite fixar até quatro mensagens em uma conversa, por 24 horas, 7 dias ou sempre."
        },
        {
          title: "Perfil comercial",
          text: "Use o seu Bitlink como site no perfil do WhatsApp Business para chegarem a todas as suas redes."
        },
        {
          title: "Saiba de onde vêm os cliques",
          text: "Adicione ?src=whatsapp ou use o botão de WhatsApp do painel e suas estatísticas mostram “whatsapp”."
        }
      ],
      steps: [
        "Crie sua página Bitlink e adicione os links.",
        "Copie seu link com o botão de WhatsApp do painel, ou adicione ?src=whatsapp você mesmo.",
        "Cole no perfil do WhatsApp Business ou envie a um grupo e fixe.",
        "Acompanhe os cliques nas estatísticas."
      ],
      faqs: [
        {
          q: "O Bitlink é conectado ao WhatsApp?",
          a: "Não. O Bitlink não é afiliado ao WhatsApp nem à Meta. Você copia o link e cola no WhatsApp."
        },
        {
          q: "Posso fixar o link em um grupo?",
          a: "Sim, se tiver permissão. Administradores podem liberar que membros fixem mensagens em Permissões do grupo, segundo a central de ajuda do WhatsApp."
        },
        {
          q: "Por que os cliques do WhatsApp aparecem como diretos?",
          a: "O WhatsApp não envia a origem. Marque o link com ?src=whatsapp e o Bitlink identifica essas visitas como “whatsapp”."
        }
      ],
      guides: [
        {
          slug: "fixar-varios-links-em-um-grupo-do-whatsapp",
          label: "Fixar vários links em um grupo do WhatsApp"
        },
        {
          slug: "link-na-bio-no-whatsapp-business",
          label: "Link na bio para WhatsApp Business"
        },
        {
          slug: "como-criar-um-link-do-whatsapp",
          label: "Criar um link do WhatsApp"
        },
        {
          slug: "medir-cliques-do-whatsapp",
          label: "Medir cliques do WhatsApp"
        }
      ]
    },
    tr: {
      "slug": "whatsapp",
      "nav": "WhatsApp",
      "title": "WhatsApp için Bitlink: gruplar, durum ve Business için tek link | Bitlink",
      "description": "WhatsApp Business profiline tek bir Bitlink koy, bir gruba sabitle ve kaç kişinin açtığını gör. Ücretsiz, plan yok.",
      "h1": "WhatsApp’ta paylaştığın her şey için tek link",
      "lead": "Kataloğunu, formunu, haritanı ve sosyal ağlarını tek sayfada topla, gruplarda ve sohbetlerde paylaş ve hangilerinin açıldığını gör.",
      "benefits": [
        {
          "title": "On link yerine bir link",
          "text": "Linklerini tek sayfada topla ve tek bir adres paylaş."
        },
        {
          "title": "Bir gruba sabitle",
          "text": "WhatsApp bir sohbette 24 saat, 7 gün veya süresiz olmak üzere en fazla dört mesaj sabitlemene izin verir."
        },
        {
          "title": "İşletme profili",
          "text": "Bitlink’ini WhatsApp Business profilinde web sitesi olarak kullan; insanlar tüm ağlarına ulaşsın."
        },
        {
          "title": "Tıklamaların nereden geldiğini bil",
          "text": "?src=whatsapp ekle ya da panelindeki WhatsApp butonunu kullan; istatistiklerin “whatsapp” gösterir."
        }
      ],
      "steps": [
        "Bitlink sayfanı oluştur ve linklerini ekle.",
        "Linkini panelindeki WhatsApp butonuyla kopyala ya da ?src=whatsapp’ı kendin ekle.",
        "WhatsApp Business profiline yapıştır ya da bir gruba gönderip sabitle.",
        "Tıklamaları istatistiklerinde kontrol et."
      ],
      "faqs": [
        {
          "q": "Bitlink WhatsApp’a bağlı mı?",
          "a": "Hayır. Bitlink’in WhatsApp veya Meta ile bağlantısı yoktur. Linkini kopyalayıp WhatsApp’a yapıştırırsın."
        },
        {
          "q": "Linki bir gruba sabitleyebilir miyim?",
          "a": "Evet, izniniz varsa. WhatsApp yardım merkezine göre grup yöneticileri, Grup izinleri’nden üyelerin mesaj sabitlemesine izin verebilir."
        },
        {
          "q": "WhatsApp’tan gelen tıklamalar neden doğrudan görünüyor?",
          "a": "WhatsApp bir yönlendiren bilgisi göndermez. Linki ?src=whatsapp ile etiketle, Bitlink bu ziyaretleri “whatsapp” olarak etiketler."
        }
      ],
      "guides": [{"slug": "whatsapp-business-bio-linki", "label": "WhatsApp Business için bio linki"}, {"slug": "whatsapp-linki-olusturma", "label": "WhatsApp linki oluşturma"}]
    },
    fr: {
      "slug": "whatsapp",
      "nav": "WhatsApp",
      "title": "Bitlink pour WhatsApp : un lien pour les groupes, le statut et Business | Bitlink",
      "description": "Mets un seul Bitlink dans ton profil WhatsApp Business, épingle-le dans un groupe et vois combien de personnes l’ouvrent. Gratuit, sans abonnement.",
      "h1": "Un seul lien pour tout ce que tu partages sur WhatsApp",
      "lead": "Regroupe ton catalogue, ton formulaire, ta carte et tes réseaux sociaux sur une page, partage-la dans des groupes et des conversations, et vois lesquels sont ouverts.",
      "benefits": [
        {
          "title": "Un lien au lieu de dix",
          "text": "Regroupe tes liens sur une page et partage une seule adresse."
        },
        {
          "title": "Épingle-le dans un groupe",
          "text": "WhatsApp permet d’épingler jusqu’à quatre messages dans une discussion, pendant 24 heures, 7 jours ou indéfiniment."
        },
        {
          "title": "Profil professionnel",
          "text": "Utilise ton Bitlink comme site web dans ton profil WhatsApp Business pour que les gens accèdent à tous tes réseaux."
        },
        {
          "title": "Sache d’où viennent les clics",
          "text": "Ajoute ?src=whatsapp ou utilise le bouton WhatsApp de ton tableau de bord, et tes statistiques affichent « whatsapp »."
        }
      ],
      "steps": [
        "Crée ta page Bitlink et ajoute tes liens.",
        "Copie ton lien avec le bouton WhatsApp du tableau de bord, ou ajoute ?src=whatsapp toi-même.",
        "Colle-le dans ton profil WhatsApp Business ou envoie-le dans un groupe et épingle-le.",
        "Consulte les clics dans tes statistiques."
      ],
      "faqs": [
        {
          "q": "Bitlink est-il connecté à WhatsApp ?",
          "a": "Non. Bitlink n’est affilié ni à WhatsApp ni à Meta. Tu copies ton lien et tu le colles dans WhatsApp."
        },
        {
          "q": "Puis-je épingler le lien dans un groupe ?",
          "a": "Oui, si tu y es autorisé. Les administrateurs d’un groupe peuvent autoriser les membres à épingler des messages dans les autorisations du groupe, selon le centre d’aide de WhatsApp."
        },
        {
          "q": "Pourquoi les clics depuis WhatsApp apparaissent-ils comme directs ?",
          "a": "WhatsApp n’envoie pas de référent. Balise le lien avec ?src=whatsapp et Bitlink étiquette ces visites « whatsapp »."
        }
      ],
      "guides": []
    },
    id: {
      "slug": "whatsapp",
      "nav": "WhatsApp",
      "title": "Bitlink untuk WhatsApp: satu link untuk grup, status, dan Business | Bitlink",
      "description": "Pasang Bitlink di profil WhatsApp Business, sematkan di grup, dan lihat berapa orang yang membukanya. Gratis, tanpa paket berbayar.",
      "h1": "Satu link untuk semua yang kamu bagikan di WhatsApp",
      "lead": "Satukan katalog, formulir, peta, dan media sosial di satu halaman, bagikan di grup dan chat, lalu lihat mana yang dibuka.",
      "benefits": [
        {
          "title": "Satu link, bukan sepuluh",
          "text": "Kumpulkan link kamu di satu halaman dan bagikan satu alamat saja."
        },
        {
          "title": "Sematkan di grup",
          "text": "WhatsApp memungkinkan menyematkan hingga empat pesan di satu chat, selama 24 jam, 7 hari, atau selamanya."
        },
        {
          "title": "Profil bisnis",
          "text": "Pakai Bitlink kamu sebagai situs web di profil WhatsApp Business agar orang bisa menemukan semua media sosialmu."
        },
        {
          "title": "Ketahui asal klik",
          "text": "Tambahkan ?src=whatsapp atau pakai tombol WhatsApp di dasbor, dan statistik kamu akan menampilkan “whatsapp”."
        }
      ],
      "steps": [
        "Buat halaman Bitlink kamu dan tambahkan link.",
        "Salin link dengan tombol WhatsApp di dasbor, atau tambahkan ?src=whatsapp sendiri.",
        "Tempel di profil WhatsApp Business atau kirim ke grup lalu sematkan.",
        "Pantau klik di statistik."
      ],
      "faqs": [
        {
          "q": "Apakah Bitlink terhubung dengan WhatsApp?",
          "a": "Tidak. Bitlink tidak berafiliasi dengan WhatsApp maupun Meta. Kamu menyalin link-nya dan menempelkannya di WhatsApp."
        },
        {
          "q": "Bisakah saya menyematkan link di grup?",
          "a": "Bisa, kalau kamu punya izin. Admin dapat mengizinkan anggota menyematkan pesan di pengaturan grup, menurut pusat bantuan WhatsApp."
        },
        {
          "q": "Kenapa klik dari WhatsApp muncul sebagai langsung?",
          "a": "WhatsApp tidak mengirim informasi sumber. Tandai link dengan ?src=whatsapp dan Bitlink akan mengenali kunjungan itu sebagai “whatsapp”."
        }
      ],
      "guides": [{"slug": "cara-membuat-link-whatsapp", "label": "Cara membuat link WhatsApp"}, {"slug": "link-di-bio-whatsapp-business", "label": "Link di bio untuk WhatsApp Business"}]
    }
  },
  events: {
    en: {
      slug: "events",
      nav: "Events and tickets",
      title: "Link in bio and QR codes for events and tickets, free | Bitlink",
      description: "One page for your event: tickets, schedule, map and WhatsApp, plus an editable QR code for posters. Free, with scan and click stats.",
      "h1": "One link and one QR for your whole event",
      lead: "Put tickets, schedule, location and contact on one page, and print a QR code you can redirect if something changes.",
      benefits: [
        {
          title: "Tickets on your own checkout",
          text: "Product cards send people to the ticketing platform you already use; Bitlink doesn't take a commission."
        },
        {
          title: "A poster that never goes stale",
          text: "The QR points to a short link, so you can change the destination after printing."
        },
        {
          title: "Links that appear on time",
          text: "Schedule a link to show on the day tickets go on sale, or hide it after the event."
        },
        {
          title: "Know what works",
          text: "Clicks and sources per link tell you if the poster, Instagram or WhatsApp sells more."
        }
      ],
      steps: [
        "Create your page and add tickets, schedule, map and contact.",
        "Create a short link for each channel: poster, Instagram, WhatsApp, flyers.",
        "Download the QR as SVG for print.",
        "Check the stats and update the destination if the plan changes."
      ],
      faqs: [
        {
          q: "Does Bitlink sell the tickets?",
          a: "No. It links to the platform where you sell them; Bitlink doesn't process payments."
        },
        {
          q: "Can I change the QR after printing?",
          a: "Yes, if the QR points to a Bitlink short link or page: change the destination and the printed code keeps working."
        },
        {
          q: "Can I hide a link after the event?",
          a: "You can schedule links to appear and disappear."
        }
      ],
      guides: [
        {
          slug: "editable-dynamic-qr-code",
          label: "Editable QR codes"
        },
        {
          slug: "short-links-utm-device-country-routing",
          label: "Short links with UTMs and rules"
        }
      ]
    },
    es: {
      slug: "eventos",
      nav: "Eventos y entradas",
      title: "Link en bio y códigos QR para eventos y entradas, gratis | Bitlink",
      description: "Una página para tu evento: entradas, programa, mapa y WhatsApp, más un QR editable para afiches. Gratis, con estadísticas de escaneos y clics.",
      "h1": "Un link y un QR para todo tu evento",
      lead: "Reúne entradas, programa, ubicación y contacto en una página, e imprime un QR que puedes redirigir si algo cambia.",
      benefits: [
        {
          title: "Entradas en tu propio checkout",
          text: "Las tarjetas de producto llevan a la plataforma de venta que ya usas; Bitlink no cobra comisión."
        },
        {
          title: "Un afiche que no caduca",
          text: "El QR apunta a un link corto, así puedes cambiar el destino después de imprimir."
        },
        {
          title: "Links que aparecen a tiempo",
          text: "Programa un link para el día que sale la venta, u ocúltalo al terminar el evento."
        },
        {
          title: "Sabe qué funciona",
          text: "Clics y orígenes por link te dicen si vende más el afiche, Instagram o WhatsApp."
        }
      ],
      steps: [
        "Crea tu página y agrega entradas, programa, mapa y contacto.",
        "Crea un link corto por canal: afiche, Instagram, WhatsApp, volantes.",
        "Descarga el QR en SVG para imprimir.",
        "Revisa las estadísticas y actualiza el destino si cambia el plan."
      ],
      faqs: [
        {
          q: "¿Bitlink vende las entradas?",
          a: "No. Enlaza a la plataforma donde las vendes; Bitlink no procesa pagos."
        },
        {
          q: "¿Puedo cambiar el QR después de imprimir?",
          a: "Sí, si el QR apunta a un link corto o a una página de Bitlink: cambias el destino y el código impreso sigue funcionando."
        },
        {
          q: "¿Puedo ocultar un link al terminar el evento?",
          a: "Puedes programar links para que aparezcan y desaparezcan."
        }
      ],
      guides: [
        {
          slug: "codigo-qr-editable",
          label: "Códigos QR editables"
        },
        {
          slug: "novedad-links-cortos",
          label: "Links cortos con UTM y reglas"
        }
      ]
    },
    pt: {
      slug: "eventos",
      nav: "Eventos e ingressos",
      title: "Link na bio e QR codes para eventos e ingressos, grátis | Bitlink",
      description: "Uma página para o seu evento: ingressos, programação, mapa e WhatsApp, mais um QR code editável para cartazes. Grátis, com estatísticas de leituras e cliques.",
      "h1": "Um link e um QR para todo o seu evento",
      lead: "Reúna ingressos, programação, localização e contato em uma página, e imprima um QR code que dá para redirecionar se algo mudar.",
      benefits: [
        {
          title: "Ingressos no seu próprio checkout",
          text: "Os cards de produto levam à plataforma de vendas que você já usa; o Bitlink não cobra comissão."
        },
        {
          title: "Um cartaz que não vence",
          text: "O QR aponta para um link curto, então dá para mudar o destino depois de imprimir."
        },
        {
          title: "Links que aparecem na hora",
          text: "Programe um link para o dia em que as vendas abrem, ou oculte depois do evento."
        },
        {
          title: "Saiba o que funciona",
          text: "Cliques e origens por link mostram se o cartaz, o Instagram ou o WhatsApp vende mais."
        }
      ],
      steps: [
        "Crie sua página e adicione ingressos, programação, mapa e contato.",
        "Crie um link curto por canal: cartaz, Instagram, WhatsApp, panfletos.",
        "Baixe o QR em SVG para imprimir.",
        "Acompanhe as estatísticas e atualize o destino se o plano mudar."
      ],
      faqs: [
        {
          q: "O Bitlink vende os ingressos?",
          a: "Não. Ele leva à plataforma onde você vende; o Bitlink não processa pagamentos."
        },
        {
          q: "Posso mudar o QR depois de imprimir?",
          a: "Sim, se o QR apontar para um link curto ou para uma página do Bitlink: você troca o destino e o código impresso continua funcionando."
        },
        {
          q: "Posso ocultar um link depois do evento?",
          a: "Você pode programar links para aparecerem e desaparecerem."
        }
      ],
      guides: [
        {
          slug: "codigo-qr-editavel",
          label: "QR code editável"
        },
        {
          slug: "novidade-links-curtos",
          label: "Links curtos com UTM e regras"
        }
      ]
    },
    tr: {
      "slug": "etkinlikler",
      "nav": "Etkinlikler ve biletler",
      "title": "Etkinlikler ve biletler için bio linki ve QR kodları, ücretsiz | Bitlink",
      "description": "Etkinliğin için tek sayfa: biletler, program, harita ve WhatsApp, ayrıca afişler için değiştirilebilir QR kodu. Ücretsiz; tarama ve tıklama istatistikleriyle.",
      "h1": "Tüm etkinliğin için tek link ve tek QR",
      "lead": "Biletleri, programı, konumu ve iletişimi tek sayfaya koy; bir şey değişirse yönlendirebileceğin bir QR kodu bas.",
      "benefits": [
        {
          "title": "Kendi ödeme sayfanda biletler",
          "text": "Ürün kartları, zaten kullandığın bilet platformuna yönlendirir; Bitlink komisyon almaz."
        },
        {
          "title": "Asla eskimeyen afiş",
          "text": "QR bir kısa linke işaret eder; baskıdan sonra hedefi değiştirebilirsin."
        },
        {
          "title": "Zamanında görünen linkler",
          "text": "Bir linki biletlerin satışa çıktığı gün görünecek şekilde zamanla ya da etkinlikten sonra gizle."
        },
        {
          "title": "Neyin işe yaradığını bil",
          "text": "Link başına tıklamalar ve kaynaklar; afişin, Instagram’ın veya WhatsApp’ın daha çok sattığını söyler."
        }
      ],
      "steps": [
        "Sayfanı oluştur; biletleri, programı, haritayı ve iletişimi ekle.",
        "Her kanal için bir kısa link oluştur: afiş, Instagram, WhatsApp, broşürler.",
        "QR’ı baskı için SVG olarak indir.",
        "İstatistiklere bak ve plan değişirse hedefi güncelle."
      ],
      "faqs": [
        {
          "q": "Bitlink biletleri satıyor mu?",
          "a": "Hayır. Onları sattığın platforma yönlendirir; Bitlink ödeme işlemez."
        },
        {
          "q": "Baskıdan sonra QR’ı değiştirebilir miyim?",
          "a": "Evet, QR bir Bitlink kısa linkine veya sayfasına işaret ediyorsa: hedefi değiştir, basılı kod çalışmaya devam eder."
        },
        {
          "q": "Etkinlikten sonra bir linki gizleyebilir miyim?",
          "a": "Linkleri görünüp kaybolacak şekilde zamanlayabilirsin."
        }
      ],
      "guides": [{"slug": "restoranlar-icin-qr-menu", "label": "Restoranlar için QR menü"}, {"slug": "bio-linki-nedir", "label": "Bio linki nedir"}]
    },
    fr: {
      "slug": "evenements",
      "nav": "Événements et billetterie",
      "title": "Lien en bio et QR codes pour événements et billets, gratuit | Bitlink",
      "description": "Une page pour ton événement : billets, programme, plan et WhatsApp, plus un QR code modifiable pour les affiches. Gratuit, avec statistiques de scans et de clics.",
      "h1": "Un lien et un QR pour tout ton événement",
      "lead": "Mets billets, programme, lieu et contact sur une seule page, et imprime un QR code que tu peux rediriger si quelque chose change.",
      "benefits": [
        {
          "title": "Des billets sur ton propre paiement",
          "text": "Les cartes produit envoient vers la billetterie que tu utilises déjà ; Bitlink ne prélève aucune commission."
        },
        {
          "title": "Une affiche qui ne périme jamais",
          "text": "Le QR pointe vers un lien court : tu peux changer la destination après l’impression."
        },
        {
          "title": "Des liens qui apparaissent à l’heure",
          "text": "Programme un lien pour qu’il s’affiche le jour de l’ouverture de la billetterie, ou masque-le après l’événement."
        },
        {
          "title": "Sache ce qui marche",
          "text": "Les clics et les sources par lien te disent si l’affiche, Instagram ou WhatsApp vend le plus."
        }
      ],
      "steps": [
        "Crée ta page et ajoute billets, programme, plan et contact.",
        "Crée un lien court pour chaque canal : affiche, Instagram, WhatsApp, flyers.",
        "Télécharge le QR en SVG pour l’impression.",
        "Consulte les statistiques et mets à jour la destination si le plan change."
      ],
      "faqs": [
        {
          "q": "Bitlink vend-il les billets ?",
          "a": "Non. Il renvoie vers la plateforme où tu les vends ; Bitlink ne traite aucun paiement."
        },
        {
          "q": "Puis-je changer le QR après l’impression ?",
          "a": "Oui, si le QR pointe vers un lien court ou une page Bitlink : change la destination et le code imprimé continue de fonctionner."
        },
        {
          "q": "Puis-je masquer un lien après l’événement ?",
          "a": "Tu peux programmer des liens pour qu’ils apparaissent et disparaissent."
        }
      ],
      "guides": [
        { "slug": "lien-en-bio-whatsapp-business", "label": "Lien en bio pour WhatsApp Business" },
        { "slug": "creer-un-lien-whatsapp", "label": "Créer un lien WhatsApp" }
      ]
    },
    id: {
      "slug": "acara",
      "nav": "Acara dan tiket",
      "title": "Link di bio dan kode QR untuk acara dan tiket, gratis | Bitlink",
      "description": "Satu halaman untuk acara kamu: tiket, jadwal, peta, dan WhatsApp, plus kode QR yang bisa diubah untuk poster. Gratis, dengan statistik pindaian dan klik.",
      "h1": "Satu link dan satu QR untuk seluruh acara kamu",
      "lead": "Satukan tiket, jadwal, lokasi, dan kontak di satu halaman, lalu cetak kode QR yang tujuannya bisa diganti kalau ada perubahan.",
      "benefits": [
        {
          "title": "Tiket di checkout milikmu",
          "text": "Kartu produk mengarah ke platform penjualan tiket yang sudah kamu pakai; Bitlink tidak mengambil komisi."
        },
        {
          "title": "Poster yang tidak kedaluwarsa",
          "text": "QR mengarah ke link pendek, jadi tujuannya bisa diubah setelah dicetak."
        },
        {
          "title": "Link yang muncul tepat waktu",
          "text": "Jadwalkan link untuk hari penjualan dibuka, atau sembunyikan setelah acara selesai."
        },
        {
          "title": "Ketahui apa yang berhasil",
          "text": "Klik dan sumber per link menunjukkan apakah poster, Instagram, atau WhatsApp yang paling banyak menjual."
        }
      ],
      "steps": [
        "Buat halaman kamu dan tambahkan tiket, jadwal, peta, dan kontak.",
        "Buat satu link pendek per kanal: poster, Instagram, WhatsApp, brosur.",
        "Unduh QR dalam format SVG untuk dicetak.",
        "Pantau statistik dan ubah tujuan jika rencana berubah."
      ],
      "faqs": [
        {
          "q": "Apakah Bitlink menjual tiket?",
          "a": "Tidak. Bitlink mengarahkan ke platform tempat kamu menjual; Bitlink tidak memproses pembayaran."
        },
        {
          "q": "Bisakah QR diubah setelah dicetak?",
          "a": "Bisa, kalau QR mengarah ke link pendek atau halaman Bitlink: kamu mengganti tujuannya dan kode yang dicetak tetap berfungsi."
        },
        {
          "q": "Bisakah saya menyembunyikan link setelah acara?",
          "a": "Kamu bisa menjadwalkan kapan link muncul dan menghilang."
        }
      ],
      "guides": []
    }
  },
  print: {
    en: {
      slug: "print",
      nav: "Print and packaging",
      title: "QR codes and short links for flyers, posters and packaging | Bitlink",
      description: "Print an editable QR code on flyers, posters, menus or packaging and see how many people scan it. SVG for print, free, no plans.",
      "h1": "Print once, update whenever you need",
      lead: "Connect paper and screen: a QR that points to a short link you can change, with scan stats and country and device data.",
      benefits: [
        {
          title: "SVG for print",
          text: "Download the code as SVG so it stays sharp at any size."
        },
        {
          title: "Change it after printing",
          text: "Edit the destination of the short link and every printed code follows."
        },
        {
          title: "Different link per piece",
          text: "One short link per flyer, poster or box tells you which one works."
        },
        {
          title: "Rules by device or country",
          text: "Send phones to the app store and desktops to the site, or route by country."
        }
      ],
      steps: [
        "Create a short link with a name that identifies the piece, such as flyer-march.",
        "Open QR codes, pick colors with strong contrast and download the SVG.",
        "Test the printed proof with two phones before the full run.",
        "Read the stats and change the destination when the campaign ends."
      ],
      faqs: [
        {
          q: "Do printed QR codes expire?",
          a: "Not by plan: Bitlink has no paid plans. The code works while the short link exists."
        },
        {
          q: "How big should the QR be?",
          a: "Big enough to scan comfortably from the distance people will be at. Test a proof before printing."
        },
        {
          q: "Can I track which flyer was scanned?",
          a: "Create one short link per flyer or location and compare their clicks."
        }
      ],
      guides: [
        {
          slug: "editable-dynamic-qr-code",
          label: "Editable QR codes"
        },
        {
          slug: "how-to-track-clicks-on-a-short-link",
          label: "Track clicks on a short link"
        }
      ]
    },
    es: {
      slug: "impresos",
      nav: "Impresos y packaging",
      title: "Códigos QR y links cortos para volantes, afiches y packaging | Bitlink",
      description: "Imprime un QR editable en volantes, afiches, cartas o packaging y mira cuántas personas lo escanean. SVG para imprenta, gratis y sin planes.",
      "h1": "Imprime una vez y actualiza cuando lo necesites",
      lead: "Conecta el papel con la pantalla: un QR que apunta a un link corto que puedes cambiar, con estadísticas de escaneos, países y dispositivos.",
      benefits: [
        {
          title: "SVG para imprenta",
          text: "Descarga el código en SVG para que se vea nítido a cualquier tamaño."
        },
        {
          title: "Cámbialo después de imprimir",
          text: "Edita el destino del link corto y todos los códigos impresos lo siguen."
        },
        {
          title: "Un link distinto por pieza",
          text: "Un link corto por volante, afiche o caja te dice cuál funciona."
        },
        {
          title: "Reglas por dispositivo o país",
          text: "Envía los teléfonos a la tienda de apps y los computadores al sitio, o enruta por país."
        }
      ],
      steps: [
        "Crea un link corto con un nombre que identifique la pieza, como volante-marzo.",
        "Abre Códigos QR, elige colores con buen contraste y descarga el SVG.",
        "Prueba la prueba impresa con dos teléfonos antes de la tirada completa.",
        "Lee las estadísticas y cambia el destino cuando termine la campaña."
      ],
      faqs: [
        {
          q: "¿Los QR impresos vencen?",
          a: "No por plan: Bitlink no tiene planes pagos. El código funciona mientras exista el link corto."
        },
        {
          q: "¿De qué tamaño debe ser el QR?",
          a: "Lo bastante grande para escanearlo cómodamente a la distancia habitual. Prueba una muestra antes de imprimir."
        },
        {
          q: "¿Puedo saber qué volante se escaneó?",
          a: "Crea un link corto por volante o ubicación y compara sus clics."
        }
      ],
      guides: [
        {
          slug: "codigo-qr-editable",
          label: "Códigos QR editables"
        },
        {
          slug: "como-ver-cuantos-clics-tiene-un-link-corto",
          label: "Ver cuántos clics tiene un link corto"
        }
      ]
    },
    pt: {
      slug: "impressos",
      nav: "Impressos e embalagens",
      title: "QR codes e links curtos para panfletos, cartazes e embalagens | Bitlink",
      description: "Imprima um QR code editável em panfletos, cartazes, cardápios ou embalagens e veja quantas pessoas escaneiam. SVG para gráfica, grátis e sem planos.",
      "h1": "Imprima uma vez e atualize quando precisar",
      lead: "Conecte o papel à tela: um QR que aponta para um link curto que você pode mudar, com estatísticas de leituras, países e dispositivos.",
      benefits: [
        {
          title: "SVG para gráfica",
          text: "Baixe o código em SVG para ficar nítido em qualquer tamanho."
        },
        {
          title: "Mude depois de imprimir",
          text: "Edite o destino do link curto e todos os códigos impressos acompanham."
        },
        {
          title: "Um link diferente por peça",
          text: "Um link curto por panfleto, cartaz ou caixa mostra qual funciona."
        },
        {
          title: "Regras por dispositivo ou país",
          text: "Envie celulares para a loja de apps e computadores para o site, ou direcione por país."
        }
      ],
      steps: [
        "Crie um link curto com um nome que identifique a peça, como panfleto-marco.",
        "Abra QR codes, escolha cores com bom contraste e baixe o SVG.",
        "Teste a prova impressa com dois celulares antes da tiragem completa.",
        "Veja as estatísticas e mude o destino quando a campanha acabar."
      ],
      faqs: [
        {
          q: "QR codes impressos expiram?",
          a: "Não por plano: o Bitlink não tem planos pagos. O código funciona enquanto o link curto existir."
        },
        {
          q: "Qual deve ser o tamanho do QR?",
          a: "Grande o bastante para escanear com conforto na distância usual. Teste uma prova antes de imprimir."
        },
        {
          q: "Dá para saber qual panfleto foi escaneado?",
          a: "Crie um link curto por panfleto ou local e compare os cliques."
        }
      ],
      guides: [
        {
          slug: "codigo-qr-editavel",
          label: "QR code editável"
        },
        {
          slug: "como-ver-quantos-cliques-tem-um-link-curto",
          label: "Ver quantos cliques tem um link curto"
        }
      ]
    },
    tr: {
      "slug": "baski",
      "nav": "Baskı ve ambalaj",
      "title": "Broşür, afiş ve ambalaj için QR kodları ve kısa linkler | Bitlink",
      "description": "Broşürlere, afişlere, menülere ya da ambalajlara değiştirilebilir bir QR kodu bas ve kaç kişinin taradığını gör. Baskı için SVG, ücretsiz, plan yok.",
      "h1": "Bir kez bas, istediğin zaman güncelle",
      "lead": "Kâğıdı ekrana bağla: değiştirebileceğin bir kısa linke işaret eden bir QR; tarama istatistikleri ve ülke ile cihaz verileriyle.",
      "benefits": [
        {
          "title": "Baskı için SVG",
          "text": "Kodu SVG olarak indir; her boyutta net kalsın."
        },
        {
          "title": "Baskıdan sonra değiştir",
          "text": "Kısa linkin hedefini düzenle; basılı tüm kodlar ona uyar."
        },
        {
          "title": "Her parça için farklı link",
          "text": "Her broşür, afiş veya kutu için bir kısa link, hangisinin işe yaradığını söyler."
        },
        {
          "title": "Cihaza veya ülkeye göre kurallar",
          "text": "Telefonları uygulama mağazasına, bilgisayarları siteye gönder ya da ülkeye göre yönlendir."
        }
      ],
      "steps": [
        "Parçayı tanımlayan bir adla bir kısa link oluştur, örneğin brosur-mart.",
        "QR kodları’nı aç, yüksek kontrastlı renkler seç ve SVG indir.",
        "Tüm baskıdan önce basılı provayı iki telefonla test et.",
        "İstatistikleri oku ve kampanya bittiğinde hedefi değiştir."
      ],
      "faqs": [
        {
          "q": "Basılı QR kodların süresi dolar mı?",
          "a": "Bir plan yüzünden değil: Bitlink’te ücretli plan yok. Kod, kısa link var olduğu sürece çalışır."
        },
        {
          "q": "QR ne kadar büyük olmalı?",
          "a": "İnsanların duracağı mesafeden rahatça taranacak kadar. Basmadan önce bir prova dene."
        },
        {
          "q": "Hangi broşürün tarandığını takip edebilir miyim?",
          "a": "Her broşür veya konum için bir kısa link oluştur ve tıklamalarını karşılaştır."
        }
      ],
      "guides": [{"slug": "restoranlar-icin-qr-menu", "label": "Restoranlar için QR menü"}, {"slug": "utm-parametreleri-nedir", "label": "UTM parametreleri nedir"}]
    },
    fr: {
      "slug": "impression",
      "nav": "Impression et emballages",
      "title": "QR codes et liens courts pour flyers, affiches et emballages | Bitlink",
      "description": "Imprime un QR code modifiable sur des flyers, affiches, menus ou emballages et vois combien de personnes le scannent. SVG pour l’impression, gratuit, sans abonnement.",
      "h1": "Imprime une fois, mets à jour quand tu veux",
      "lead": "Relie le papier et l’écran : un QR qui pointe vers un lien court que tu peux modifier, avec des statistiques de scan et des données par pays et appareil.",
      "benefits": [
        {
          "title": "SVG pour l’impression",
          "text": "Télécharge le code en SVG pour qu’il reste net à toutes les tailles."
        },
        {
          "title": "Modifiable après impression",
          "text": "Modifie la destination du lien court et tous les codes imprimés suivent."
        },
        {
          "title": "Un lien différent par support",
          "text": "Un lien court par flyer, affiche ou boîte te dit lequel fonctionne."
        },
        {
          "title": "Règles par appareil ou pays",
          "text": "Envoie les téléphones vers l’app store et les ordinateurs vers le site, ou route par pays."
        }
      ],
      "steps": [
        "Crée un lien court avec un nom qui identifie le support, par exemple flyer-mars.",
        "Ouvre QR codes, choisis des couleurs très contrastées et télécharge le SVG.",
        "Teste l’épreuve imprimée avec deux téléphones avant le tirage complet.",
        "Lis les statistiques et change la destination quand la campagne se termine."
      ],
      "faqs": [
        {
          "q": "Les QR codes imprimés expirent-ils ?",
          "a": "Pas à cause d’une offre : Bitlink n’a pas d’offres payantes. Le code fonctionne tant que le lien court existe."
        },
        {
          "q": "Quelle taille doit faire le QR ?",
          "a": "Assez grand pour être scanné confortablement à la distance habituelle. Teste une épreuve avant d’imprimer."
        },
        {
          "q": "Puis-je savoir quel flyer a été scanné ?",
          "a": "Crée un lien court par flyer ou par lieu et compare leurs clics."
        }
      ],
      "guides": []
    },
    id: {
      "slug": "cetak",
      "nav": "Cetak dan kemasan",
      "title": "Kode QR dan link pendek untuk brosur, poster, dan kemasan | Bitlink",
      "description": "Cetak kode QR yang bisa diubah di brosur, poster, menu, atau kemasan dan lihat berapa orang yang memindainya. SVG untuk percetakan, gratis dan tanpa paket berbayar.",
      "h1": "Cetak sekali, perbarui kapan pun perlu",
      "lead": "Hubungkan kertas ke layar: QR yang mengarah ke link pendek yang bisa kamu ubah, dengan statistik pindaian, negara, dan perangkat.",
      "benefits": [
        {
          "title": "SVG untuk percetakan",
          "text": "Unduh kode dalam SVG agar tetap tajam di ukuran berapa pun."
        },
        {
          "title": "Ubah setelah dicetak",
          "text": "Edit tujuan link pendek dan semua kode yang sudah dicetak ikut berubah."
        },
        {
          "title": "Satu link berbeda per materi",
          "text": "Satu link pendek per brosur, poster, atau kemasan menunjukkan mana yang berhasil."
        },
        {
          "title": "Aturan per perangkat atau negara",
          "text": "Arahkan ponsel ke toko aplikasi dan komputer ke situs web, atau arahkan per negara."
        }
      ],
      "steps": [
        "Buat link pendek dengan nama yang mengenali materinya, misalnya brosur-maret.",
        "Buka kode QR, pilih warna dengan kontras yang baik, lalu unduh SVG.",
        "Uji hasil cetak percobaan dengan dua ponsel sebelum cetak penuh.",
        "Lihat statistik dan ubah tujuan saat kampanye selesai."
      ],
      "faqs": [
        {
          "q": "Apakah kode QR yang dicetak bisa kedaluwarsa?",
          "a": "Tidak karena paket: Bitlink tidak punya paket berbayar. Kode berfungsi selama link pendeknya ada."
        },
        {
          "q": "Seberapa besar ukuran QR?",
          "a": "Cukup besar agar mudah dipindai dari jarak biasa. Uji cetak percobaan sebelum mencetak semuanya."
        },
        {
          "q": "Bisakah saya tahu brosur mana yang dipindai?",
          "a": "Buat satu link pendek per brosur atau lokasi dan bandingkan kliknya."
        }
      ],
      "guides": []
    }
  }
};

const BASE: Record<SiteLang, string> = { en: "/solutions", es: "/es/soluciones", pt: "/pt/solucoes", id: "/id/solusi", fr: "/fr/solutions", tr: "/tr/cozumler" };

export function solutionPath(id: SolutionId, lang: SiteLang): string {
  return `${BASE[lang]}/${SOLUTIONS[id][lang].slug}`;
}

export function solutionBySlug(slug: string, lang: SiteLang): SolutionId | undefined {
  return SOLUTION_IDS.find((id) => SOLUTIONS[id][lang].slug === slug);
}
