import type { SiteLang } from "@/lib/i18n/site";
import type { Solution } from "@/lib/solutions";
import { CHECKER_TOOL } from "./checker";
import { WHATSAPP_TOOL } from "./whatsapp";

/** Free tools that work without an account. */
export type ToolId = "qr" | "utm" | "whatsapp" | "checker";

export const TOOL_IDS: ToolId[] = ["qr", "utm", "whatsapp", "checker"];

export const TOOLS: Record<ToolId, Record<SiteLang, Solution>> = {
  qr: {
    en: {
      slug: "qr-code-generator",
      nav: "QR code generator",
      title: "Free QR Code Generator: PNG and SVG, no sign-up | Bitlink",
      description: "Create a QR code for any web address, pick the colors and download PNG or SVG. Free, no account, nothing saved.",
      "h1": "Free QR code generator",
      lead: "Paste a web address, choose your colors and download. No account needed.",
      benefits: [
        {
          title: "No sign-up",
          text: "Generate and download right away."
        },
        {
          title: "Print ready",
          text: "SVG scales to any size."
        },
        {
          title: "Static code",
          text: "The address is inside the code, so it doesn't depend on a short link."
        },
        {
          title: "Need to edit it later?",
          text: "Make a short link in a free account and get its QR code instead."
        }
      ],
      steps: [
        "Paste the full address, starting with https://.",
        "Pick colors with strong contrast.",
        "Download PNG or SVG.",
        "Test it with your phone before printing."
      ],
      faqs: [
        {
          q: "Do these QR codes expire?",
          a: "No. A static code contains the address itself, so it works while that page exists."
        },
        {
          q: "Can I change the destination later?",
          a: "Not with a static code. Use a short link from a free account for an editable one."
        },
        {
          q: "Do you store my address?",
          a: "The generator creates the image and doesn't save a link or record in an account."
        }
      ],
      guides: [
        {
          slug: "editable-dynamic-qr-code",
          label: "Static vs editable QR codes"
        }
      ]
    },
    es: {
      slug: "generador-qr",
      nav: "Generador de QR",
      title: "Generador de códigos QR gratis: PNG y SVG, sin registro | Bitlink",
      description: "Crea un código QR para cualquier dirección web, elige los colores y descárgalo en PNG o SVG. Gratis, sin cuenta y sin guardar nada.",
      "h1": "Generador de códigos QR gratis",
      lead: "Pega una dirección web, elige tus colores y descarga. No necesitas cuenta.",
      benefits: [
        {
          title: "Sin registro",
          text: "Genera y descarga al instante."
        },
        {
          title: "Listo para imprimir",
          text: "El SVG se agranda sin perder calidad."
        },
        {
          title: "Código estático",
          text: "La dirección va dentro del código, no depende de un link corto."
        },
        {
          title: "¿Quieres editarlo después?",
          text: "Crea un link corto con una cuenta gratis y usa su QR."
        }
      ],
      steps: [
        "Pega la dirección completa, que empiece con https://.",
        "Elige colores con buen contraste.",
        "Descarga en PNG o SVG.",
        "Pruébalo con tu teléfono antes de imprimir."
      ],
      faqs: [
        {
          q: "¿Estos códigos QR vencen?",
          a: "No. Un código estático contiene la dirección, así que funciona mientras la página exista."
        },
        {
          q: "¿Puedo cambiar el destino después?",
          a: "No con un código estático. Para uno editable usa un link corto de una cuenta gratis."
        },
        {
          q: "¿Guardan mi dirección?",
          a: "El generador crea la imagen y no guarda un link ni un registro en ninguna cuenta."
        }
      ],
      guides: [
        {
          slug: "codigo-qr-editable",
          label: "QR estático o editable"
        }
      ]
    },
    pt: {
      slug: "gerador-de-qr-code",
      nav: "Gerador de QR code",
      title: "Gerador de QR code grátis: PNG e SVG, sem cadastro | Bitlink",
      description: "Crie um QR code para qualquer endereço, escolha as cores e baixe em PNG ou SVG. Grátis, sem conta e sem salvar nada.",
      "h1": "Gerador de QR code grátis",
      lead: "Cole um endereço, escolha as cores e baixe. Não precisa de conta.",
      benefits: [
        {
          title: "Sem cadastro",
          text: "Gere e baixe na hora."
        },
        {
          title: "Pronto para imprimir",
          text: "O SVG aumenta sem perder qualidade."
        },
        {
          title: "Código estático",
          text: "O endereço fica dentro do código, sem depender de link curto."
        },
        {
          title: "Quer editar depois?",
          text: "Crie um link curto numa conta grátis e use o QR dele."
        }
      ],
      steps: [
        "Cole o endereço completo, começando com https://.",
        "Escolha cores com bom contraste.",
        "Baixe em PNG ou SVG.",
        "Teste com o celular antes de imprimir."
      ],
      faqs: [
        {
          q: "Esses QR codes expiram?",
          a: "Não. Um código estático contém o endereço, então funciona enquanto a página existir."
        },
        {
          q: "Posso mudar o destino depois?",
          a: "Não com um código estático. Para um editável, use um link curto de uma conta grátis."
        },
        {
          q: "Vocês guardam o meu endereço?",
          a: "O gerador cria a imagem e não salva link nem registro em nenhuma conta."
        }
      ],
      guides: [
        {
          slug: "codigo-qr-editavel",
          label: "QR estático ou editável"
        }
      ]
    },
    tr: {
      "slug": "qr-kod-olusturucu",
      "nav": "QR kod oluşturucu",
      "title": "Ücretsiz QR kod oluşturucu: PNG ve SVG, üyelik yok | Bitlink",
      "description": "Herhangi bir web adresi için QR kod oluştur, renkleri seç ve PNG ya da SVG olarak indir. Ücretsiz, hesapsız, hiçbir şey kaydedilmez.",
      "h1": "Ücretsiz QR kod oluşturucu",
      "lead": "Bir web adresi yapıştır, renklerini seç ve indir. Hesap gerekmez.",
      "benefits": [
        {
          "title": "Üyelik yok",
          "text": "Hemen oluştur ve indir."
        },
        {
          "title": "Baskıya hazır",
          "text": "SVG, kalitesi bozulmadan her boyuta uyar."
        },
        {
          "title": "Statik kod",
          "text": "Adres kodun içinde: hiçbir kısa linke bağlı değil."
        },
        {
          "title": "Sonra değiştirmek mi istiyorsun?",
          "text": "Ücretsiz hesapta bir kısa link oluştur ve onun QR kodunu kullan."
        }
      ],
      "steps": [
        "Adresin tamamını https:// ile başlayarak yapıştır.",
        "Yüksek kontrastlı renkler seç.",
        "PNG ya da SVG olarak indir.",
        "Basmadan önce telefonunla test et."
      ],
      "faqs": [
        {
          "q": "Bu QR kodların süresi dolar mı?",
          "a": "Hayır. Statik kod adresin kendisini taşır: o sayfa var olduğu sürece çalışır."
        },
        {
          "q": "Hedefi sonradan değiştirebilir miyim?",
          "a": "Statik kodla hayır. Değiştirilebilir bir kod için ücretsiz hesaptaki bir kısa linki kullan."
        },
        {
          "q": "Adresimi saklıyor musunuz?",
          "a": "Oluşturucu görseli üretir; hesaba hiçbir link veya veri kaydetmez."
        }
      ],
      "guides": [{"slug": "restoranlar-icin-qr-menu", "label": "Restoranlar için QR menü"}, {"slug": "bio-linki-nedir", "label": "Bio linki nedir"}]
    },
    fr: {
      "slug": "generateur-de-qr-code",
      "nav": "Générateur de QR code",
      "title": "Générateur de QR code gratuit : PNG et SVG, sans inscription | Bitlink",
      "description": "Crée un QR code pour n’importe quelle adresse web, choisis les couleurs et télécharge-le en PNG ou SVG. Gratuit, sans compte, rien n’est enregistré.",
      "h1": "Générateur de QR code gratuit",
      "lead": "Colle une adresse web, choisis tes couleurs et télécharge. Aucun compte nécessaire.",
      "benefits": [
        {
          "title": "Sans inscription",
          "text": "Génère et télécharge tout de suite."
        },
        {
          "title": "Prêt à imprimer",
          "text": "Le SVG s’adapte à toutes les tailles sans perdre en qualité."
        },
        {
          "title": "Code statique",
          "text": "L’adresse est dans le code lui-même : il ne dépend d’aucun lien court."
        },
        {
          "title": "Besoin de le modifier plus tard ?",
          "text": "Crée un lien court dans un compte gratuit et utilise son QR code à la place."
        }
      ],
      "steps": [
        "Colle l’adresse complète, en commençant par https://.",
        "Choisis des couleurs très contrastées.",
        "Télécharge le PNG ou le SVG.",
        "Teste-le avec ton téléphone avant d’imprimer."
      ],
      "faqs": [
        {
          "q": "Ces QR codes expirent-ils ?",
          "a": "Non. Un code statique contient l’adresse elle-même : il fonctionne tant que cette page existe."
        },
        {
          "q": "Puis-je changer la destination plus tard ?",
          "a": "Pas avec un code statique. Utilise un lien court d’un compte gratuit pour en avoir un modifiable."
        },
        {
          "q": "Conservez-vous mon adresse ?",
          "a": "Le générateur crée l’image et n’enregistre ni lien ni donnée dans un compte."
        }
      ],
      "guides": []
    },
    id: {
      "slug": "generator-kode-qr",
      "nav": "Generator kode QR",
      "title": "Generator kode QR gratis: PNG dan SVG, tanpa daftar | Bitlink",
      "description": "Buat kode QR untuk alamat apa pun, pilih warnanya, dan unduh dalam PNG atau SVG. Gratis, tanpa akun, dan tanpa menyimpan apa pun.",
      "h1": "Generator kode QR gratis",
      "lead": "Tempel alamat, pilih warna, lalu unduh. Tidak perlu akun.",
      "benefits": [
        {
          "title": "Tanpa daftar",
          "text": "Buat dan unduh langsung."
        },
        {
          "title": "Siap cetak",
          "text": "SVG bisa diperbesar tanpa kehilangan kualitas."
        },
        {
          "title": "Kode statis",
          "text": "Alamat tersimpan di dalam kode, tanpa bergantung pada link pendek."
        },
        {
          "title": "Mau bisa diubah nanti?",
          "text": "Buat link pendek di akun gratis dan pakai kode QR-nya."
        }
      ],
      "steps": [
        "Tempel alamat lengkap, diawali https://.",
        "Pilih warna dengan kontras yang baik.",
        "Unduh dalam PNG atau SVG.",
        "Uji dengan ponsel sebelum mencetak."
      ],
      "faqs": [
        {
          "q": "Apakah kode QR ini bisa kedaluwarsa?",
          "a": "Tidak. Kode statis berisi alamatnya, jadi tetap berfungsi selama halamannya ada."
        },
        {
          "q": "Bisakah tujuannya diubah nanti?",
          "a": "Tidak untuk kode statis. Untuk kode yang bisa diubah, pakai link pendek dari akun gratis."
        },
        {
          "q": "Apakah alamat saya disimpan?",
          "a": "Generator hanya membuat gambar dan tidak menyimpan link atau catatan apa pun di akun mana pun."
        }
      ],
      "guides": []
    }
  },
  utm: {
    en: {
      slug: "utm-builder",
      nav: "UTM builder",
      title: "Free UTM Builder: campaign URL generator | Bitlink",
      description: "Build campaign URLs with utm_source, utm_medium and utm_campaign. Free, runs in your browser, no account.",
      "h1": "Free UTM builder",
      lead: "Fill in the fields and copy your tagged URL. Everything happens in your browser.",
      benefits: [
        {
          title: "Consistent names",
          text: "Lowercase and underscores keep your reports tidy."
        },
        {
          title: "Private",
          text: "Nothing you type is sent to us."
        },
        {
          title: "Keeps your URL",
          text: "Existing parameters and anchors stay."
        },
        {
          title: "Make it short",
          text: "Shorten the result before sharing it."
        }
      ],
      steps: [
        "Paste the destination address.",
        "Add source, medium and campaign.",
        "Copy the generated URL.",
        "Shorten it and share one per channel."
      ],
      faqs: [
        {
          q: "What are UTM parameters?",
          a: "Tags at the end of a URL that tell your analytics tool where the visit came from."
        },
        {
          q: "Which fields are required?",
          a: "Source, medium and campaign are the usual minimum."
        }
      ],
      guides: [
        {
          slug: "what-are-utm-parameters",
          label: "What are UTM parameters"
        }
      ]
    },
    es: {
      slug: "generador-utm",
      nav: "Generador de UTM",
      title: "Generador de UTM gratis para tus campañas | Bitlink",
      description: "Arma URLs de campaña con utm_source, utm_medium y utm_campaign. Gratis, funciona en tu navegador y sin cuenta.",
      "h1": "Generador de UTM gratis",
      lead: "Completa los campos y copia tu URL etiquetada. Todo ocurre en tu navegador.",
      benefits: [
        {
          title: "Nombres consistentes",
          text: "Minúsculas y guiones bajos mantienen ordenados los reportes."
        },
        {
          title: "Privado",
          text: "Nada de lo que escribes se nos envía."
        },
        {
          title: "Respeta tu URL",
          text: "Se conservan los parámetros y anclas que ya tenía."
        },
        {
          title: "Acórtala",
          text: "Acorta el resultado antes de compartirlo."
        }
      ],
      steps: [
        "Pega la dirección de destino.",
        "Agrega fuente, medio y campaña.",
        "Copia la URL generada.",
        "Acórtala y comparte una por canal."
      ],
      faqs: [
        {
          q: "¿Qué son los parámetros UTM?",
          a: "Etiquetas al final de una URL que le dicen a tu herramienta de analítica de dónde vino la visita."
        },
        {
          q: "¿Qué campos son obligatorios?",
          a: "Fuente, medio y campaña son el mínimo habitual."
        }
      ],
      guides: [
        {
          slug: "que-son-los-parametros-utm",
          label: "Qué son los parámetros UTM"
        }
      ]
    },
    pt: {
      slug: "gerador-utm",
      nav: "Gerador de UTM",
      title: "Gerador de UTM grátis para suas campanhas | Bitlink",
      description: "Monte URLs de campanha com utm_source, utm_medium e utm_campaign. Grátis, roda no navegador e sem conta.",
      "h1": "Gerador de UTM grátis",
      lead: "Preencha os campos e copie a URL marcada. Tudo acontece no seu navegador.",
      benefits: [
        {
          title: "Nomes consistentes",
          text: "Minúsculas e underscores deixam os relatórios organizados."
        },
        {
          title: "Privado",
          text: "Nada do que você digita é enviado para nós."
        },
        {
          title: "Mantém a sua URL",
          text: "Parâmetros e âncoras existentes continuam."
        },
        {
          title: "Encurte",
          text: "Encurte o resultado antes de compartilhar."
        }
      ],
      steps: [
        "Cole o endereço de destino.",
        "Adicione origem, mídia e campanha.",
        "Copie a URL gerada.",
        "Encurte e divulgue uma por canal."
      ],
      faqs: [
        {
          q: "O que são parâmetros UTM?",
          a: "Marcações no fim da URL que dizem à ferramenta de análise de onde veio a visita."
        },
        {
          q: "Quais campos são obrigatórios?",
          a: "Origem, mídia e campanha são o mínimo usual."
        }
      ],
      guides: [
        {
          slug: "o-que-sao-parametros-utm",
          label: "O que são parâmetros UTM"
        }
      ]
    },
    tr: {
      "slug": "utm-olusturucu",
      "nav": "UTM oluşturucu",
      "title": "Kampanyaların için ücretsiz UTM oluşturucu | Bitlink",
      "description": "utm_source, utm_medium ve utm_campaign ile kampanya URL’leri oluştur. Ücretsiz, tarayıcında çalışır, hesap gerekmez.",
      "h1": "Ücretsiz UTM oluşturucu",
      "lead": "Alanları doldur ve etiketli URL’ni kopyala. Her şey tarayıcında olur.",
      "benefits": [
        {
          "title": "Tutarlı adlandırma",
          "text": "Küçük harf ve alt çizgi raporlarını düzenli tutar."
        },
        {
          "title": "Gizli",
          "text": "Yazdığın hiçbir şey bize gönderilmez."
        },
        {
          "title": "URL’ni korur",
          "text": "Mevcut parametreler ve bağlantı çapaları korunur."
        },
        {
          "title": "Kısalt",
          "text": "Paylaşmadan önce sonucu kısalt."
        }
      ],
      "steps": [
        "Hedef adresi yapıştır.",
        "Kaynağı, ortamı ve kampanyayı ekle.",
        "Oluşan URL’yi kopyala.",
        "Kısalt ve her kanal için birer tane paylaş."
      ],
      "faqs": [
        {
          "q": "UTM parametreleri nedir?",
          "a": "Bir URL’nin sonuna eklenen, analiz aracına ziyaretin nereden geldiğini söyleyen etiketlerdir."
        },
        {
          "q": "Hangi alanlar zorunlu?",
          "a": "Genelde en az kaynak, ortam ve kampanya kullanılır."
        }
      ],
      "guides": [{"slug": "utm-parametreleri-nedir", "label": "UTM parametreleri nedir"}, {"slug": "magaza-olmadan-instagramdan-satis", "label": "Mağaza olmadan Instagram’dan satış"}]
    },
    fr: {
      "slug": "generateur-utm",
      "nav": "Générateur d’UTM",
      "title": "Générateur d’UTM gratuit pour tes campagnes | Bitlink",
      "description": "Construis des URL de campagne avec utm_source, utm_medium et utm_campaign. Gratuit, fonctionne dans ton navigateur, sans compte.",
      "h1": "Générateur d’UTM gratuit",
      "lead": "Remplis les champs et copie ton URL balisée. Tout se passe dans ton navigateur.",
      "benefits": [
        {
          "title": "Des noms cohérents",
          "text": "Les minuscules et les tirets bas gardent tes rapports bien rangés."
        },
        {
          "title": "Privé",
          "text": "Rien de ce que tu saisis ne nous est envoyé."
        },
        {
          "title": "Respecte ton URL",
          "text": "Les paramètres et ancres existants sont conservés."
        },
        {
          "title": "Raccourcis-la",
          "text": "Raccourcis le résultat avant de le partager."
        }
      ],
      "steps": [
        "Colle l’adresse de destination.",
        "Ajoute la source, le support et la campagne.",
        "Copie l’URL générée.",
        "Raccourcis-la et partages-en une par canal."
      ],
      "faqs": [
        {
          "q": "Que sont les paramètres UTM ?",
          "a": "Des balises placées à la fin d’une URL qui indiquent à ton outil d’analyse d’où vient la visite."
        },
        {
          "q": "Quels champs sont obligatoires ?",
          "a": "La source, le support et la campagne sont le minimum habituel."
        }
      ],
      "guides": []
    },
    id: {
      "slug": "generator-utm",
      "nav": "Generator UTM",
      "title": "Generator UTM gratis untuk kampanye kamu | Bitlink",
      "description": "Susun URL kampanye dengan utm_source, utm_medium, dan utm_campaign. Gratis, berjalan di browser, tanpa akun.",
      "h1": "Generator UTM gratis",
      "lead": "Isi kolomnya lalu salin URL yang sudah ditandai. Semuanya terjadi di browser kamu.",
      "benefits": [
        {
          "title": "Penamaan konsisten",
          "text": "Huruf kecil dan garis bawah membuat laporan tetap rapi."
        },
        {
          "title": "Privat",
          "text": "Tidak ada yang kamu ketik dikirim ke kami."
        },
        {
          "title": "URL kamu tetap utuh",
          "text": "Parameter dan anchor yang sudah ada tetap dipertahankan."
        },
        {
          "title": "Pendekkan",
          "text": "Pendekkan hasilnya sebelum dibagikan."
        }
      ],
      "steps": [
        "Tempel alamat tujuan.",
        "Tambahkan sumber, media, dan kampanye.",
        "Salin URL yang dihasilkan.",
        "Pendekkan dan sebarkan satu per kanal."
      ],
      "faqs": [
        {
          "q": "Apa itu parameter UTM?",
          "a": "Penanda di akhir URL yang memberi tahu alat analitik dari mana kunjungan berasal."
        },
        {
          "q": "Kolom mana yang wajib?",
          "a": "Sumber, media, dan kampanye adalah minimum yang biasa dipakai."
        }
      ],
      "guides": [{"slug": "apa-itu-parameter-utm", "label": "Apa itu parameter UTM"}]
    }
  },
  whatsapp: WHATSAPP_TOOL,
  checker: CHECKER_TOOL
};

const PREFIX: Record<SiteLang, string> = { en: "", es: "/es", pt: "/pt", id: "/id", fr: "/fr", tr: "/tr" };

export function toolPath(id: ToolId, lang: SiteLang): string {
  return `${PREFIX[lang]}/${TOOLS[id][lang].slug}`;
}
