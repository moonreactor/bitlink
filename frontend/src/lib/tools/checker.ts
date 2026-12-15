import type { SiteLang } from "@/lib/i18n/site";
import type { Solution } from "@/lib/solutions";

export const CHECKER_TOOL: Record<SiteLang, Solution> = {
  en: {
    slug: "short-link-checker",
    nav: "Short link checker",
    title: "Bitlink Short Link Checker: see where a link goes | Bitlink",
    description: "Paste a bitlink.click link and see its destination and who created it, without opening it or counting a click. Free.",
    "h1": "See where a Bitlink goes before you open it",
    lead: "Paste a bitlink.click link to check its destination, title and creator. No click is counted.",
    benefits: [
      {
        title: "Check before you click",
        text: "See the real destination of a bitlink.click link."
      },
      {
        title: "Nothing is counted",
        text: "Checking doesn't add a click to the link's stats."
      },
      {
        title: "Who made it",
        text: "Shows the creator's name when they have a public profile."
      },
      {
        title: "Same as adding +",
        text: "Adding + at the end of any bitlink.click link does the same."
      }
    ],
    steps: [
      "Paste the bitlink.click link.",
      "Press Check.",
      "Read the destination and the creator.",
      "Open it only if you trust the destination."
    ],
    faqs: [
      {
        q: "Does it work with other shorteners?",
        a: "No. It only checks bitlink.click links."
      },
      {
        q: "Does checking count as a click?",
        a: "No. The preview doesn't record a click."
      },
      {
        q: "Are Bitlink destinations scanned?",
        a: "Bitlink blocks destinations flagged by Google Safe Browsing when a link is created, but always check the destination yourself."
      }
    ],
    guides: [
      {
        slug: "how-to-check-where-a-short-link-goes",
        label: "How to check where a short link goes"
      }
    ]
  },
  es: {
    slug: "verificador-de-links-cortos",
    nav: "Verificador de links cortos",
    title: "Verificador de links cortos de Bitlink: mira a dónde lleva | Bitlink",
    description: "Pega un link de bitlink.click y mira su destino y quién lo creó, sin abrirlo ni contar un clic. Gratis.",
    "h1": "Mira a dónde lleva un Bitlink antes de abrirlo",
    lead: "Pega un link de bitlink.click para ver su destino, título y creador. No se cuenta ningún clic.",
    benefits: [
      {
        title: "Revisa antes de tocar",
        text: "Mira el destino real de un link de bitlink.click."
      },
      {
        title: "No se cuenta nada",
        text: "Revisar no suma un clic a las estadísticas del link."
      },
      {
        title: "Quién lo creó",
        text: "Muestra el nombre del creador si tiene perfil público."
      },
      {
        title: "Igual que agregar +",
        text: "Agregar + al final de cualquier link de bitlink.click hace lo mismo."
      }
    ],
    steps: [
      "Pega el link de bitlink.click.",
      "Pulsa Revisar.",
      "Lee el destino y el creador.",
      "Ábrelo solo si confías en el destino."
    ],
    faqs: [
      {
        q: "¿Sirve con otros acortadores?",
        a: "No. Solo revisa links de bitlink.click."
      },
      {
        q: "¿Revisar cuenta como clic?",
        a: "No. La vista previa no registra un clic."
      },
      {
        q: "¿Se analizan los destinos de Bitlink?",
        a: "Bitlink bloquea al crear un link los destinos marcados por Google Safe Browsing, pero revisa siempre el destino por tu cuenta."
      }
    ],
    guides: [
      {
        slug: "como-saber-a-donde-lleva-un-link-corto",
        label: "Cómo saber a dónde lleva un link corto"
      }
    ]
  },
  pt: {
    slug: "verificador-de-links-curtos",
    nav: "Verificador de links curtos",
    title: "Verificador de links curtos do Bitlink: veja para onde leva | Bitlink",
    description: "Cole um link bitlink.click e veja o destino e quem criou, sem abrir nem contar um clique. Grátis.",
    "h1": "Veja para onde um Bitlink leva antes de abrir",
    lead: "Cole um link bitlink.click para ver o destino, o título e o criador. Nenhum clique é contado.",
    benefits: [
      {
        title: "Confira antes de clicar",
        text: "Veja o destino real de um link bitlink.click."
      },
      {
        title: "Nada é contado",
        text: "Conferir não soma um clique nas estatísticas do link."
      },
      {
        title: "Quem criou",
        text: "Mostra o nome do criador quando ele tem perfil público."
      },
      {
        title: "Igual a adicionar +",
        text: "Adicionar + ao fim de qualquer link bitlink.click faz o mesmo."
      }
    ],
    steps: [
      "Cole o link bitlink.click.",
      "Toque em Verificar.",
      "Leia o destino e o criador.",
      "Abra só se confiar no destino."
    ],
    faqs: [
      {
        q: "Funciona com outros encurtadores?",
        a: "Não. Só verifica links bitlink.click."
      },
      {
        q: "Verificar conta como clique?",
        a: "Não. A prévia não registra clique."
      },
      {
        q: "Os destinos do Bitlink são analisados?",
        a: "O Bitlink bloqueia, ao criar o link, destinos sinalizados pelo Google Safe Browsing, mas confira sempre o destino por conta própria."
      }
    ],
    guides: [
      {
        slug: "como-saber-para-onde-um-link-curto-leva",
        label: "Como saber para onde um link curto leva"
      }
    ]
  },
  tr: {
    "slug": "kisa-link-kontrol",
    "nav": "Kısa link kontrolü",
    "title": "Bitlink kısa link kontrolü: bir linkin nereye gittiğini gör | Bitlink",
    "description": "Bir bitlink.click linkini yapıştır, açmadan ve tıklama saydırmadan hedefini ve oluşturanı gör. Ücretsiz.",
    "h1": "Bir Bitlink’i açmadan önce nereye gittiğini gör",
    "lead": "Hedefini, başlığını ve oluşturanını kontrol etmek için bir bitlink.click linki yapıştır. Hiçbir tıklama sayılmaz.",
    "benefits": [
      {
        "title": "Tıklamadan önce kontrol et",
        "text": "Bir bitlink.click linkinin gerçek hedefini gör."
      },
      {
        "title": "Hiçbir şey sayılmaz",
        "text": "Kontrol, linkin istatistiklerine tıklama eklemez."
      },
      {
        "title": "Kim oluşturdu",
        "text": "Herkese açık profili varsa oluşturanın adını gösterir."
      },
      {
        "title": "+ eklemekle aynı",
        "text": "Herhangi bir bitlink.click linkinin sonuna + eklemek aynı işi yapar."
      }
    ],
    "steps": [
      "bitlink.click linkini yapıştır.",
      "Kontrol et’e bas.",
      "Hedefi ve oluşturanı oku.",
      "Yalnızca hedefe güveniyorsan aç."
    ],
    "faqs": [
      {
        "q": "Diğer kısaltıcılarla da çalışır mı?",
        "a": "Hayır. Yalnızca bitlink.click linklerini kontrol eder."
      },
      {
        "q": "Kontrol etmek tıklama sayılır mı?",
        "a": "Hayır. Önizleme hiçbir tıklama kaydetmez."
      },
      {
        "q": "Bitlink hedefleri taranıyor mu?",
        "a": "Bitlink, link oluşturulurken Google Safe Browsing’in işaretlediği hedefleri engeller; yine de hedefi her zaman kendin kontrol et."
      }
    ],
    "guides": [{"slug": "bio-linki-nedir", "label": "Bio linki nedir"}, {"slug": "utm-parametreleri-nedir", "label": "UTM parametreleri nedir"}]
  },
  fr: {
    "slug": "verificateur-de-liens-courts",
    "nav": "Vérificateur de liens courts",
    "title": "Vérificateur de liens courts Bitlink : vois où mène un lien | Bitlink",
    "description": "Colle un lien bitlink.click et vois sa destination et son créateur, sans l’ouvrir ni compter un clic. Gratuit.",
    "h1": "Vois où mène un Bitlink avant de l’ouvrir",
    "lead": "Colle un lien bitlink.click pour vérifier sa destination, son titre et son créateur. Aucun clic n’est compté.",
    "benefits": [
      {
        "title": "Vérifie avant de cliquer",
        "text": "Vois la vraie destination d’un lien bitlink.click."
      },
      {
        "title": "Rien n’est compté",
        "text": "La vérification n’ajoute aucun clic aux statistiques du lien."
      },
      {
        "title": "Qui l’a créé",
        "text": "Affiche le nom du créateur lorsqu’il a un profil public."
      },
      {
        "title": "Pareil qu’en ajoutant +",
        "text": "Ajouter + à la fin de n’importe quel lien bitlink.click fait la même chose."
      }
    ],
    "steps": [
      "Colle le lien bitlink.click.",
      "Appuie sur Vérifier.",
      "Lis la destination et le créateur.",
      "N’ouvre-le que si tu fais confiance à la destination."
    ],
    "faqs": [
      {
        "q": "Ça marche avec d’autres raccourcisseurs ?",
        "a": "Non. Il ne vérifie que les liens bitlink.click."
      },
      {
        "q": "Vérifier compte-t-il comme un clic ?",
        "a": "Non. L’aperçu n’enregistre aucun clic."
      },
      {
        "q": "Les destinations Bitlink sont-elles analysées ?",
        "a": "Bitlink bloque les destinations signalées par Google Safe Browsing à la création d’un lien, mais vérifie toujours toi-même la destination."
      }
    ],
    "guides": []
  },
  id: {
    "slug": "cek-link-pendek",
    "nav": "Cek link pendek",
    "title": "Cek link pendek Bitlink: lihat tujuannya | Bitlink",
    "description": "Tempel link bitlink.click dan lihat tujuan serta pembuatnya, tanpa membukanya dan tanpa menambah klik. Gratis.",
    "h1": "Lihat ke mana Bitlink mengarah sebelum membukanya",
    "lead": "Tempel link bitlink.click untuk melihat tujuan, judul, dan pembuatnya. Tidak ada klik yang dihitung.",
    "benefits": [
      {
        "title": "Cek sebelum klik",
        "text": "Lihat tujuan sebenarnya dari link bitlink.click."
      },
      {
        "title": "Tidak dihitung",
        "text": "Mengecek tidak menambah klik di statistik link."
      },
      {
        "title": "Siapa pembuatnya",
        "text": "Menampilkan nama pembuat jika ia punya profil publik."
      },
      {
        "title": "Sama seperti menambahkan +",
        "text": "Menambahkan + di akhir link bitlink.click mana pun memberi hasil yang sama."
      }
    ],
    "steps": [
      "Tempel link bitlink.click.",
      "Ketuk Cek.",
      "Baca tujuan dan pembuatnya.",
      "Buka hanya jika kamu memercayai tujuannya."
    ],
    "faqs": [
      {
        "q": "Apakah bisa untuk pemendek link lain?",
        "a": "Tidak. Hanya mengecek link bitlink.click."
      },
      {
        "q": "Apakah mengecek dihitung sebagai klik?",
        "a": "Tidak. Pratinjau tidak mencatat klik."
      },
      {
        "q": "Apakah tujuan link Bitlink diperiksa?",
        "a": "Saat link dibuat, Bitlink memblokir tujuan yang ditandai oleh Google Safe Browsing, tapi selalu periksa sendiri tujuannya."
      }
    ],
    "guides": []
  }
};
