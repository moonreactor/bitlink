import type { FeatureId } from "@/lib/features";
import type { SiteLang } from "@/lib/i18n/site";
import type { SolutionId } from "@/lib/solutions";

export type LandingExample = { title: string; text: string };
export type LandingFaq = { q: string; a: string };

/** Concrete setups (no testimonials, no invented metrics). */
export const SOLUTION_EXAMPLES: Partial<Record<SolutionId, Record<SiteLang, LandingExample[]>>> = {
  restaurants: {
    en: [
      {
        title: "Table QR → one page",
        text: "A short link behind the printed code opens your Bitlink page: lunch menu (PDF or web), booking link, delivery apps and WhatsApp, grouped with section headers.",
      },
      {
        title: "Holiday or brunch window",
        text: "Set visible from/until on the brunch or holiday menu link so it only shows during that date range; hide or remove it when the window ends.",
      },
      {
        title: "Lunch vs dinner without reprinting",
        text: "Point the same short link (and its QR) at different menu URLs when the day part changes; the printed code stays the same.",
      },
    ],
    es: [
      {
        title: "QR en la mesa → una página",
        text: "Un link corto detrás del código impreso abre tu página Bitlink: menú del almuerzo (PDF o web), reservas, apps de delivery y WhatsApp, agrupados con encabezados de sección.",
      },
      {
        title: "Ventana de brunch o menú de fiestas",
        text: "Define desde/hasta en el link del brunch o del menú especial para que solo se muestre en ese rango de fechas; ocúltalo o quítalo cuando termine.",
      },
      {
        title: "Almuerzo o cena sin reimprimir",
        text: "Apunta el mismo link corto (y su QR) a distintas URLs de menú según el turno; el código impreso no cambia.",
      },
    ],
    pt: [
      {
        title: "QR na mesa → uma página",
        text: "Um link curto atrás do código impresso abre sua página Bitlink: cardápio do almoço (PDF ou site), reservas, apps de delivery e WhatsApp, agrupados com cabeçalhos de seção.",
      },
      {
        title: "Janela de brunch ou cardápio de festas",
        text: "Defina de/até no link do brunch ou do cardápio especial para ele aparecer só nesse intervalo de datas; oculte ou remova quando acabar.",
      },
      {
        title: "Almoço ou jantar sem reimprimir",
        text: "Aponte o mesmo link curto (e o QR) para URLs de cardápio diferentes conforme o turno; o código impresso continua igual.",
      },
    ],
    tr: [
      {
        "title": "Masadaki QR → tek sayfa",
        "text": "Basılı kodun ardındaki kısa link Bitlink sayfanı açar: öğle menüsü (PDF veya web), rezervasyon linki, paket servis uygulamaları ve WhatsApp, bölüm başlıklarıyla gruplanmış."
      },
      {
        "title": "Kahvaltı ya da bayram dönemi",
        "text": "Kahvaltı veya bayram menüsü linkine “şu tarihten/şu tarihe kadar görünür” ayarla; yalnızca o tarih aralığında görünsün, dönem bitince gizle ya da kaldır."
      },
      {
        "title": "Yeniden basmadan öğle ve akşam",
        "text": "Günün saati değiştiğinde aynı kısa linki (ve QR’ını) farklı menü URL’lerine yönlendir; basılı kod aynı kalır."
      }
    ],
    fr: [
      {
        "title": "QR sur la table → une page",
        "text": "Un lien court derrière le code imprimé ouvre ta page Bitlink : menu du midi (PDF ou web), lien de réservation, applis de livraison et WhatsApp, regroupés avec des titres de section."
      },
      {
        "title": "Fenêtre brunch ou fêtes",
        "text": "Définis « visible du / jusqu’au » sur le lien du menu brunch ou de fêtes pour qu’il ne s’affiche que sur cette période ; masque-le ou supprime-le quand elle se termine."
      },
      {
        "title": "Midi et soir sans réimprimer",
        "text": "Pointe le même lien court (et son QR) vers des URL de menu différentes selon le moment de la journée ; le code imprimé reste le même."
      }
    ],
    id: [
      {
        "title": "QR di meja → satu halaman",
        "text": "Link pendek di balik kode yang dicetak membuka halaman Bitlink kamu: menu makan siang (PDF atau situs), reservasi, aplikasi pesan antar, dan WhatsApp, dikelompokkan dengan judul bagian."
      },
      {
        "title": "Brunch akhir pekan atau menu Ramadan",
        "text": "Atur tanggal mulai/selesai pada link brunch atau menu spesial agar hanya muncul di rentang tanggal itu; sembunyikan atau hapus setelah selesai."
      },
      {
        "title": "Makan siang atau malam tanpa cetak ulang",
        "text": "Arahkan link pendek (dan QR) yang sama ke URL menu berbeda sesuai jam; kode yang dicetak tetap sama."
      }
    ],
  },
  musicians: {
    en: [
      {
        title: "One release, four stores",
        text: "Add a Music release block from a Spotify, Apple Music, YouTube Music or Deezer URL: artwork, store buttons, 30-second preview and clicks per platform in analytics.",
      },
      {
        title: "Tour + merch beside the song",
        text: "Put ticket links and product cards (your own checkout, 0% Bitlink commission) on the same page as the release and a tip jar.",
      },
      {
        title: "Drop day without a midnight edit",
        text: "Schedule the release link for release day; optionally password-lock a press kit link for journalists only.",
      },
    ],
    es: [
      {
        title: "Un lanzamiento, cuatro tiendas",
        text: "Agrega un bloque Music release desde una URL de Spotify, Apple Music, YouTube Music o Deezer: artwork, botones de tienda, adelanto de 30 segundos y clics por plataforma en las estadísticas.",
      },
      {
        title: "Gira y merch junto a la canción",
        text: "Pon links de entradas y tarjetas de producto (tu propio checkout, 0% de comisión de Bitlink) en la misma página que el lanzamiento y un bote de propinas.",
      },
      {
        title: "Día de estreno sin editar a medianoche",
        text: "Programa el link del lanzamiento para el día del estreno; opcionalmente protege el press kit con contraseña solo para prensa.",
      },
    ],
    pt: [
      {
        title: "Um lançamento, quatro lojas",
        text: "Adicione um bloco Music release a partir de uma URL do Spotify, Apple Music, YouTube Music ou Deezer: artwork, botões das lojas, prévia de 30 segundos e cliques por plataforma nas estatísticas.",
      },
      {
        title: "Tour e merch ao lado da música",
        text: "Coloque links de ingressos e cards de produto (seu próprio checkout, 0% de comissão do Bitlink) na mesma página do lançamento e um pote de gorjetas.",
      },
      {
        title: "Dia de estreia sem editar à meia-noite",
        text: "Programe o link do lançamento para o dia da estreia; opcionalmente proteja o press kit com senha só para a imprensa.",
      },
    ],
    tr: [
      {
        "title": "Bir çıkış, dört platform",
        "text": "Spotify, Apple Music, YouTube Music veya Deezer URL’sinden bir Müzik çıkışı bloğu ekle: kapak, platform butonları, 30 saniyelik önizleme ve istatistiklerde platform başına tıklamalar."
      },
      {
        "title": "Şarkının yanında tur + merch",
        "text": "Bilet linklerini ve ürün kartlarını (kendi ödeme sayfan, %0 Bitlink komisyonu) çıkışla ve bir bahşiş kutusuyla aynı sayfaya koy."
      },
      {
        "title": "Gece yarısı düzenlemesi olmadan çıkış günü",
        "text": "Çıkış linkini çıkış gününe zamanla; istersen basın kiti linkini yalnızca gazeteciler için şifreyle kilitle."
      }
    ],
    fr: [
      {
        "title": "Une sortie, quatre plateformes",
        "text": "Ajoute un bloc Sortie musicale à partir d’une URL Spotify, Apple Music, YouTube Music ou Deezer : pochette, boutons de chaque plateforme, extrait de 30 secondes et clics par plateforme dans les statistiques."
      },
      {
        "title": "Tournée + merch à côté du morceau",
        "text": "Mets les liens de billets et les cartes produit (ton propre paiement, 0 % de commission Bitlink) sur la même page que la sortie et un pot à pourboires."
      },
      {
        "title": "Jour de sortie sans modification à minuit",
        "text": "Programme le lien de la sortie pour le jour J ; verrouille éventuellement par mot de passe un lien de dossier de presse réservé aux journalistes."
      }
    ],
    id: [
      {
        "title": "Satu rilisan, empat platform",
        "text": "Tambahkan blok Music release dari URL Spotify, Apple Music, YouTube Music, atau Deezer: artwork, tombol platform, cuplikan 30 detik, dan klik per platform di statistik."
      },
      {
        "title": "Tur dan merchandise di samping musik",
        "text": "Pasang link tiket dan kartu produk (checkout milikmu, komisi 0% dari Bitlink) di halaman yang sama dengan rilisan, plus tombol tip."
      },
      {
        "title": "Hari rilis tanpa edit tengah malam",
        "text": "Jadwalkan link rilisan untuk hari tayang; jika perlu, lindungi press kit dengan kata sandi khusus untuk media."
      }
    ],
  },
  shops: {
    en: [
      {
        title: "Catalog without a storefront",
        text: "Product cards with photo, price and a button to your Mercado Pago, Stripe, PayPal or Gumroad link — Bitlink does not process the payment.",
      },
      {
        title: "One short link per campaign",
        text: "Create bitlink.click/spring-sale with UTM fields filled in, share that ending on Instagram Stories, and compare sources in analytics.",
      },
      {
        title: "Questions on WhatsApp",
        text: "Add a WhatsApp link next to the products and optionally Meta Pixel or Google Analytics on the page for ad attribution.",
      },
    ],
    es: [
      {
        title: "Catálogo sin tienda armada",
        text: "Tarjetas de producto con foto, precio y botón a tu link de Mercado Pago, Stripe, PayPal o Gumroad — Bitlink no procesa el pago.",
      },
      {
        title: "Un link corto por campaña",
        text: "Crea bitlink.click/oferta-primavera con los campos UTM completos, compártelo en Stories y compara orígenes en las estadísticas.",
      },
      {
        title: "Consultas por WhatsApp",
        text: "Agrega un link de WhatsApp junto a los productos y, si quieres, Meta Pixel o Google Analytics en la página para atribución de anuncios.",
      },
    ],
    pt: [
      {
        title: "Catálogo sem loja montada",
        text: "Cards de produto com foto, preço e botão para o seu link do Mercado Pago, Stripe, PayPal ou Gumroad — o Bitlink não processa o pagamento.",
      },
      {
        title: "Um link curto por campanha",
        text: "Crie bitlink.click/oferta-verao com os campos UTM preenchidos, divulgue nos Stories e compare origens nas estatísticas.",
      },
      {
        title: "Dúvidas no WhatsApp",
        text: "Adicione um link do WhatsApp ao lado dos produtos e, se quiser, Meta Pixel ou Google Analytics na página para atribuição de anúncios.",
      },
    ],
    tr: [
      {
        "title": "Vitrin olmadan katalog",
        "text": "Fotoğraf, fiyat ve iyzico, PayTR, Shopier veya Papara linkine bir buton içeren ürün kartları — Bitlink ödemeyi işlemez."
      },
      {
        "title": "Kampanya başına bir kısa link",
        "text": "UTM alanları doldurulmuş bitlink.click/yaz-indirimi oluştur, bu uzantıyı Instagram Hikâyeleri’nde paylaş ve kaynakları istatistiklerde karşılaştır."
      },
      {
        "title": "WhatsApp’ta sorular",
        "text": "Ürünlerin yanına bir WhatsApp linki ekle; reklam atfı için istersen sayfaya Meta Pixel veya Google Analytics de ekle."
      }
    ],
    fr: [
      {
        "title": "Un catalogue sans vitrine",
        "text": "Des cartes produit avec photo, prix et un bouton vers ton lien Stripe, PayPal ou Gumroad — Bitlink ne traite pas le paiement."
      },
      {
        "title": "Un lien court par campagne",
        "text": "Crée bitlink.click/soldes-ete avec les champs UTM remplis, partage cette fin de lien dans les Stories Instagram et compare les sources dans les statistiques."
      },
      {
        "title": "Les questions sur WhatsApp",
        "text": "Ajoute un lien WhatsApp à côté des produits et, si tu veux, Meta Pixel ou Google Analytics sur la page pour l’attribution publicitaire."
      }
    ],
    id: [
      {
        "title": "Katalog tanpa bikin toko",
        "text": "Kartu produk dengan foto, harga, dan tombol ke link Shopee, Tokopedia, PayPal, atau link pembayaran kamu — Bitlink tidak memproses pembayaran."
      },
      {
        "title": "Satu link pendek per kampanye",
        "text": "Buat bitlink.click/promo-gajian dengan kolom UTM terisi, sebarkan di Stories, lalu bandingkan sumbernya di statistik."
      },
      {
        "title": "Pertanyaan lewat WhatsApp",
        "text": "Tambahkan link WhatsApp di samping produk dan, jika mau, Meta Pixel atau Google Analytics di halaman untuk atribusi iklan."
      }
    ],
  },
  creators: {
    en: [
      {
        title: "Embeds that play on the page",
        text: "Paste a YouTube or Spotify URL as that link type so visitors watch or listen without leaving your Bitlink.",
      },
      {
        title: "Prove a collab worked",
        text: "Give each sponsor a short link with a custom back-half (and UTMs), then export clicks to CSV for the report.",
      },
      {
        title: "Brand in the address bar",
        text: "Connect a subdomain you own (TXT + CNAME) for the profile page, and request a free verified badge when you qualify.",
      },
    ],
    es: [
      {
        title: "Embeds que se reproducen en la página",
        text: "Pega una URL de YouTube o Spotify como ese tipo de link para que vean o escuchen sin salir de tu Bitlink.",
      },
      {
        title: "Demuestra que una colaboración funcionó",
        text: "Dale a cada sponsor un link corto con final personalizado (y UTM) y exporta los clics a CSV para el reporte.",
      },
      {
        title: "Tu marca en la barra de direcciones",
        text: "Conecta un subdominio propio (TXT + CNAME) para la página de perfil y pide gratis la insignia de verificado cuando cumplas los requisitos.",
      },
    ],
    pt: [
      {
        title: "Embeds que tocam na página",
        text: "Cole uma URL do YouTube ou Spotify como esse tipo de link para assistir ou ouvir sem sair do Bitlink.",
      },
      {
        title: "Prove que a parceria funcionou",
        text: "Dê a cada patrocinador um link curto com final personalizado (e UTM) e exporte os cliques em CSV para o relatório.",
      },
      {
        title: "Sua marca na barra de endereço",
        text: "Conecte um subdomínio seu (TXT + CNAME) para a página de perfil e peça grátis o selo de verificado quando atender aos requisitos.",
      },
    ],
    tr: [
      {
        "title": "Sayfada oynayan gömmeler",
        "text": "Bir YouTube veya Spotify URL’sini o link türü olarak yapıştır; ziyaretçiler Bitlink’inden çıkmadan izlesin veya dinlesin."
      },
      {
        "title": "Bir iş birliğinin işe yaradığını kanıtla",
        "text": "Her sponsora özel uzantılı (ve UTM’li) bir kısa link ver, sonra rapor için tıklamaları CSV’ye aktar."
      },
      {
        "title": "Adres çubuğunda marka",
        "text": "Profil sayfası için sahip olduğun bir alt alan adını bağla (TXT + CNAME) ve uygun olduğunda ücretsiz doğrulanmış rozet iste."
      }
    ],
    fr: [
      {
        "title": "Des intégrations qui se lisent sur la page",
        "text": "Colle une URL YouTube ou Spotify comme ce type de lien pour que les visiteurs regardent ou écoutent sans quitter ton Bitlink."
      },
      {
        "title": "Prouver qu’une collab a fonctionné",
        "text": "Donne à chaque sponsor un lien court avec un alias personnalisé (et des UTM), puis exporte les clics en CSV pour le bilan."
      },
      {
        "title": "Ta marque dans la barre d’adresse",
        "text": "Connecte un sous-domaine que tu possèdes (TXT + CNAME) pour la page de profil, et demande un badge de vérification gratuit quand tu y es éligible."
      }
    ],
    id: [
      {
        "title": "Embed yang diputar di halaman",
        "text": "Tempel URL YouTube atau Spotify sebagai tipe link tersebut agar bisa ditonton atau didengar tanpa keluar dari Bitlink."
      },
      {
        "title": "Buktikan kerja sama berhasil",
        "text": "Beri setiap sponsor link pendek dengan akhiran kustom (dan UTM), lalu ekspor klik ke CSV untuk laporan."
      },
      {
        "title": "Merek kamu di bilah alamat",
        "text": "Hubungkan subdomain milikmu (TXT + CNAME) untuk halaman profil dan ajukan lencana terverifikasi gratis jika memenuhi syarat."
      }
    ],
  },
};

export const SOLUTION_EXTRA_FAQS: Partial<Record<SolutionId, Record<SiteLang, LandingFaq[]>>> = {
  restaurants: {
    en: [
      {
        q: "Can the menu be a PDF?",
        a: "Yes. Add a normal link that points to your PDF (hosted on Drive, your site, etc.). Bitlink does not host PDF files for you.",
      },
      {
        q: "Can I group lunch, drinks and delivery?",
        a: "Yes. Use header blocks as section titles and put the related links underneath.",
      },
      {
        q: "Do I need a short link for the table QR?",
        a: "For an editable, measurable code, yes: create a short link (or use your page URL via a short link) and generate its QR in the dashboard. The free public generator makes a static code that cannot change destination.",
      },
    ],
    es: [
      {
        q: "¿El menú puede ser un PDF?",
        a: "Sí. Agrega un link normal que apunte a tu PDF (Drive, tu sitio, etc.). Bitlink no aloja PDFs por ti.",
      },
      {
        q: "¿Puedo agrupar almuerzo, bebidas y delivery?",
        a: "Sí. Usa bloques de encabezado como títulos de sección y coloca debajo los links relacionados.",
      },
      {
        q: "¿Necesito un link corto para el QR de la mesa?",
        a: "Para un código editable y medible, sí: crea un link corto (o acorta la URL de tu página) y genera su QR en el panel. El generador público gratis hace un código estático que no puede cambiar de destino.",
      },
    ],
    pt: [
      {
        q: "O cardápio pode ser um PDF?",
        a: "Sim. Adicione um link normal que aponte para o seu PDF (Drive, seu site, etc.). O Bitlink não hospeda PDFs por você.",
      },
      {
        q: "Posso agrupar almoço, bebidas e delivery?",
        a: "Sim. Use blocos de cabeçalho como títulos de seção e coloque os links relacionados abaixo.",
      },
      {
        q: "Preciso de um link curto para o QR da mesa?",
        a: "Para um código editável e mensurável, sim: crie um link curto (ou encurte a URL da sua página) e gere o QR no painel. O gerador público grátis faz um código estático que não muda de destino.",
      },
    ],
    tr: [
      {
        "q": "Menü bir PDF olabilir mi?",
        "a": "Evet. PDF’ine işaret eden normal bir link ekle (Drive’da, sitende vb. barındırılmış). Bitlink senin yerine PDF dosyası barındırmaz."
      },
      {
        "q": "Öğle, içecek ve paket servisi gruplayabilir miyim?",
        "a": "Evet. Bölüm başlıkları olarak başlık blokları kullan ve ilgili linkleri altına koy."
      },
      {
        "q": "Masa QR’ı için kısa linke ihtiyacım var mı?",
        "a": "Düzenlenebilir ve ölçülebilir bir kod için evet: bir kısa link oluştur (ya da sayfanın URL’sini kısa linkle kullan) ve QR’ını panelde üret. Ücretsiz herkese açık oluşturucu, hedefi değişmeyen statik bir kod üretir."
      }
    ],
    fr: [
      {
        "q": "Le menu peut-il être un PDF ?",
        "a": "Oui. Ajoute un lien normal qui pointe vers ton PDF (hébergé sur Drive, ton site, etc.). Bitlink n’héberge pas de fichiers PDF pour toi."
      },
      {
        "q": "Puis-je regrouper midi, boissons et livraison ?",
        "a": "Oui. Utilise des blocs de titre comme intitulés de section et place les liens correspondants en dessous."
      },
      {
        "q": "Ai-je besoin d’un lien court pour le QR de table ?",
        "a": "Pour un code modifiable et mesurable, oui : crée un lien court (ou utilise l’URL de ta page via un lien court) et génère son QR dans le tableau de bord. Le générateur public gratuit crée un code statique dont la destination ne peut pas changer."
      }
    ],
    id: [
      {
        "q": "Apakah menunya bisa berupa PDF?",
        "a": "Bisa. Tambahkan link biasa yang mengarah ke PDF kamu (Drive, situs kamu, dll.). Bitlink tidak meng-hosting PDF untukmu."
      },
      {
        "q": "Bisakah saya mengelompokkan makan siang, minuman, dan pesan antar?",
        "a": "Bisa. Gunakan blok judul sebagai judul bagian dan taruh link terkait di bawahnya."
      },
      {
        "q": "Apakah saya perlu link pendek untuk QR di meja?",
        "a": "Untuk kode yang bisa diubah dan diukur, ya: buat link pendek (atau pendekkan URL halaman kamu) dan buat QR-nya di dasbor. Generator publik gratis membuat kode statis yang tujuannya tidak bisa diubah."
      }
    ],
  },
  musicians: {
    en: [
      {
        q: "Which stores appear on a release card?",
        a: "Bitlink resolves store buttons for major platforms (including Spotify, Apple Music, YouTube Music and Deezer) from the link you paste. Analytics show clicks per platform.",
      },
      {
        q: "Is there Spotify pre-save?",
        a: "Not yet. A common setup is a scheduled release link plus the email/phone capture form so fans get notified.",
      },
      {
        q: "Can fans tip without leaving Bitlink checkout?",
        a: "Tips use your own tip URL (for example Ko-fi or Mercado Pago). Bitlink does not process tip payments.",
      },
    ],
    es: [
      {
        q: "¿Qué tiendas aparecen en la tarjeta de lanzamiento?",
        a: "Bitlink resuelve botones de las plataformas principales (incluido Spotify, Apple Music, YouTube Music y Deezer) a partir del link que pegas. Las estadísticas muestran clics por plataforma.",
      },
      {
        q: "¿Hay pre-save de Spotify?",
        a: "Todavía no. Una configuración habitual es un link de lanzamiento programado más el formulario de email/teléfono para avisar a los fans.",
      },
      {
        q: "¿Las propinas se cobran dentro de Bitlink?",
        a: "Las propinas usan tu propia URL (por ejemplo Ko-fi o Mercado Pago). Bitlink no procesa esos pagos.",
      },
    ],
    pt: [
      {
        q: "Quais lojas aparecem no card de lançamento?",
        a: "O Bitlink resolve botões das principais plataformas (incluindo Spotify, Apple Music, YouTube Music e Deezer) a partir do link que você cola. As estatísticas mostram cliques por plataforma.",
      },
      {
        q: "Tem pré-save do Spotify?",
        a: "Ainda não. Uma configuração comum é um link de lançamento programado mais o formulário de e-mail/telefone para avisar os fãs.",
      },
      {
        q: "As gorjetas são cobradas dentro do Bitlink?",
        a: "As gorjetas usam a sua própria URL (por exemplo Ko-fi ou Mercado Pago). O Bitlink não processa esses pagamentos.",
      },
    ],
    tr: [
      {
        "q": "Bir çıkış kartında hangi platformlar görünür?",
        "a": "Bitlink, yapıştırdığın linkten başlıca platformların (Spotify, Apple Music, YouTube Music ve Deezer dahil) butonlarını çözer. İstatistikler platform başına tıklamaları gösterir."
      },
      {
        "q": "Spotify pre-save var mı?",
        "a": "Henüz yok. Yaygın bir kurulum, zamanlanmış bir çıkış linki ile hayranların haberdar olması için e-posta/telefon toplama formudur."
      },
      {
        "q": "Hayranlar Bitlink ödemesinden çıkmadan bahşiş verebilir mi?",
        "a": "Bahşişler kendi bahşiş URL’ni (örneğin Ko-fi veya Papara) kullanır. Bitlink bahşiş ödemelerini işlemez."
      }
    ],
    fr: [
      {
        "q": "Quelles plateformes apparaissent sur une carte de sortie ?",
        "a": "Bitlink résout les boutons des principales plateformes (dont Spotify, Apple Music, YouTube Music et Deezer) à partir du lien que tu colles. Les statistiques montrent les clics par plateforme."
      },
      {
        "q": "Existe-t-il un pre-save Spotify ?",
        "a": "Pas encore. Une configuration courante est un lien de sortie programmé plus le formulaire de collecte d’e-mails/numéros pour prévenir les fans."
      },
      {
        "q": "Les fans peuvent-ils laisser un pourboire sans quitter le paiement Bitlink ?",
        "a": "Les pourboires passent par ta propre URL de pourboire (par exemple Ko-fi ou PayPal). Bitlink ne traite pas les paiements de pourboires."
      }
    ],
    id: [
      {
        "q": "Platform apa saja yang muncul di kartu rilisan?",
        "a": "Bitlink menyusun tombol platform utama (termasuk Spotify, Apple Music, YouTube Music, dan Deezer) dari link yang kamu tempel. Statistik menampilkan klik per platform."
      },
      {
        "q": "Apakah ada pre-save Spotify?",
        "a": "Belum. Pengaturan yang umum adalah link rilisan terjadwal plus formulir email/telepon untuk mengabari penggemar."
      },
      {
        "q": "Apakah tip dibayar di dalam Bitlink?",
        "a": "Tip memakai URL milikmu sendiri (misalnya Saweria, Trakteer, atau Ko-fi). Bitlink tidak memproses pembayaran tersebut."
      }
    ],
  },
  shops: {
    en: [
      {
        q: "Can Bitlink manage stock or shipping?",
        a: "No. It displays the product and sends buyers to your payment or store link.",
      },
      {
        q: "Can I route iPhone and Android to different stores?",
        a: "Yes, on short links: set device rules so each OS opens a different destination.",
      },
      {
        q: "Does a custom domain apply to short links?",
        a: "No. A custom domain is for your profile page only. Short links stay on bitlink.click.",
      },
    ],
    es: [
      {
        q: "¿Bitlink maneja stock o envíos?",
        a: "No. Muestra el producto y envía al comprador a tu link de pago o tienda.",
      },
      {
        q: "¿Puedo enviar iPhone y Android a tiendas distintas?",
        a: "Sí, en los links cortos: configura reglas por dispositivo para que cada sistema abra un destino distinto.",
      },
      {
        q: "¿El dominio propio aplica a los links cortos?",
        a: "No. El dominio propio es solo para tu página de perfil. Los links cortos siguen en bitlink.click.",
      },
    ],
    pt: [
      {
        q: "O Bitlink controla estoque ou frete?",
        a: "Não. Ele mostra o produto e envia o comprador ao seu link de pagamento ou loja.",
      },
      {
        q: "Posso mandar iPhone e Android para lojas diferentes?",
        a: "Sim, nos links curtos: configure regras por dispositivo para cada sistema abrir um destino diferente.",
      },
      {
        q: "O domínio próprio vale para links curtos?",
        a: "Não. O domínio próprio é só para a página de perfil. Os links curtos continuam em bitlink.click.",
      },
    ],
    tr: [
      {
        "q": "Bitlink stok veya kargoyu yönetebilir mi?",
        "a": "Hayır. Ürünü gösterir ve alıcıları ödeme veya mağaza linkine gönderir."
      },
      {
        "q": "iPhone ve Android’i farklı mağazalara yönlendirebilir miyim?",
        "a": "Evet, kısa linklerde: her işletim sistemi farklı bir hedefi açsın diye cihaz kuralları belirle."
      },
      {
        "q": "Özel alan adı kısa linkler için de geçerli mi?",
        "a": "Hayır. Özel alan adı yalnızca profil sayfan içindir. Kısa linkler bitlink.click’te kalır."
      }
    ],
    fr: [
      {
        "q": "Bitlink peut-il gérer les stocks ou les expéditions ?",
        "a": "Non. Il affiche le produit et envoie les acheteurs vers ton lien de paiement ou de boutique."
      },
      {
        "q": "Puis-je rediriger iPhone et Android vers des stores différents ?",
        "a": "Oui, sur les liens courts : définis des règles par appareil pour que chaque système ouvre une destination différente."
      },
      {
        "q": "Un domaine personnalisé s’applique-t-il aux liens courts ?",
        "a": "Non. Un domaine personnalisé ne concerne que ta page de profil. Les liens courts restent sur bitlink.click."
      }
    ],
    id: [
      {
        "q": "Apakah Bitlink mengatur stok atau ongkir?",
        "a": "Tidak. Bitlink menampilkan produk dan mengarahkan pembeli ke link pembayaran atau toko kamu."
      },
      {
        "q": "Bisakah iPhone dan Android diarahkan ke toko berbeda?",
        "a": "Bisa, di link pendek: atur aturan per perangkat agar setiap sistem membuka tujuan yang berbeda."
      },
      {
        "q": "Apakah domain sendiri berlaku untuk link pendek?",
        "a": "Tidak. Domain sendiri hanya untuk halaman profil. Link pendek tetap di bitlink.click."
      }
    ],
  },
  creators: {
    en: [
      {
        q: "Which embeds play on the page?",
        a: "YouTube and Spotify link types render as players. Other URLs open as normal links.",
      },
      {
        q: "Can I lock a link for paid community members?",
        a: "Yes. Password-lock individual links or the whole profile and share the password privately.",
      },
      {
        q: "Can I export analytics?",
        a: "Yes. Export link clicks (and subscribers) to CSV from the dashboard.",
      },
    ],
    es: [
      {
        q: "¿Qué embeds se reproducen en la página?",
        a: "Los tipos de link YouTube y Spotify se muestran como reproductores. Otras URLs se abren como links normales.",
      },
      {
        q: "¿Puedo proteger un link para una comunidad de pago?",
        a: "Sí. Protege con contraseña links individuales o todo el perfil y comparte la contraseña en privado.",
      },
      {
        q: "¿Puedo exportar las estadísticas?",
        a: "Sí. Exporta clics de links (y suscriptores) a CSV desde el panel.",
      },
    ],
    pt: [
      {
        q: "Quais embeds tocam na página?",
        a: "Os tipos de link YouTube e Spotify aparecem como players. Outras URLs abrem como links normais.",
      },
      {
        q: "Posso proteger um link para uma comunidade paga?",
        a: "Sim. Proteja com senha links individuais ou o perfil inteiro e compartilhe a senha em particular.",
      },
      {
        q: "Posso exportar as estatísticas?",
        a: "Sim. Exporte cliques dos links (e inscritos) em CSV pelo painel.",
      },
    ],
    tr: [
      {
        "q": "Hangi gömmeler sayfada oynar?",
        "a": "YouTube ve Spotify link türleri oynatıcı olarak gösterilir. Diğer URL’ler normal link olarak açılır."
      },
      {
        "q": "Ücretli topluluk üyeleri için bir linki kilitleyebilir miyim?",
        "a": "Evet. Tek tek linkleri ya da tüm profili şifreyle kilitle ve şifreyi özel olarak paylaş."
      },
      {
        "q": "İstatistikleri dışa aktarabilir miyim?",
        "a": "Evet. Link tıklamalarını (ve aboneleri) panelden CSV’ye aktar."
      }
    ],
    fr: [
      {
        "q": "Quelles intégrations se lisent sur la page ?",
        "a": "Les types de lien YouTube et Spotify s’affichent comme des lecteurs. Les autres URL s’ouvrent comme des liens normaux."
      },
      {
        "q": "Puis-je verrouiller un lien pour les membres d’une communauté payante ?",
        "a": "Oui. Verrouille par mot de passe des liens individuels ou tout le profil et partage le mot de passe en privé."
      },
      {
        "q": "Puis-je exporter les statistiques ?",
        "a": "Oui. Exporte les clics des liens (et les abonnés) en CSV depuis le tableau de bord."
      }
    ],
    id: [
      {
        "q": "Embed apa saja yang bisa diputar di halaman?",
        "a": "Tipe link YouTube dan Spotify tampil sebagai pemutar. URL lain terbuka sebagai link biasa."
      },
      {
        "q": "Bisakah saya mengunci link untuk komunitas berbayar?",
        "a": "Bisa. Lindungi link tertentu atau seluruh profil dengan kata sandi dan bagikan kata sandinya secara privat."
      },
      {
        "q": "Bisakah statistik diekspor?",
        "a": "Bisa. Ekspor klik link (dan pelanggan) ke CSV dari dasbor."
      }
    ],
  },
};

export const FEATURE_EXAMPLES: Record<FeatureId, Record<SiteLang, LandingExample[]>> = {
  "qr-codes": {
    en: [
      {
        title: "Poster that survives a URL change",
        text: "Print the QR for bitlink.click/your-event. If the ticketing URL changes, edit the short link destination — the poster stays valid.",
      },
      {
        title: "Colors and center photo",
        text: "In the dashboard QR tool, pick foreground/background colors and optionally place your profile photo in the center (PNG).",
      },
      {
        title: "SVG for print shops",
        text: "Download SVG when the code will be enlarged for windows or packaging; use PNG for Stories and WhatsApp.",
      },
    ],
    es: [
      {
        title: "Afiche que aguanta un cambio de URL",
        text: "Imprime el QR de bitlink.click/tu-evento. Si cambia la URL de entradas, edita el destino del link corto: el afiche sigue válido.",
      },
      {
        title: "Colores y foto al centro",
        text: "En la herramienta de QR del panel eliges colores de primer plano/fondo y, si quieres, pones tu foto de perfil al centro (PNG).",
      },
      {
        title: "SVG para imprenta",
        text: "Descarga SVG cuando el código se agrande para vidrieras o packaging; usa PNG para Stories y WhatsApp.",
      },
    ],
    pt: [
      {
        title: "Cartaz que aguenta mudança de URL",
        text: "Imprima o QR de bitlink.click/seu-evento. Se a URL dos ingressos mudar, edite o destino do link curto — o cartaz continua válido.",
      },
      {
        title: "Cores e foto no centro",
        text: "Na ferramenta de QR do painel você escolhe cores de primeiro plano/fundo e, se quiser, coloca a foto de perfil no centro (PNG).",
      },
      {
        title: "SVG para gráfica",
        text: "Baixe SVG quando o código for ampliado para vitrine ou embalagem; use PNG para Stories e WhatsApp.",
      },
    ],
    tr: [
      {
        "title": "URL değişse de geçerli kalan afiş",
        "text": "bitlink.click/etkinligin için QR’ı bas. Bilet URL’si değişirse kısa linkin hedefini düzenle — afiş geçerli kalır."
      },
      {
        "title": "Renkler ve ortadaki fotoğraf",
        "text": "Paneldeki QR aracında ön plan/arka plan renklerini seç ve istersen profil fotoğrafını ortaya yerleştir (PNG)."
      },
      {
        "title": "Matbaalar için SVG",
        "text": "Kod vitrin veya ambalaj için büyütülecekse SVG indir; Hikâyeler ve WhatsApp için PNG kullan."
      }
    ],
    fr: [
      {
        "title": "Une affiche qui survit à un changement d’URL",
        "text": "Imprime le QR de bitlink.click/ton-evenement. Si l’URL de la billetterie change, modifie la destination du lien court — l’affiche reste valable."
      },
      {
        "title": "Couleurs et photo au centre",
        "text": "Dans l’outil QR du tableau de bord, choisis les couleurs d’avant-plan et d’arrière-plan et place éventuellement ta photo de profil au centre (PNG)."
      },
      {
        "title": "SVG pour les imprimeurs",
        "text": "Télécharge le SVG quand le code sera agrandi pour une vitrine ou un emballage ; utilise le PNG pour les Stories et WhatsApp."
      }
    ],
    id: [
      {
        "title": "Poster yang tahan perubahan URL",
        "text": "Cetak QR dari bitlink.click/acara-kamu. Jika URL tiket berubah, ubah tujuan link pendeknya — poster tetap berlaku."
      },
      {
        "title": "Warna dan foto di tengah",
        "text": "Di alat QR pada dasbor kamu memilih warna depan/latar dan, jika mau, memasang foto profil di tengah (PNG)."
      },
      {
        "title": "SVG untuk percetakan",
        "text": "Unduh SVG saat kode diperbesar untuk etalase atau kemasan; pakai PNG untuk Stories dan WhatsApp."
      }
    ],
  },
  analytics: {
    en: [
      {
        title: "Page vs link",
        text: "See profile views alongside clicks per link so you know what people open after they arrive.",
      },
      {
        title: "Sources, countries, devices",
        text: "Break down traffic by referrer, country and device for the page and for each short link.",
      },
      {
        title: "CSV for reports",
        text: "Export clicks and subscribers when a brand or venue asks for numbers.",
      },
    ],
    es: [
      {
        title: "Página vs link",
        text: "Mira visitas al perfil junto con clics por link para saber qué abren después de llegar.",
      },
      {
        title: "Orígenes, países, dispositivos",
        text: "Desglosa el tráfico por referrer, país y dispositivo en la página y en cada link corto.",
      },
      {
        title: "CSV para reportes",
        text: "Exporta clics y suscriptores cuando una marca o un local pida números.",
      },
    ],
    pt: [
      {
        title: "Página vs link",
        text: "Veja visitas ao perfil junto com cliques por link para saber o que abrem depois de chegar.",
      },
      {
        title: "Origens, países, dispositivos",
        text: "Detalhe o tráfego por referrer, país e dispositivo na página e em cada link curto.",
      },
      {
        title: "CSV para relatórios",
        text: "Exporte cliques e inscritos quando uma marca ou um local pedir números.",
      },
    ],
    tr: [
      {
        "title": "Sayfa ve link",
        "text": "Sayfaya gelenlerin neyi açtığını bilmek için profil görüntülenmelerini link başına tıklamalarla yan yana gör."
      },
      {
        "title": "Kaynaklar, ülkeler, cihazlar",
        "text": "Trafiği sayfa ve her kısa link için yönlendiren kaynağa, ülkeye ve cihaza göre ayır."
      },
      {
        "title": "Raporlar için CSV",
        "text": "Bir marka ya da mekân rakam istediğinde tıklamaları ve aboneleri dışa aktar."
      }
    ],
    fr: [
      {
        "title": "Page vs lien",
        "text": "Vois les vues du profil à côté des clics par lien pour savoir ce que les gens ouvrent une fois arrivés."
      },
      {
        "title": "Sources, pays, appareils",
        "text": "Ventile le trafic par source, pays et appareil pour la page et pour chaque lien court."
      },
      {
        "title": "CSV pour les bilans",
        "text": "Exporte les clics et les abonnés quand une marque ou un lieu demande des chiffres."
      }
    ],
    id: [
      {
        "title": "Halaman vs link",
        "text": "Lihat kunjungan profil bersama klik per link untuk tahu apa yang dibuka setelah orang datang."
      },
      {
        "title": "Sumber, negara, perangkat",
        "text": "Rinci lalu lintas berdasarkan referrer, negara, dan perangkat di halaman dan di setiap link pendek."
      },
      {
        "title": "CSV untuk laporan",
        "text": "Ekspor klik dan pelanggan saat brand atau venue meminta angka."
      }
    ],
  },
  "custom-domain": {
    en: [
      {
        title: "links.yourbrand.com",
        text: "Enter the subdomain in Settings → Custom domain, add the TXT verification record, then the CNAME, and enable HTTPS at your DNS provider.",
      },
      {
        title: "Profile only",
        text: "Visitors open your link-in-bio on your domain. Short links remain on bitlink.click/{code}.",
      },
      {
        title: "No Bitlink fee",
        text: "Bitlink does not charge for custom domains; you only pay your registrar for the domain itself.",
      },
    ],
    es: [
      {
        title: "links.tumarca.com",
        text: "Escribe el subdominio en Ajustes → Dominio propio, agrega el TXT de verificación, luego el CNAME, y activa HTTPS en tu proveedor de DNS.",
      },
      {
        title: "Solo el perfil",
        text: "Los visitantes abren tu link en bio en tu dominio. Los links cortos siguen en bitlink.click/{code}.",
      },
      {
        title: "Sin cobro de Bitlink",
        text: "Bitlink no cobra por dominio propio; solo pagas el dominio a tu registrador.",
      },
    ],
    pt: [
      {
        title: "links.suamarca.com",
        text: "Informe o subdomínio em Configurações → Domínio próprio, adicione o TXT de verificação, depois o CNAME, e ative o HTTPS no provedor de DNS.",
      },
      {
        title: "Só o perfil",
        text: "Os visitantes abrem seu link na bio no seu domínio. Os links curtos continuam em bitlink.click/{code}.",
      },
      {
        title: "Sem taxa do Bitlink",
        text: "O Bitlink não cobra por domínio próprio; você só paga o domínio no registrador.",
      },
    ],
    tr: [
      {
        "title": "linkler.markan.com",
        "text": "Alt alan adını Ayarlar → Özel alan adı’na gir, TXT doğrulama kaydını, sonra CNAME’i ekle ve DNS sağlayıcında HTTPS’i etkinleştir."
      },
      {
        "title": "Yalnızca profil",
        "text": "Ziyaretçiler bio linkini senin alan adında açar. Kısa linkler bitlink.click/{code} üzerinde kalır."
      },
      {
        "title": "Bitlink ücreti yok",
        "text": "Bitlink özel alan adları için ücret almaz; yalnızca alan adının kendisi için kayıt kuruluşuna ödersin."
      }
    ],
    fr: [
      {
        "title": "liens.tamarque.fr",
        "text": "Saisis le sous-domaine dans Paramètres → Domaine personnalisé, ajoute l’enregistrement TXT de vérification, puis le CNAME, et active le HTTPS chez ton fournisseur DNS."
      },
      {
        "title": "Profil uniquement",
        "text": "Les visiteurs ouvrent ton lien en bio sur ton domaine. Les liens courts restent sur bitlink.click/{code}."
      },
      {
        "title": "Aucun frais Bitlink",
        "text": "Bitlink ne facture pas les domaines personnalisés ; tu ne paies que ton registrar pour le domaine lui-même."
      }
    ],
    id: [
      {
        "title": "links.merekkamu.com",
        "text": "Masukkan subdomain di Pengaturan → Domain sendiri, tambahkan TXT verifikasi, lalu CNAME, dan aktifkan HTTPS di penyedia DNS."
      },
      {
        "title": "Hanya profil",
        "text": "Pengunjung membuka link di bio kamu di domainmu. Link pendek tetap di bitlink.click/{code}."
      },
      {
        "title": "Tanpa biaya dari Bitlink",
        "text": "Bitlink tidak memungut biaya untuk domain sendiri; kamu hanya membayar domain di registrar."
      }
    ],
  },
  "music-smart-link": {
    en: [
      {
        title: "Paste once",
        text: "Drop a song or album URL from a supported store; Bitlink builds the multi-store card with artwork and preview when available.",
      },
      {
        title: "See where fans listen",
        text: "Analytics for that block include clicks broken down by platform (Spotify, Apple Music, YouTube Music, Deezer, …).",
      },
      {
        title: "Same page as tickets",
        text: "Keep merch, tour dates and the tip jar on the same profile so the smart link is not a dead end.",
      },
    ],
    es: [
      {
        title: "Pega una vez",
        text: "Suelta la URL de una canción o álbum de una tienda compatible; Bitlink arma la tarjeta multi-tienda con artwork y adelanto cuando está disponible.",
      },
      {
        title: "Mira dónde escuchan",
        text: "Las estadísticas de ese bloque incluyen clics por plataforma (Spotify, Apple Music, YouTube Music, Deezer, …).",
      },
      {
        title: "Misma página que las entradas",
        text: "Deja merch, fechas y propinas en el mismo perfil para que el smart link no sea un callejón sin salida.",
      },
    ],
    pt: [
      {
        title: "Cole uma vez",
        text: "Cole a URL de uma música ou álbum de uma loja compatível; o Bitlink monta o card multi-loja com artwork e prévia quando disponível.",
      },
      {
        title: "Veja onde os fãs ouvem",
        text: "As estatísticas desse bloco incluem cliques por plataforma (Spotify, Apple Music, YouTube Music, Deezer, …).",
      },
      {
        title: "Mesma página dos ingressos",
        text: "Mantenha merch, datas e gorjetas no mesmo perfil para o smart link não ser um beco sem saída.",
      },
    ],
    tr: [
      {
        "title": "Bir kez yapıştır",
        "text": "Desteklenen bir platformdan şarkı veya albüm URL’sini bırak; Bitlink mümkün olduğunda kapak ve önizlemeyle çok platformlu kartı oluşturur."
      },
      {
        "title": "Hayranlarının nerede dinlediğini gör",
        "text": "O bloğun istatistikleri, platforma göre ayrılmış tıklamaları içerir (Spotify, Apple Music, YouTube Music, Deezer, …)."
      },
      {
        "title": "Biletlerle aynı sayfada",
        "text": "Smart link çıkmaz sokak olmasın diye merch’ü, tur tarihlerini ve bahşiş kutusunu aynı profilde tut."
      }
    ],
    fr: [
      {
        "title": "Colle une fois",
        "text": "Dépose l’URL d’un morceau ou d’un album d’une plateforme prise en charge ; Bitlink construit la carte multi-plateformes avec pochette et extrait quand c’est possible."
      },
      {
        "title": "Vois où écoutent tes fans",
        "text": "Les statistiques de ce bloc incluent les clics ventilés par plateforme (Spotify, Apple Music, YouTube Music, Deezer, …)."
      },
      {
        "title": "Sur la même page que les billets",
        "text": "Garde merch, dates de tournée et pot à pourboires sur le même profil pour que le smart link ne soit pas une impasse."
      }
    ],
    id: [
      {
        "title": "Tempel sekali",
        "text": "Tempel URL lagu atau album dari platform yang didukung; Bitlink menyusun kartu multi-platform dengan artwork dan cuplikan jika tersedia."
      },
      {
        "title": "Lihat di mana penggemar mendengarkan",
        "text": "Statistik blok ini mencakup klik per platform (Spotify, Apple Music, YouTube Music, Deezer, …)."
      },
      {
        "title": "Halaman yang sama dengan tiket",
        "text": "Simpan merchandise, jadwal, dan tip di profil yang sama agar smart link tidak jadi jalan buntu."
      }
    ],
  },
};

export const FEATURE_EXTRA_FAQS: Record<FeatureId, Record<SiteLang, LandingFaq[]>> = {
  "qr-codes": {
    en: [
      {
        q: "Can I put my logo in the QR?",
        a: "You can place your profile photo in the center of PNG codes from the dashboard. Keep enough quiet zone and contrast so scanners still read it.",
      },
      {
        q: "Are scans counted?",
        a: "Scans that open the short link are recorded as clicks on that short link (day, country, device, source).",
      },
    ],
    es: [
      {
        q: "¿Puedo poner mi logo en el QR?",
        a: "Puedes poner tu foto de perfil al centro de los códigos PNG desde el panel. Deja suficiente margen y contraste para que se lean bien.",
      },
      {
        q: "¿Se cuentan los escaneos?",
        a: "Los escaneos que abren el link corto se registran como clics de ese link (día, país, dispositivo, origen).",
      },
    ],
    pt: [
      {
        q: "Posso colocar meu logo no QR?",
        a: "Você pode colocar a foto de perfil no centro dos códigos PNG pelo painel. Deixe margem e contraste suficientes para a leitura.",
      },
      {
        q: "As leituras são contadas?",
        a: "As leituras que abrem o link curto são registradas como cliques desse link (dia, país, dispositivo, origem).",
      },
    ],
    tr: [
      {
        "q": "QR’ıma logomu koyabilir miyim?",
        "a": "Panelden PNG kodların ortasına profil fotoğrafını yerleştirebilirsin. Tarayıcıların yine de okuyabilmesi için yeterli boşluk ve kontrast bırak."
      },
      {
        "q": "Taramalar sayılıyor mu?",
        "a": "Kısa linki açan taramalar, o kısa linkte tıklama olarak kaydedilir (gün, ülke, cihaz, kaynak)."
      }
    ],
    fr: [
      {
        "q": "Puis-je mettre mon logo dans le QR ?",
        "a": "Tu peux placer ta photo de profil au centre des codes PNG depuis le tableau de bord. Garde une zone de silence et un contraste suffisants pour que les lecteurs le scannent encore."
      },
      {
        "q": "Les scans sont-ils comptés ?",
        "a": "Les scans qui ouvrent le lien court sont enregistrés comme des clics sur ce lien court (jour, pays, appareil, source)."
      }
    ],
    id: [
      {
        "q": "Bisakah saya memasang logo di QR?",
        "a": "Kamu bisa memasang foto profil di tengah kode PNG lewat dasbor. Sisakan margin dan kontras yang cukup agar mudah dipindai."
      },
      {
        "q": "Apakah pindaian dihitung?",
        "a": "Pindaian yang membuka link pendek dicatat sebagai klik link tersebut (hari, negara, perangkat, sumber)."
      }
    ],
  },
  analytics: {
    en: [
      {
        q: "Do anonymous short links have stats?",
        a: "Click stats and long-term retention need a free account. Anonymous short links are kept for 60 days.",
      },
      {
        q: "Can I add Google Analytics or Meta Pixel?",
        a: "Yes, you can attach them to your public profile for your own tags alongside Bitlink's dashboard.",
      },
    ],
    es: [
      {
        q: "¿Los links cortos anónimos tienen estadísticas?",
        a: "Las estadísticas de clics y la retención a largo plazo requieren una cuenta gratis. Los links cortos anónimos se conservan 60 días.",
      },
      {
        q: "¿Puedo agregar Google Analytics o Meta Pixel?",
        a: "Sí, puedes vincularlos a tu perfil público para tus propias etiquetas, además del panel de Bitlink.",
      },
    ],
    pt: [
      {
        q: "Links curtos anônimos têm estatísticas?",
        a: "Estatísticas de cliques e retenção de longo prazo pedem uma conta grátis. Links curtos anônimos ficam 60 dias.",
      },
      {
        q: "Posso adicionar Google Analytics ou Meta Pixel?",
        a: "Sim, você pode vinculá-los ao perfil público para as suas próprias tags, além do painel do Bitlink.",
      },
    ],
    tr: [
      {
        "q": "Anonim kısa linklerin istatistikleri var mı?",
        "a": "Tıklama istatistikleri ve uzun süreli saklama ücretsiz hesap gerektirir. Anonim kısa linkler 60 gün saklanır."
      },
      {
        "q": "Google Analytics veya Meta Pixel ekleyebilir miyim?",
        "a": "Evet, Bitlink panelinin yanında kendi etiketlerin için herkese açık profiline ekleyebilirsin."
      }
    ],
    fr: [
      {
        "q": "Les liens courts anonymes ont-ils des statistiques ?",
        "a": "Les statistiques de clics et la conservation à long terme nécessitent un compte gratuit. Les liens courts anonymes sont conservés 60 jours."
      },
      {
        "q": "Puis-je ajouter Google Analytics ou Meta Pixel ?",
        "a": "Oui, tu peux les associer à ton profil public pour tes propres balises à côté du tableau de bord Bitlink."
      }
    ],
    id: [
      {
        "q": "Apakah link pendek tanpa akun punya statistik?",
        "a": "Statistik klik dan penyimpanan jangka panjang memerlukan akun gratis. Link pendek tanpa akun disimpan 60 hari."
      },
      {
        "q": "Bisakah saya menambahkan Google Analytics atau Meta Pixel?",
        "a": "Bisa, kamu dapat menghubungkannya ke profil publik untuk tag milikmu sendiri, selain dasbor Bitlink."
      }
    ],
  },
  "custom-domain": {
    en: [
      {
        q: "What DNS records do I need?",
        a: "A TXT record to prove ownership and a CNAME from your subdomain to Bitlink. Exact values are shown in Settings after you enter the domain.",
      },
      {
        q: "Who issues the HTTPS certificate?",
        a: "You enable HTTPS/SSL at your DNS or hosting provider for that subdomain.",
      },
    ],
    es: [
      {
        q: "¿Qué registros DNS necesito?",
        a: "Un TXT para demostrar que es tuyo y un CNAME del subdominio hacia Bitlink. Los valores exactos aparecen en Ajustes después de ingresar el dominio.",
      },
      {
        q: "¿Quién emite el certificado HTTPS?",
        a: "Activas HTTPS/SSL en tu proveedor de DNS o hosting para ese subdominio.",
      },
    ],
    pt: [
      {
        q: "Quais registros DNS preciso?",
        a: "Um TXT para provar a propriedade e um CNAME do subdomínio para o Bitlink. Os valores exatos aparecem em Configurações depois de informar o domínio.",
      },
      {
        q: "Quem emite o certificado HTTPS?",
        a: "Você ativa HTTPS/SSL no provedor de DNS ou hospedagem para esse subdomínio.",
      },
    ],
    tr: [
      {
        "q": "Hangi DNS kayıtlarına ihtiyacım var?",
        "a": "Sahipliği kanıtlamak için bir TXT kaydı ve alt alan adından Bitlink’e bir CNAME. Tam değerler, alan adını girdikten sonra Ayarlar’da gösterilir."
      },
      {
        "q": "HTTPS sertifikasını kim veriyor?",
        "a": "O alt alan adı için HTTPS/SSL’i DNS veya barındırma sağlayıcında sen etkinleştirirsin."
      }
    ],
    fr: [
      {
        "q": "Quels enregistrements DNS me faut-il ?",
        "a": "Un enregistrement TXT pour prouver la propriété et un CNAME de ton sous-domaine vers Bitlink. Les valeurs exactes s’affichent dans Paramètres après avoir saisi le domaine."
      },
      {
        "q": "Qui délivre le certificat HTTPS ?",
        "a": "Tu actives le HTTPS/SSL chez ton fournisseur DNS ou d’hébergement pour ce sous-domaine."
      }
    ],
    id: [
      {
        "q": "Record DNS apa yang saya perlukan?",
        "a": "Satu TXT untuk membuktikan kepemilikan dan satu CNAME dari subdomain ke Bitlink. Nilai persisnya muncul di Pengaturan setelah kamu memasukkan domain."
      },
      {
        "q": "Siapa yang menerbitkan sertifikat HTTPS?",
        "a": "Kamu mengaktifkan HTTPS/SSL di penyedia DNS atau hosting untuk subdomain tersebut."
      }
    ],
  },
  "music-smart-link": {
    en: [
      {
        q: "Do I need a distributor account inside Bitlink?",
        a: "No. Paste a public store link; Bitlink builds the card. It works with releases from any distributor.",
      },
      {
        q: "Can the card sit next to YouTube embeds?",
        a: "Yes. Mix release blocks with YouTube/Spotify embeds, ticket links and products on one page.",
      },
    ],
    es: [
      {
        q: "¿Necesito una cuenta de distribuidora dentro de Bitlink?",
        a: "No. Pegas un link público de una tienda; Bitlink arma la tarjeta. Funciona con lanzamientos de cualquier distribuidora.",
      },
      {
        q: "¿La tarjeta puede ir junto a embeds de YouTube?",
        a: "Sí. Combina bloques de lanzamiento con embeds de YouTube/Spotify, entradas y productos en una sola página.",
      },
    ],
    pt: [
      {
        q: "Preciso de conta de distribuidora dentro do Bitlink?",
        a: "Não. Cole um link público de uma loja; o Bitlink monta o card. Funciona com lançamentos de qualquer distribuidora.",
      },
      {
        q: "O card pode ficar junto de embeds do YouTube?",
        a: "Sim. Combine blocos de lançamento com embeds do YouTube/Spotify, ingressos e produtos numa só página.",
      },
    ],
    tr: [
      {
        "q": "Bitlink içinde bir dağıtımcı hesabına ihtiyacım var mı?",
        "a": "Hayır. Herkese açık bir platform linki yapıştır; Bitlink kartı oluşturur. Her dağıtımcının çıkışlarıyla çalışır."
      },
      {
        "q": "Kart YouTube gömmelerinin yanında durabilir mi?",
        "a": "Evet. Çıkış bloklarını YouTube/Spotify gömmeleri, bilet linkleri ve ürünlerle tek sayfada karıştırabilirsin."
      }
    ],
    fr: [
      {
        "q": "Ai-je besoin d’un compte distributeur dans Bitlink ?",
        "a": "Non. Colle un lien public de plateforme ; Bitlink construit la carte. Cela fonctionne avec les sorties de n’importe quel distributeur."
      },
      {
        "q": "La carte peut-elle côtoyer des intégrations YouTube ?",
        "a": "Oui. Mélange des blocs de sortie avec des intégrations YouTube/Spotify, des liens de billets et des produits sur une seule page."
      }
    ],
    id: [
      {
        "q": "Apakah saya perlu akun distributor di Bitlink?",
        "a": "Tidak. Tempel link publik dari platform musik; Bitlink menyusun kartunya. Berfungsi untuk rilisan dari distributor mana pun."
      },
      {
        "q": "Bisakah kartu ditampilkan bersama embed YouTube?",
        "a": "Bisa. Gabungkan blok rilisan dengan embed YouTube/Spotify, tiket, dan produk dalam satu halaman."
      }
    ],
  },
};

/** Landing example profile id (from components/landing/examples) used as product UI preview. */
export const SOLUTION_PREVIEW: Partial<Record<SolutionId, string>> = {
  restaurants: "chef",
  musicians: "music",
  shops: "fitness",
  creators: "photo",
  whatsapp: "fitness",
  events: "music",
  print: "chef",
};

export const FEATURE_PREVIEW: Partial<Record<FeatureId, string>> = {
  "qr-codes": "chef",
  analytics: "fitness",
  "custom-domain": "photo",
  "music-smart-link": "music",
};
