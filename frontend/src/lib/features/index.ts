import type { SiteLang } from "@/lib/i18n/site";
import type { Solution } from "@/lib/solutions";

/** Feature landings (/features/{slug}, /es/funciones/{slug}, /pt/funcionalidades/{slug}). */
export type FeatureId = "qr-codes" | "analytics" | "custom-domain" | "music-smart-link";

export const FEATURE_IDS: FeatureId[] = ["qr-codes", "analytics", "custom-domain", "music-smart-link"];

export const FEATURES: Record<FeatureId, Record<SiteLang, Solution>> = {
  "qr-codes": {
    en: {
      slug: "qr-codes",
      nav: "QR codes",
      title: "Dynamic QR codes for your short links, free | Bitlink",
      description: "Turn any Bitlink short link into a QR code you can redirect later. PNG or SVG, your colors, scan stats included. Free.",
      "h1": "QR codes that survive a change of plans",
      lead: "Each code points to a short link, so you can change the destination after printing and see how many people used it.",
      benefits: [
        {
          title: "Editable destination",
          text: "Change where the short link goes; the printed code stays the same."
        },
        {
          title: "PNG and SVG",
          text: "SVG for print at any size, PNG for screens."
        },
        {
          title: "Your colors and photo",
          text: "Pick colors and add your profile photo in the center (PNG)."
        },
        {
          title: "Stats",
          text: "Clicks by day, country, device and source."
        }
      ],
      steps: [
        "Create a short link in your dashboard.",
        "Open QR codes and select the link.",
        "Choose colors and download PNG or SVG.",
        "Edit the destination whenever you need to."
      ],
      faqs: [
        {
          q: "Do the codes expire?",
          a: "Codes for links in your account don't expire because of a plan: there are no paid plans."
        },
        {
          q: "What is the difference with the free QR generator?",
          a: "The generator makes a static code that holds the address itself. The one from your dashboard goes through a short link, so it can be edited and measured."
        }
      ],
      guides: [
        {
          slug: "editable-dynamic-qr-code",
          label: "Editable QR codes"
        }
      ]
    },
    es: {
      slug: "codigos-qr",
      nav: "Códigos QR",
      title: "Códigos QR dinámicos para tus links cortos, gratis | Bitlink",
      description: "Convierte cualquier link corto de Bitlink en un QR que puedes redirigir después. PNG o SVG, tus colores y estadísticas. Gratis.",
      "h1": "Códigos QR que aguantan un cambio de planes",
      lead: "Cada código apunta a un link corto: puedes cambiar el destino después de imprimirlo y ver cuánta gente lo usó.",
      benefits: [
        {
          title: "Destino editable",
          text: "Cambia a dónde va el link corto; el código impreso sigue igual."
        },
        {
          title: "PNG y SVG",
          text: "SVG para imprimir a cualquier tamaño, PNG para pantallas."
        },
        {
          title: "Tus colores y tu foto",
          text: "Elige colores y pon tu foto de perfil al centro (PNG)."
        },
        {
          title: "Estadísticas",
          text: "Clics por día, país, dispositivo y origen."
        }
      ],
      steps: [
        "Crea un link corto en tu panel.",
        "Abre Códigos QR y elige el link.",
        "Elige colores y descarga en PNG o SVG.",
        "Edita el destino cuando lo necesites."
      ],
      faqs: [
        {
          q: "¿Los códigos vencen?",
          a: "Los códigos de links de tu cuenta no vencen por ningún plan: no hay planes pagos."
        },
        {
          q: "¿En qué se diferencia del generador de QR gratis?",
          a: "El generador crea un código estático que guarda la dirección. El de tu panel pasa por un link corto, así que se puede editar y medir."
        }
      ],
      guides: [
        {
          slug: "codigo-qr-editable",
          label: "Códigos QR editables"
        }
      ]
    },
    pt: {
      slug: "qr-codes",
      nav: "QR codes",
      title: "QR codes dinâmicos para os seus links curtos, grátis | Bitlink",
      description: "Transforme qualquer link curto do Bitlink num QR code que dá para redirecionar depois. PNG ou SVG, suas cores e estatísticas. Grátis.",
      "h1": "QR codes que aguentam uma mudança de planos",
      lead: "Cada código aponta para um link curto: você troca o destino depois de imprimir e vê quantas pessoas usaram.",
      benefits: [
        {
          title: "Destino editável",
          text: "Mude para onde o link curto vai; o código impresso continua o mesmo."
        },
        {
          title: "PNG e SVG",
          text: "SVG para imprimir em qualquer tamanho, PNG para telas."
        },
        {
          title: "Suas cores e sua foto",
          text: "Escolha as cores e coloque a foto de perfil no centro (PNG)."
        },
        {
          title: "Estatísticas",
          text: "Cliques por dia, país, dispositivo e origem."
        }
      ],
      steps: [
        "Crie um link curto no painel.",
        "Abra QR codes e escolha o link.",
        "Escolha as cores e baixe em PNG ou SVG.",
        "Edite o destino quando precisar."
      ],
      faqs: [
        {
          q: "Os códigos expiram?",
          a: "Os códigos de links da sua conta não expiram por causa de plano: não há planos pagos."
        },
        {
          q: "Qual a diferença para o gerador de QR grátis?",
          a: "O gerador cria um código estático que guarda o endereço. O do painel passa por um link curto, então dá para editar e medir."
        }
      ],
      guides: [
        {
          slug: "codigo-qr-editavel",
          label: "QR code editável"
        }
      ]
    },
    tr: {
      "slug": "qr-kodlari",
      "nav": "QR kodları",
      "title": "Kısa linklerin için dinamik QR kodları, ücretsiz | Bitlink",
      "description": "Herhangi bir Bitlink kısa linkini sonradan yönlendirebileceğin bir QR koda çevir. PNG veya SVG, kendi renklerin, tarama istatistikleri dahil. Ücretsiz.",
      "h1": "Plan değişikliğinden sağ çıkan QR kodlar",
      "lead": "Her kod bir kısa linke işaret eder; böylece baskıdan sonra hedefi değiştirebilir ve kaç kişinin kullandığını görebilirsin.",
      "benefits": [
        {
          "title": "Değiştirilebilir hedef",
          "text": "Kısa linkin gittiği yeri değiştir; basılı kod aynı kalır."
        },
        {
          "title": "PNG ve SVG",
          "text": "Her boyutta baskı için SVG, ekranlar için PNG."
        },
        {
          "title": "Renklerin ve fotoğrafın",
          "text": "Renkleri seç ve ortaya profil fotoğrafını ekle (PNG)."
        },
        {
          "title": "İstatistikler",
          "text": "Güne, ülkeye, cihaza ve kaynağa göre tıklamalar."
        }
      ],
      "steps": [
        "Panelinde bir kısa link oluştur.",
        "QR kodları’nı aç ve linki seç.",
        "Renkleri seç, PNG veya SVG indir.",
        "Gerektiğinde hedefi düzenle."
      ],
      "faqs": [
        {
          "q": "Kodların süresi dolar mı?",
          "a": "Hesabındaki linklerin kodları bir plan yüzünden sona ermez: ücretli plan yok."
        },
        {
          "q": "Ücretsiz QR oluşturucudan farkı nedir?",
          "a": "Oluşturucu, adresin kendisini taşıyan statik bir kod üretir. Panelindeki kod bir kısa linkten geçer; bu yüzden düzenlenebilir ve ölçülebilir."
        }
      ],
      "guides": [{"slug": "restoranlar-icin-qr-menu", "label": "Restoranlar için QR menü"}, {"slug": "bio-linki-nedir", "label": "Bio linki nedir"}]
    },
    fr: {
      "slug": "qr-codes",
      "nav": "QR codes",
      "title": "QR codes dynamiques pour tes liens courts, gratuits | Bitlink",
      "description": "Transforme n’importe quel lien court Bitlink en QR code que tu pourras rediriger plus tard. PNG ou SVG, tes couleurs, statistiques de scan incluses. Gratuit.",
      "h1": "Des QR codes qui survivent à un changement de plan",
      "lead": "Chaque code pointe vers un lien court : tu peux changer la destination après l’impression et voir combien de personnes l’ont utilisé.",
      "benefits": [
        {
          "title": "Destination modifiable",
          "text": "Change la destination du lien court ; le code imprimé reste le même."
        },
        {
          "title": "PNG et SVG",
          "text": "SVG pour l’impression à toutes les tailles, PNG pour les écrans."
        },
        {
          "title": "Tes couleurs et ta photo",
          "text": "Choisis les couleurs et ajoute ta photo de profil au centre (PNG)."
        },
        {
          "title": "Statistiques",
          "text": "Clics par jour, pays, appareil et source."
        }
      ],
      "steps": [
        "Crée un lien court dans ton tableau de bord.",
        "Ouvre QR codes et sélectionne le lien.",
        "Choisis les couleurs et télécharge le PNG ou le SVG.",
        "Modifie la destination quand tu en as besoin."
      ],
      "faqs": [
        {
          "q": "Les codes expirent-ils ?",
          "a": "Les codes des liens de ton compte n’expirent pas à cause d’une offre : il n’y a pas d’offres payantes."
        },
        {
          "q": "Quelle différence avec le générateur de QR code gratuit ?",
          "a": "Le générateur crée un code statique qui contient l’adresse elle-même. Celui de ton tableau de bord passe par un lien court : il peut donc être modifié et mesuré."
        }
      ],
      "guides": []
    },
    id: {
      "slug": "kode-qr",
      "nav": "Kode QR",
      "title": "Kode QR dinamis untuk link pendek kamu, gratis | Bitlink",
      "description": "Ubah link pendek Bitlink mana pun menjadi kode QR yang tujuannya bisa diganti nanti. PNG atau SVG, warna kamu, dan statistik. Gratis.",
      "h1": "Kode QR yang tetap jalan meski rencana berubah",
      "lead": "Setiap kode mengarah ke link pendek: kamu bisa mengganti tujuan setelah dicetak dan melihat berapa orang yang memakainya.",
      "benefits": [
        {
          "title": "Tujuan bisa diubah",
          "text": "Ganti ke mana link pendek mengarah; kode yang dicetak tetap sama."
        },
        {
          "title": "PNG dan SVG",
          "text": "SVG untuk dicetak di ukuran berapa pun, PNG untuk layar."
        },
        {
          "title": "Warna dan fotomu",
          "text": "Pilih warna dan pasang foto profil di tengah (PNG)."
        },
        {
          "title": "Statistik",
          "text": "Klik per hari, negara, perangkat, dan sumber."
        }
      ],
      "steps": [
        "Buat link pendek di dasbor.",
        "Buka Kode QR dan pilih link-nya.",
        "Pilih warna lalu unduh dalam PNG atau SVG.",
        "Ubah tujuannya kapan pun diperlukan."
      ],
      "faqs": [
        {
          "q": "Apakah kodenya bisa kedaluwarsa?",
          "a": "Kode dari link di akun kamu tidak kedaluwarsa karena paket: tidak ada paket berbayar."
        },
        {
          "q": "Apa bedanya dengan generator QR gratis?",
          "a": "Generator membuat kode statis yang menyimpan alamatnya langsung. Kode dari dasbor melewati link pendek, jadi bisa diubah dan diukur."
        }
      ],
      "guides": []
    }
  },
  analytics: {
    en: {
      slug: "analytics",
      nav: "Analytics",
      title: "Free link and bio page analytics with CSV export | Bitlink",
      description: "See views, clicks, countries, devices and sources for your page and short links. Export to CSV. Free, with no paid tier.",
      "h1": "Know which link earns the click",
      lead: "Page views and clicks for your profile, plus a breakdown for every short link.",
      benefits: [
        {
          title: "Views and clicks",
          text: "Compare how many people arrive with how many click."
        },
        {
          title: "Where they come from",
          text: "Referrers, countries and devices."
        },
        {
          title: "Per release platform",
          text: "See whether fans pick Spotify, Apple Music, YouTube Music or Deezer."
        },
        {
          title: "CSV export",
          text: "Take link clicks and subscribers to a spreadsheet."
        }
      ],
      steps: [
        "Publish your page or create a short link.",
        "Share it with a different short link per channel.",
        "Open the dashboard and pick a date range.",
        "Move your best link up and export the report."
      ],
      faqs: [
        {
          q: "Are advanced stats paid?",
          a: "No. Bitlink has no paid plans."
        },
        {
          q: "Can I use Google Analytics or Meta Pixel too?",
          a: "Yes, you can add them to your page."
        }
      ],
      guides: [
        {
          slug: "link-in-bio-analytics",
          label: "Link in bio analytics"
        },
        {
          slug: "what-are-utm-parameters",
          label: "What are UTM parameters"
        }
      ]
    },
    es: {
      slug: "estadisticas",
      nav: "Estadísticas",
      title: "Estadísticas gratis de tus links y tu bio, con CSV | Bitlink",
      description: "Mira visitas, clics, países, dispositivos y orígenes de tu página y tus links cortos. Exporta a CSV. Gratis, sin planes.",
      "h1": "Descubre qué link se lleva el clic",
      lead: "Visitas y clics de tu perfil, más el detalle de cada link corto.",
      benefits: [
        {
          title: "Visitas y clics",
          text: "Compara cuánta gente llega con cuánta hace clic."
        },
        {
          title: "De dónde vienen",
          text: "Orígenes, países y dispositivos."
        },
        {
          title: "Por plataforma de música",
          text: "Mira si tus fans eligen Spotify, Apple Music, YouTube Music o Deezer."
        },
        {
          title: "Exportar CSV",
          text: "Lleva los clics y suscriptores a una planilla."
        }
      ],
      steps: [
        "Publica tu página o crea un link corto.",
        "Compártelo con un link corto distinto por canal.",
        "Abre el panel y elige un rango de fechas.",
        "Sube tu mejor link y exporta el reporte."
      ],
      faqs: [
        {
          q: "¿Las estadísticas avanzadas se pagan?",
          a: "No. Bitlink no tiene planes pagos."
        },
        {
          q: "¿Puedo usar también Google Analytics o Meta Pixel?",
          a: "Sí, puedes agregarlos a tu página."
        }
      ],
      guides: [
        {
          slug: "metricas-link-en-bio",
          label: "Métricas de tu link en bio"
        },
        {
          slug: "que-son-los-parametros-utm",
          label: "Qué son los parámetros UTM"
        }
      ]
    },
    pt: {
      slug: "estatisticas",
      nav: "Estatísticas",
      title: "Estatísticas grátis dos seus links e bio, com CSV | Bitlink",
      description: "Veja visitas, cliques, países, dispositivos e origens da sua página e dos links curtos. Exporte em CSV. Grátis, sem planos.",
      "h1": "Descubra qual link ganha o clique",
      lead: "Visitas e cliques do seu perfil, mais o detalhe de cada link curto.",
      benefits: [
        {
          title: "Visitas e cliques",
          text: "Compare quantas pessoas chegam com quantas clicam."
        },
        {
          title: "De onde vêm",
          text: "Origens, países e dispositivos."
        },
        {
          title: "Por plataforma de música",
          text: "Veja se os fãs escolhem Spotify, Apple Music, YouTube Music ou Deezer."
        },
        {
          title: "Exportar CSV",
          text: "Leve cliques e inscritos para uma planilha."
        }
      ],
      steps: [
        "Publique a página ou crie um link curto.",
        "Divulgue um link curto diferente por canal.",
        "Abra o painel e escolha o período.",
        "Suba o melhor link e exporte o relatório."
      ],
      faqs: [
        {
          q: "Estatísticas avançadas são pagas?",
          a: "Não. O Bitlink não tem planos pagos."
        },
        {
          q: "Posso usar Google Analytics ou Meta Pixel também?",
          a: "Sim, dá para adicionar à sua página."
        }
      ],
      guides: [
        {
          slug: "metricas-link-na-bio",
          label: "Métricas do link na bio"
        },
        {
          slug: "o-que-sao-parametros-utm",
          label: "O que são parâmetros UTM"
        }
      ]
    },
    tr: {
      "slug": "istatistikler",
      "nav": "İstatistikler",
      "title": "CSV dışa aktarmalı ücretsiz link ve bio sayfası istatistikleri | Bitlink",
      "description": "Sayfanın ve kısa linklerinin görüntülenmelerini, tıklamalarını, ülkelerini, cihazlarını ve kaynaklarını gör. CSV’ye aktar. Ücretsiz, ücretli plan yok.",
      "h1": "Hangi linkin tıklandığını bil",
      "lead": "Profilin için sayfa görüntülenmeleri ve tıklamalar, ayrıca her kısa link için ayrıntılı döküm.",
      "benefits": [
        {
          "title": "Görüntülenme ve tıklama",
          "text": "Gelenlerin sayısını tıklayanların sayısıyla karşılaştır."
        },
        {
          "title": "Nereden geliyorlar",
          "text": "Yönlendiren kaynaklar, ülkeler ve cihazlar."
        },
        {
          "title": "Yayın platformuna göre",
          "text": "Hayranlarının Spotify, Apple Music, YouTube Music veya Deezer’dan hangisini seçtiğini gör."
        },
        {
          "title": "CSV dışa aktarma",
          "text": "Link tıklamalarını ve aboneleri bir tabloya aktar."
        }
      ],
      "steps": [
        "Sayfanı yayınla veya bir kısa link oluştur.",
        "Her kanal için farklı bir kısa linkle paylaş.",
        "Paneli aç ve bir tarih aralığı seç.",
        "En iyi linkini yukarı taşı ve raporu dışa aktar."
      ],
      "faqs": [
        {
          "q": "Gelişmiş istatistikler ücretli mi?",
          "a": "Hayır. Bitlink’te ücretli plan yok."
        },
        {
          "q": "Google Analytics veya Meta Pixel de kullanabilir miyim?",
          "a": "Evet, sayfana ekleyebilirsin."
        }
      ],
      "guides": [{"slug": "utm-parametreleri-nedir", "label": "UTM parametreleri nedir"}, {"slug": "bio-linki-nedir", "label": "Bio linki nedir"}]
    },
    fr: {
      "slug": "statistiques",
      "nav": "Statistiques",
      "title": "Statistiques gratuites de liens et de page de bio avec export CSV | Bitlink",
      "description": "Vois les vues, clics, pays, appareils et sources de ta page et de tes liens courts. Export en CSV. Gratuit, sans offre payante.",
      "h1": "Sache quel lien mérite le clic",
      "lead": "Les vues et les clics de ton profil, avec le détail de chaque lien court.",
      "benefits": [
        {
          "title": "Vues et clics",
          "text": "Compare le nombre de personnes qui arrivent avec le nombre de celles qui cliquent."
        },
        {
          "title": "D’où ils viennent",
          "text": "Sources de trafic, pays et appareils."
        },
        {
          "title": "Par plateforme de sortie",
          "text": "Vois si tes fans choisissent Spotify, Apple Music, YouTube Music ou Deezer."
        },
        {
          "title": "Export CSV",
          "text": "Emporte les clics et les abonnés dans un tableur."
        }
      ],
      "steps": [
        "Publie ta page ou crée un lien court.",
        "Partage-la avec un lien court différent par canal.",
        "Ouvre le tableau de bord et choisis une période.",
        "Remonte ton meilleur lien et exporte le rapport."
      ],
      "faqs": [
        {
          "q": "Les statistiques avancées sont-elles payantes ?",
          "a": "Non. Bitlink n’a pas d’offres payantes."
        },
        {
          "q": "Puis-je aussi utiliser Google Analytics ou Meta Pixel ?",
          "a": "Oui, tu peux les ajouter à ta page."
        }
      ],
      "guides": [
        { "slug": "parametres-utm-definition-et-exemples", "label": "Les paramètres UTM expliqués" }
      ]
    },
    id: {
      "slug": "statistik",
      "nav": "Statistik",
      "title": "Statistik gratis untuk link dan bio kamu, dengan CSV | Bitlink",
      "description": "Lihat kunjungan, klik, negara, perangkat, dan sumber dari halaman dan link pendek kamu. Ekspor ke CSV. Gratis, tanpa paket berbayar.",
      "h1": "Temukan link mana yang paling banyak diklik",
      "lead": "Kunjungan dan klik profil kamu, plus detail setiap link pendek.",
      "benefits": [
        {
          "title": "Kunjungan dan klik",
          "text": "Bandingkan berapa orang yang datang dengan berapa yang mengklik."
        },
        {
          "title": "Dari mana mereka datang",
          "text": "Sumber, negara, dan perangkat."
        },
        {
          "title": "Per platform musik",
          "text": "Lihat apakah penggemar memilih Spotify, Apple Music, YouTube Music, atau Deezer."
        },
        {
          "title": "Ekspor CSV",
          "text": "Bawa data klik dan pelanggan ke spreadsheet."
        }
      ],
      "steps": [
        "Terbitkan halaman atau buat link pendek.",
        "Sebarkan link pendek yang berbeda untuk setiap kanal.",
        "Buka dasbor dan pilih periodenya.",
        "Naikkan link terbaik dan ekspor laporannya."
      ],
      "faqs": [
        {
          "q": "Apakah statistik lanjutan berbayar?",
          "a": "Tidak. Bitlink tidak punya paket berbayar."
        },
        {
          "q": "Bisakah saya juga memakai Google Analytics atau Meta Pixel?",
          "a": "Bisa, keduanya dapat ditambahkan ke halaman kamu."
        }
      ],
      "guides": [{"slug": "apa-itu-parameter-utm", "label": "Apa itu parameter UTM"}]
    }
  },
  "custom-domain": {
    en: {
      slug: "custom-domain",
      nav: "Custom domain",
      title: "Link in bio on your own domain, free | Bitlink",
      description: "Publish your Bitlink page at links.yourbrand.com with a TXT and a CNAME record. Bitlink doesn't charge for it.",
      "h1": "Your page, on your own domain",
      lead: "Use a subdomain you already own so people see your brand in the address bar.",
      benefits: [
        {
          title: "Your brand",
          text: "links.yourbrand.com instead of a generic address."
        },
        {
          title: "Simple verification",
          text: "One TXT record proves ownership, one CNAME points the subdomain."
        },
        {
          title: "No extra fee",
          text: "Bitlink doesn't charge for it; you only pay for the domain at your registrar."
        },
        {
          title: "Stays yours",
          text: "The domain is yours even if you change tools."
        }
      ],
      steps: [
        "Enter the subdomain in Settings, Custom domain.",
        "Create the TXT record shown there.",
        "Create the CNAME and turn on HTTPS at your DNS or hosting provider.",
        "Click verify."
      ],
      faqs: [
        {
          q: "Do I get a domain from Bitlink?",
          a: "No. You bring a domain you already own."
        },
        {
          q: "Who sets up HTTPS?",
          a: "You enable the certificate at your DNS or hosting provider."
        },
        {
          q: "Does it apply to short links?",
          a: "The custom domain is for your profile page."
        }
      ],
      guides: [
        {
          slug: "connect-custom-domain-link-in-bio",
          label: "Connect a custom domain step by step"
        }
      ]
    },
    es: {
      slug: "dominio-propio",
      nav: "Dominio propio",
      title: "Link en bio con tu propio dominio, gratis | Bitlink",
      description: "Publica tu página de Bitlink en links.tumarca.com con un registro TXT y un CNAME. Bitlink no cobra por eso.",
      "h1": "Tu página, en tu propio dominio",
      lead: "Usa un subdominio que ya es tuyo para que la gente vea tu marca en la barra de direcciones.",
      benefits: [
        {
          title: "Tu marca",
          text: "links.tumarca.com en lugar de una dirección genérica."
        },
        {
          title: "Verificación simple",
          text: "Un TXT demuestra que es tuyo y un CNAME apunta el subdominio."
        },
        {
          title: "Sin costo extra",
          text: "Bitlink no cobra; solo pagas el dominio a tu registrador."
        },
        {
          title: "Sigue siendo tuyo",
          text: "El dominio es tuyo aunque cambies de herramienta."
        }
      ],
      steps: [
        "Escribe el subdominio en Ajustes, Dominio propio.",
        "Crea el registro TXT que se muestra.",
        "Crea el CNAME y activa HTTPS en tu proveedor de DNS o hosting.",
        "Haz clic en verificar."
      ],
      faqs: [
        {
          q: "¿Bitlink me da un dominio?",
          a: "No. Usas un dominio que ya tienes."
        },
        {
          q: "¿Quién configura el HTTPS?",
          a: "Activas el certificado en tu proveedor de DNS o hosting."
        },
        {
          q: "¿Sirve para los links cortos?",
          a: "El dominio propio es para tu página de perfil."
        }
      ],
      guides: [
        {
          slug: "conectar-dominio-propio",
          label: "Conectar tu dominio paso a paso"
        }
      ]
    },
    pt: {
      slug: "dominio-proprio",
      nav: "Domínio próprio",
      title: "Link na bio no seu próprio domínio, grátis | Bitlink",
      description: "Publique a sua página do Bitlink em links.suamarca.com com um registro TXT e um CNAME. O Bitlink não cobra por isso.",
      "h1": "Sua página, no seu domínio",
      lead: "Use um subdomínio que já é seu para a sua marca aparecer na barra de endereço.",
      benefits: [
        {
          title: "Sua marca",
          text: "links.suamarca.com no lugar de um endereço genérico."
        },
        {
          title: "Verificação simples",
          text: "Um TXT prova a propriedade e um CNAME aponta o subdomínio."
        },
        {
          title: "Sem taxa extra",
          text: "O Bitlink não cobra; você paga só o domínio no registrador."
        },
        {
          title: "Continua seu",
          text: "O domínio é seu mesmo se trocar de ferramenta."
        }
      ],
      steps: [
        "Informe o subdomínio em Configurações, Domínio próprio.",
        "Crie o registro TXT mostrado.",
        "Crie o CNAME e ative o HTTPS no provedor de DNS ou hospedagem.",
        "Clique em verificar."
      ],
      faqs: [
        {
          q: "O Bitlink me dá um domínio?",
          a: "Não. Você usa um domínio que já tem."
        },
        {
          q: "Quem configura o HTTPS?",
          a: "Você ativa o certificado no provedor de DNS ou hospedagem."
        },
        {
          q: "Vale para links curtos?",
          a: "O domínio próprio é para a página de perfil."
        }
      ],
      guides: [
        {
          slug: "conectar-dominio-proprio",
          label: "Conectar o domínio passo a passo"
        }
      ]
    },
    tr: {
      "slug": "ozel-alan-adi",
      "nav": "Özel alan adı",
      "title": "Kendi alan adında bio linki, ücretsiz | Bitlink",
      "description": "Bitlink sayfanı bir TXT ve bir CNAME kaydıyla linkler.markan.com adresinde yayınla. Bitlink bunun için ücret almaz.",
      "h1": "Sayfan, kendi alan adında",
      "lead": "Zaten sahip olduğun bir alt alan adını kullan; insanlar adres çubuğunda markanı görsün.",
      "benefits": [
        {
          "title": "Markan",
          "text": "Genel bir adres yerine linkler.markan.com."
        },
        {
          "title": "Basit doğrulama",
          "text": "Bir TXT kaydı sahipliği kanıtlar, bir CNAME alt alan adını yönlendirir."
        },
        {
          "title": "Ek ücret yok",
          "text": "Bitlink bunun için ücret almaz; yalnızca alan adı için kayıt kuruluşuna ödersin."
        },
        {
          "title": "Hep senin kalır",
          "text": "Araç değiştirsen bile alan adı senindir."
        }
      ],
      "steps": [
        "Ayarlar, Özel alan adı bölümüne alt alan adını gir.",
        "Orada gösterilen TXT kaydını oluştur.",
        "CNAME’i oluştur ve DNS ya da barındırma sağlayıcında HTTPS’i etkinleştir.",
        "Doğrula’ya tıkla."
      ],
      "faqs": [
        {
          "q": "Bitlink bana alan adı veriyor mu?",
          "a": "Hayır. Zaten sahip olduğun bir alan adını getirirsin."
        },
        {
          "q": "HTTPS’i kim kurar?",
          "a": "Sertifikayı DNS ya da barındırma sağlayıcında sen etkinleştirirsin."
        },
        {
          "q": "Kısa linkler için de geçerli mi?",
          "a": "Özel alan adı profil sayfan içindir."
        }
      ],
      "guides": [{"slug": "bio-linki-nedir", "label": "Bio linki nedir"}, {"slug": "instagram-biyografisine-birden-fazla-link-ekleme", "label": "Instagram’da birden fazla link"}]
    },
    fr: {
      "slug": "domaine-personnalise",
      "nav": "Domaine personnalisé",
      "title": "Lien en bio sur ton propre domaine, gratuit | Bitlink",
      "description": "Publie ta page Bitlink sur liens.tamarque.fr avec un enregistrement TXT et un CNAME. Bitlink ne facture rien pour ça.",
      "h1": "Ta page, sur ton propre domaine",
      "lead": "Utilise un sous-domaine que tu possèdes déjà pour que les gens voient ta marque dans la barre d’adresse.",
      "benefits": [
        {
          "title": "Ta marque",
          "text": "liens.tamarque.fr plutôt qu’une adresse générique."
        },
        {
          "title": "Vérification simple",
          "text": "Un enregistrement TXT prouve la propriété, un CNAME pointe le sous-domaine."
        },
        {
          "title": "Sans frais en plus",
          "text": "Bitlink ne facture rien ; tu ne paies que le domaine chez ton registrar."
        },
        {
          "title": "Il reste à toi",
          "text": "Le domaine t’appartient même si tu changes d’outil."
        }
      ],
      "steps": [
        "Saisis le sous-domaine dans Paramètres, Domaine personnalisé.",
        "Crée l’enregistrement TXT indiqué.",
        "Crée le CNAME et active le HTTPS chez ton fournisseur DNS ou d’hébergement.",
        "Clique sur vérifier."
      ],
      "faqs": [
        {
          "q": "Bitlink me fournit-il un domaine ?",
          "a": "Non. Tu apportes un domaine que tu possèdes déjà."
        },
        {
          "q": "Qui configure le HTTPS ?",
          "a": "Tu actives le certificat chez ton fournisseur DNS ou d’hébergement."
        },
        {
          "q": "Cela s’applique-t-il aux liens courts ?",
          "a": "Le domaine personnalisé est pour ta page de profil."
        }
      ],
      "guides": []
    },
    id: {
      "slug": "domain-sendiri",
      "nav": "Domain sendiri",
      "title": "Link di bio di domain kamu sendiri, gratis | Bitlink",
      "description": "Terbitkan halaman Bitlink kamu di links.merekkamu.com dengan record TXT dan CNAME. Bitlink tidak memungut biaya untuk ini.",
      "h1": "Halaman kamu, di domain kamu",
      "lead": "Pakai subdomain yang sudah kamu miliki agar merekmu tampil di bilah alamat.",
      "benefits": [
        {
          "title": "Merek kamu",
          "text": "links.merekkamu.com, bukan alamat generik."
        },
        {
          "title": "Verifikasi sederhana",
          "text": "Record TXT membuktikan kepemilikan dan CNAME mengarahkan subdomain."
        },
        {
          "title": "Tanpa biaya tambahan",
          "text": "Bitlink tidak memungut biaya; kamu hanya membayar domain di registrar."
        },
        {
          "title": "Tetap milikmu",
          "text": "Domain tetap milikmu meski kamu pindah alat."
        }
      ],
      "steps": [
        "Masukkan subdomain di Pengaturan, Domain sendiri.",
        "Buat record TXT yang ditampilkan.",
        "Buat CNAME dan aktifkan HTTPS di penyedia DNS atau hosting kamu.",
        "Klik verifikasi."
      ],
      "faqs": [
        {
          "q": "Apakah Bitlink memberi saya domain?",
          "a": "Tidak. Kamu memakai domain yang sudah kamu miliki."
        },
        {
          "q": "Siapa yang mengatur HTTPS?",
          "a": "Kamu mengaktifkan sertifikat di penyedia DNS atau hosting."
        },
        {
          "q": "Apakah berlaku untuk link pendek?",
          "a": "Domain sendiri berlaku untuk halaman profil."
        }
      ],
      "guides": []
    }
  },
  "music-smart-link": {
    en: {
      slug: "music-smart-link",
      nav: "Music smart link",
      title: "Music smart link with previews and clicks per platform | Bitlink",
      description: "One card for your release with Spotify, Apple Music, YouTube Music and Deezer, a 30-second preview and clicks per platform. Free.",
      "h1": "One release card, every platform",
      lead: "Add your song or album to your page and let each fan listen where they already are.",
      benefits: [
        {
          title: "Four platforms",
          text: "Spotify, Apple Music, YouTube Music and Deezer."
        },
        {
          title: "30-second preview",
          text: "Fans can listen before choosing."
        },
        {
          title: "Clicks per platform",
          text: "See which service your audience uses."
        },
        {
          title: "On your page",
          text: "Tickets, merch and videos sit next to the release."
        }
      ],
      steps: [
        "Create your page.",
        "Add a release card for your song or album.",
        "Check the platform links.",
        "Share your page and watch the clicks."
      ],
      faqs: [
        {
          q: "Is it free?",
          a: "Yes, with no paid plans."
        },
        {
          q: "Can I schedule it?",
          a: "You can schedule links so they appear on release day."
        }
      ],
      guides: [
        {
          slug: "free-music-smart-link",
          label: "Free music smart link"
        }
      ]
    },
    es: {
      slug: "smart-link-de-musica",
      nav: "Smart link de música",
      title: "Smart link de música con adelanto y clics por plataforma | Bitlink",
      description: "Una tarjeta para tu lanzamiento con Spotify, Apple Music, YouTube Music y Deezer, adelanto de 30 segundos y clics por plataforma. Gratis.",
      "h1": "Una tarjeta de lanzamiento, todas las plataformas",
      lead: "Agrega tu canción o álbum a tu página y que cada fan escuche donde ya está.",
      benefits: [
        {
          title: "Cuatro plataformas",
          text: "Spotify, Apple Music, YouTube Music y Deezer."
        },
        {
          title: "Adelanto de 30 segundos",
          text: "Tus fans escuchan antes de elegir."
        },
        {
          title: "Clics por plataforma",
          text: "Mira qué servicio usa tu público."
        },
        {
          title: "En tu página",
          text: "Entradas, merch y videos junto al lanzamiento."
        }
      ],
      steps: [
        "Crea tu página.",
        "Agrega una tarjeta de lanzamiento para tu canción o álbum.",
        "Revisa los links de cada plataforma.",
        "Comparte tu página y mira los clics."
      ],
      faqs: [
        {
          q: "¿Es gratis?",
          a: "Sí, sin planes pagos."
        },
        {
          q: "¿Puedo programarlo?",
          a: "Puedes programar links para que aparezcan el día del estreno."
        }
      ],
      guides: [
        {
          slug: "smart-link-musica-gratis",
          label: "Smart link de música gratis"
        }
      ]
    },
    pt: {
      slug: "smart-link-de-musica",
      nav: "Smart link de música",
      title: "Smart link de música com prévia e cliques por plataforma | Bitlink",
      description: "Um card do lançamento com Spotify, Apple Music, YouTube Music e Deezer, prévia de 30 segundos e cliques por plataforma. Grátis.",
      "h1": "Um card de lançamento, todas as plataformas",
      lead: "Coloque a música ou o álbum na sua página e deixe cada fã ouvir onde já está.",
      benefits: [
        {
          title: "Quatro plataformas",
          text: "Spotify, Apple Music, YouTube Music e Deezer."
        },
        {
          title: "Prévia de 30 segundos",
          text: "O fã ouve antes de escolher."
        },
        {
          title: "Cliques por plataforma",
          text: "Veja qual serviço o seu público usa."
        },
        {
          title: "Na sua página",
          text: "Ingressos, merch e vídeos junto do lançamento."
        }
      ],
      steps: [
        "Crie sua página.",
        "Adicione um card de lançamento da música ou do álbum.",
        "Confira os links de cada plataforma.",
        "Divulgue a página e acompanhe os cliques."
      ],
      faqs: [
        {
          q: "É grátis?",
          a: "Sim, sem planos pagos."
        },
        {
          q: "Posso programar?",
          a: "Você pode programar links para aparecerem no dia da estreia."
        }
      ],
      guides: [
        {
          slug: "smart-link-musica-gratis",
          label: "Smart link de música grátis"
        }
      ]
    },
    tr: {
      "slug": "muzik-smart-link",
      "nav": "Müzik smart link",
      "title": "Önizlemeli ve platform başına tıklamalı müzik smart link | Bitlink",
      "description": "Çıkışın için Spotify, Apple Music, YouTube Music ve Deezer’lı tek kart, 30 saniyelik önizleme ve platform başına tıklamalar. Ücretsiz.",
      "h1": "Tek çıkış kartı, her platform",
      "lead": "Şarkını ya da albümünü sayfana ekle; her hayranın zaten bulunduğu yerde dinlemesini sağla.",
      "benefits": [
        {
          "title": "Dört platform",
          "text": "Spotify, Apple Music, YouTube Music ve Deezer."
        },
        {
          "title": "30 saniyelik önizleme",
          "text": "Hayranlar seçmeden önce dinleyebilir."
        },
        {
          "title": "Platform başına tıklama",
          "text": "Kitlenin hangi servisi kullandığını gör."
        },
        {
          "title": "Sayfanda",
          "text": "Biletler, merch ve videolar çıkışın yanında durur."
        }
      ],
      "steps": [
        "Sayfanı oluştur.",
        "Şarkın veya albümün için bir çıkış kartı ekle.",
        "Platform linklerini kontrol et.",
        "Sayfanı paylaş ve tıklamaları izle."
      ],
      "faqs": [
        {
          "q": "Ücretsiz mi?",
          "a": "Evet, ücretli plan yok."
        },
        {
          "q": "Zamanlayabilir miyim?",
          "a": "Linkleri çıkış gününde görünecek şekilde zamanlayabilirsin."
        }
      ],
      "guides": [{"slug": "bio-linki-nedir", "label": "Bio linki nedir"}, {"slug": "tiktok-biyografisine-link-ekleme", "label": "TikTok biyografisine link"}]
    },
    fr: {
      "slug": "smart-link-musique",
      "nav": "Smart link musical",
      "title": "Smart link musical avec extraits et clics par plateforme | Bitlink",
      "description": "Une seule carte pour ta sortie avec Spotify, Apple Music, YouTube Music et Deezer, un extrait de 30 secondes et les clics par plateforme. Gratuit.",
      "h1": "Une carte de sortie, toutes les plateformes",
      "lead": "Ajoute ton morceau ou ton album à ta page et laisse chaque fan écouter là où il est déjà.",
      "benefits": [
        {
          "title": "Quatre plateformes",
          "text": "Spotify, Apple Music, YouTube Music et Deezer."
        },
        {
          "title": "Extrait de 30 secondes",
          "text": "Les fans peuvent écouter avant de choisir."
        },
        {
          "title": "Clics par plateforme",
          "text": "Vois quel service utilise ton public."
        },
        {
          "title": "Sur ta page",
          "text": "Billets, merch et vidéos sont à côté de la sortie."
        }
      ],
      "steps": [
        "Crée ta page.",
        "Ajoute une carte de sortie pour ton morceau ou ton album.",
        "Vérifie les liens de chaque plateforme.",
        "Partage ta page et regarde les clics."
      ],
      "faqs": [
        {
          "q": "C’est gratuit ?",
          "a": "Oui, sans offres payantes."
        },
        {
          "q": "Puis-je le programmer ?",
          "a": "Tu peux programmer des liens pour qu’ils apparaissent le jour de la sortie."
        }
      ],
      "guides": []
    },
    id: {
      "slug": "smart-link-musik",
      "nav": "Smart link musik",
      "title": "Smart link musik dengan cuplikan dan klik per platform | Bitlink",
      "description": "Satu kartu rilisan dengan Spotify, Apple Music, YouTube Music, dan Deezer, cuplikan 30 detik, dan klik per platform. Gratis.",
      "h1": "Satu kartu rilisan, semua platform",
      "lead": "Pasang lagu atau album di halaman kamu dan biarkan setiap penggemar mendengarkan di tempat yang sudah mereka pakai.",
      "benefits": [
        {
          "title": "Empat platform",
          "text": "Spotify, Apple Music, YouTube Music, dan Deezer."
        },
        {
          "title": "Cuplikan 30 detik",
          "text": "Penggemar bisa mendengarkan sebelum memilih."
        },
        {
          "title": "Klik per platform",
          "text": "Lihat layanan mana yang dipakai audiens kamu."
        },
        {
          "title": "Di halaman kamu",
          "text": "Tiket, merchandise, dan video di samping rilisan."
        }
      ],
      "steps": [
        "Buat halaman kamu.",
        "Tambahkan kartu rilisan untuk lagu atau album.",
        "Periksa link setiap platform.",
        "Sebarkan halamannya dan pantau kliknya."
      ],
      "faqs": [
        {
          "q": "Apakah gratis?",
          "a": "Ya, tanpa paket berbayar."
        },
        {
          "q": "Bisakah dijadwalkan?",
          "a": "Kamu bisa menjadwalkan link agar muncul tepat di hari rilis."
        }
      ],
      "guides": []
    }
  }
};

const BASE: Record<SiteLang, string> = { en: "/features", es: "/es/funciones", pt: "/pt/funcionalidades", id: "/id/fitur", fr: "/fr/fonctionnalites", tr: "/tr/ozellikler" };

export function featurePath(id: FeatureId, lang: SiteLang): string {
  return `${BASE[lang]}/${FEATURES[id][lang].slug}`;
}

export function featureBySlug(slug: string, lang: SiteLang): FeatureId | undefined {
  return FEATURE_IDS.find((id) => FEATURES[id][lang].slug === slug);
}
