import type { SiteLang } from "@/lib/i18n/site";
import type { Solution } from "@/lib/solutions";

export const WHATSAPP_TOOL: Record<SiteLang, Solution> = {
  en: {
    slug: "whatsapp-link-generator",
    nav: "WhatsApp link generator",
    title: "Free WhatsApp Link Generator (wa.me) with message and QR | Bitlink",
    description: "Create a click-to-chat WhatsApp link with a pre-filled message and a QR code. Free, no account, runs in your browser.",
    "h1": "Free WhatsApp link generator",
    lead: "Type the number and a message to get a wa.me link and a QR code that open a chat in one tap.",
    benefits: [
      {
        title: "Click to chat",
        text: "People tap the link and a chat with your number opens, without saving your contact."
      },
      {
        title: "Message ready",
        text: "Pre-fill the text so customers send what you need to know."
      },
      {
        title: "QR included",
        text: "Put it on a flyer, a window or a menu."
      },
      {
        title: "Short and trackable",
        text: "Shorten it with Bitlink to see how many people tap it."
      }
    ],
    steps: [
      "Enter the country code and the number, without zeros, spaces or dashes.",
      "Optionally write the message people will send.",
      "Copy the link or download the QR code.",
      "Shorten it with Bitlink if you want to count clicks."
    ],
    faqs: [
      {
        q: "What does a WhatsApp link look like?",
        a: "It is https://wa.me/ followed by the full number in international format, for example https://wa.me/1XXXXXXXXXX. A message is added with ?text= and must be URL-encoded. This generator does it for you."
      },
      {
        q: "Do I need a WhatsApp Business account?",
        a: "No. Click to chat works with any WhatsApp number, according to WhatsApp's help center."
      },
      {
        q: "Is the number stored?",
        a: "The link is built in your browser. Only the QR image is created on our server from the link, and nothing is saved."
      }
    ],
    guides: [
      {
        slug: "create-a-whatsapp-link",
        label: "How to create a WhatsApp link with a message"
      },
      {
        slug: "track-clicks-from-whatsapp",
        label: "Track clicks from WhatsApp"
      }
    ]
  },
  es: {
    slug: "generador-link-whatsapp",
    nav: "Generador de link de WhatsApp",
    title: "Generador de link de WhatsApp (wa.me) gratis con mensaje y QR | Bitlink",
    description: "Crea un link de WhatsApp con mensaje predefinido y un código QR. Gratis, sin cuenta y en tu navegador.",
    "h1": "Generador de link de WhatsApp gratis",
    lead: "Escribe el número y un mensaje para obtener un link wa.me y un QR que abren un chat con un toque.",
    benefits: [
      {
        title: "Chat con un toque",
        text: "La persona toca el link y se abre un chat con tu número, sin guardar tu contacto."
      },
      {
        title: "Mensaje listo",
        text: "Predefine el texto para que tus clientes envíen lo que necesitas saber."
      },
      {
        title: "QR incluido",
        text: "Ponlo en un volante, una vidriera o una carta."
      },
      {
        title: "Corto y medible",
        text: "Acórtalo con Bitlink para ver cuántas personas lo tocan."
      }
    ],
    steps: [
      "Escribe el código de país y el número, sin ceros, espacios ni guiones.",
      "Si quieres, escribe el mensaje que enviarán.",
      "Copia el link o descarga el QR.",
      "Acórtalo con Bitlink si quieres contar los clics."
    ],
    faqs: [
      {
        q: "¿Cómo es un link de WhatsApp?",
        a: "Es https://wa.me/ seguido del número completo en formato internacional, por ejemplo https://wa.me/1XXXXXXXXXX. El mensaje se agrega con ?text= y debe ir codificado. Este generador lo hace por ti."
      },
      {
        q: "¿Necesito WhatsApp Business?",
        a: "No. El chat con un clic funciona con cualquier número de WhatsApp, según el centro de ayuda de WhatsApp."
      },
      {
        q: "¿Guardan el número?",
        a: "El link se arma en tu navegador. Solo la imagen del QR se crea en nuestro servidor a partir del link, y no se guarda nada."
      }
    ],
    guides: [
      {
        slug: "como-crear-un-link-de-whatsapp",
        label: "Cómo crear un link de WhatsApp con mensaje"
      },
      {
        slug: "medir-clics-desde-whatsapp",
        label: "Medir los clics que llegan desde WhatsApp"
      }
    ]
  },
  pt: {
    slug: "gerador-link-whatsapp",
    nav: "Gerador de link do WhatsApp",
    title: "Gerador de link do WhatsApp (wa.me) grátis com mensagem e QR | Bitlink",
    description: "Crie um link do WhatsApp com mensagem pronta e um QR code. Grátis, sem conta e no seu navegador.",
    "h1": "Gerador de link do WhatsApp grátis",
    lead: "Digite o número e uma mensagem para obter um link wa.me e um QR code que abrem uma conversa com um toque.",
    benefits: [
      {
        title: "Conversa com um toque",
        text: "A pessoa toca no link e abre uma conversa com o seu número, sem salvar o contato."
      },
      {
        title: "Mensagem pronta",
        text: "Deixe o texto preenchido para o cliente enviar o que você precisa saber."
      },
      {
        title: "QR incluído",
        text: "Coloque em um panfleto, na vitrine ou no cardápio."
      },
      {
        title: "Curto e medível",
        text: "Encurte com o Bitlink para ver quantas pessoas tocam."
      }
    ],
    steps: [
      "Digite o código do país e o número, sem zeros, espaços ou traços.",
      "Se quiser, escreva a mensagem que será enviada.",
      "Copie o link ou baixe o QR code.",
      "Encurte com o Bitlink se quiser contar os cliques."
    ],
    faqs: [
      {
        q: "Como é um link do WhatsApp?",
        a: "É https://wa.me/ seguido do número completo em formato internacional, por exemplo https://wa.me/1XXXXXXXXXX. A mensagem entra com ?text= e precisa estar codificada. Este gerador faz isso por você."
      },
      {
        q: "Preciso do WhatsApp Business?",
        a: "Não. O clique para conversar funciona com qualquer número de WhatsApp, segundo a central de ajuda do WhatsApp."
      },
      {
        q: "Vocês guardam o número?",
        a: "O link é montado no seu navegador. Só a imagem do QR é criada no nosso servidor a partir do link, e nada é salvo."
      }
    ],
    guides: [
      {
        slug: "como-criar-um-link-do-whatsapp",
        label: "Como criar um link do WhatsApp com mensagem"
      },
      {
        slug: "medir-cliques-do-whatsapp",
        label: "Medir os cliques que chegam do WhatsApp"
      }
    ]
  },
  tr: {
    "slug": "whatsapp-link-olusturucu",
    "nav": "WhatsApp link oluşturucu",
    "title": "Ücretsiz WhatsApp link oluşturucu (wa.me), mesaj ve QR ile | Bitlink",
    "description": "Hazır mesajlı ve QR kodlu bir WhatsApp “sohbet için tıkla” linki oluştur. Ücretsiz, hesapsız, tarayıcında çalışır.",
    "h1": "Ücretsiz WhatsApp link oluşturucu",
    "lead": "Numarayı ve bir mesajı gir; tek dokunuşla sohbet başlatan bir wa.me linki ve QR kodu al.",
    "benefits": [
      {
        "title": "Sohbet için tıkla",
        "text": "İnsanlar linke dokunur ve numaranla bir sohbet açılır; rehbere eklemeleri gerekmez."
      },
      {
        "title": "Hazır mesaj",
        "text": "Metni önceden doldur; müşterilerin bilmen gerekenleri sana yazsın."
      },
      {
        "title": "QR dahil",
        "text": "Broşüre, vitrine ya da menüye koy."
      },
      {
        "title": "Kısa ve ölçülebilir",
        "text": "Kaç kişinin dokunduğunu görmek için Bitlink ile kısalt."
      }
    ],
    "steps": [
      "Ülke kodunu ve numarayı sıfır, boşluk ya da tire olmadan gir.",
      "İstersen insanların göndereceği mesajı yaz.",
      "Linki kopyala ya da QR kodunu indir.",
      "Tıklamaları saymak istersen Bitlink ile kısalt."
    ],
    "faqs": [
      {
        "q": "WhatsApp linki neye benzer?",
        "a": "https://wa.me/ ve ardından uluslararası formatta tam numaradır; örneğin Türkiye numarası için https://wa.me/905321234567 (0532 123 45 67 numarasındaki ilk 0 olmadan). Mesaj ?text= ile eklenir ve URL için kodlanmalıdır. Bu oluşturucu bunu senin yerine yapar."
      },
      {
        "q": "WhatsApp Business hesabı gerekli mi?",
        "a": "Hayır. WhatsApp yardım merkezine göre “sohbet için tıkla” herhangi bir WhatsApp numarasıyla çalışır."
      },
      {
        "q": "Numara kaydediliyor mu?",
        "a": "Link tarayıcında oluşturulur. Yalnızca QR görseli, linkten sunucumuzda üretilir ve hiçbir şey kaydedilmez."
      }
    ],
    "guides": [{"slug": "whatsapp-linki-olusturma", "label": "WhatsApp linki oluşturma"}, {"slug": "whatsapp-business-bio-linki", "label": "WhatsApp Business için bio linki"}]
  },
  fr: {
    "slug": "generateur-lien-whatsapp",
    "nav": "Générateur de lien WhatsApp",
    "title": "Générateur de lien WhatsApp gratuit (wa.me) avec message et QR | Bitlink",
    "description": "Crée un lien WhatsApp « cliquer pour discuter » avec un message prérempli et un QR code. Gratuit, sans compte, fonctionne dans ton navigateur.",
    "h1": "Générateur de lien WhatsApp gratuit",
    "lead": "Saisis le numéro et un message pour obtenir un lien wa.me et un QR code qui ouvrent une conversation en un geste.",
    "benefits": [
      {
        "title": "Cliquer pour discuter",
        "text": "Les gens touchent le lien et une conversation avec ton numéro s’ouvre, sans enregistrer ton contact."
      },
      {
        "title": "Message prêt",
        "text": "Préremplis le texte pour que tes clients t’envoient ce que tu as besoin de savoir."
      },
      {
        "title": "QR inclus",
        "text": "Mets-le sur un flyer, une vitrine ou un menu."
      },
      {
        "title": "Court et mesurable",
        "text": "Raccourcis-le avec Bitlink pour voir combien de personnes le touchent."
      }
    ],
    "steps": [
      "Saisis l’indicatif pays et le numéro, sans zéros, espaces ni tirets.",
      "Écris si tu veux le message que les gens enverront.",
      "Copie le lien ou télécharge le QR code.",
      "Raccourcis-le avec Bitlink si tu veux compter les clics."
    ],
    "faqs": [
      {
        "q": "À quoi ressemble un lien WhatsApp ?",
        "a": "C’est https://wa.me/ suivi du numéro complet au format international, par exemple https://wa.me/33612345678 pour un numéro français (06 12 34 56 78 sans le 0 initial). Un message s’ajoute avec ?text= et doit être encodé pour une URL. Ce générateur s’en charge pour toi."
      },
      {
        "q": "Faut-il un compte WhatsApp Business ?",
        "a": "Non. Selon le centre d’aide de WhatsApp, « cliquer pour discuter » fonctionne avec n’importe quel numéro WhatsApp."
      },
      {
        "q": "Le numéro est-il enregistré ?",
        "a": "Le lien est construit dans ton navigateur. Seule l’image du QR est créée sur notre serveur à partir du lien, et rien n’est enregistré."
      }
    ],
    "guides": []
  },
  id: {
    "slug": "buat-link-whatsapp",
    "nav": "Buat link WhatsApp",
    "title": "Buat link WhatsApp (wa.me) gratis dengan pesan dan QR | Bitlink",
    "description": "Buat link WhatsApp dengan pesan otomatis dan kode QR. Gratis, tanpa akun, langsung di browser kamu.",
    "h1": "Buat link WhatsApp gratis",
    "lead": "Masukkan nomor dan pesan untuk mendapatkan link wa.me dan kode QR yang membuka chat dengan sekali ketuk.",
    "benefits": [
      {
        "title": "Chat dengan sekali ketuk",
        "text": "Orang mengetuk link dan langsung membuka chat dengan nomor kamu, tanpa menyimpan kontak."
      },
      {
        "title": "Pesan siap kirim",
        "text": "Isi teksnya sebelumnya agar pelanggan mengirim informasi yang kamu butuhkan."
      },
      {
        "title": "Termasuk QR",
        "text": "Pasang di brosur, etalase, atau menu."
      },
      {
        "title": "Pendek dan terukur",
        "text": "Pendekkan dengan Bitlink untuk melihat berapa orang yang mengetuk."
      }
    ],
    "steps": [
      "Masukkan kode negara dan nomor, tanpa angka 0 di depan, spasi, atau tanda hubung (misalnya 62 812…).",
      "Jika mau, tulis pesan yang akan dikirim.",
      "Salin link-nya atau unduh kode QR.",
      "Pendekkan dengan Bitlink kalau ingin menghitung klik."
    ],
    "faqs": [
      {
        "q": "Seperti apa link WhatsApp itu?",
        "a": "Formatnya https://wa.me/ diikuti nomor lengkap dalam format internasional, misalnya https://wa.me/62812XXXXXXX. Pesan ditambahkan dengan ?text= dan harus dienkode. Generator ini melakukannya untuk kamu."
      },
      {
        "q": "Apakah perlu WhatsApp Business?",
        "a": "Tidak. Fitur klik untuk chat berfungsi dengan nomor WhatsApp mana pun, menurut pusat bantuan WhatsApp."
      },
      {
        "q": "Apakah nomor saya disimpan?",
        "a": "Link disusun di browser kamu. Hanya gambar QR yang dibuat di server kami dari link tersebut, dan tidak ada yang disimpan."
      }
    ],
    "guides": [{"slug": "cara-membuat-link-whatsapp", "label": "Cara membuat link WhatsApp dengan pesan"}]
  }
};
