import type { SiteLang } from "@/lib/i18n/site";

/** Industry / use-case landings (/solutions/{slug}, /es/soluciones/{slug}, /pt/solucoes/{slug}). */
export type SolutionId = "restaurants" | "musicians" | "shops" | "creators";

export type Solution = {
  slug: string;
  nav: string;
  title: string;
  description: string;
  h1: string;
  lead: string;
  benefits: { title: string; text: string }[];
  steps: string[];
  faqs: { q: string; a: string }[];
  /** Blog slugs in the same language */
  guides: { slug: string; label: string }[];
};

export const SOLUTION_IDS: SolutionId[] = ["restaurants", "musicians", "shops", "creators"];

export const SOLUTION_IMAGE: Record<SolutionId, string> = {
  "restaurants": "/landing/1504674900247-0877df9cc836-900x1100.webp",
  "musicians": "/landing/1459749411175-04bf5292ceea-900x600.webp",
  "shops": "/landing/1490481651871-ab68de25d43d-360x440.webp",
  "creators": "/landing/1517841905240-472988babdf9-360x440.webp"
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
    }
  }
};

const BASE: Record<SiteLang, string> = { en: "/solutions", es: "/es/soluciones", pt: "/pt/solucoes" };

export function solutionPath(id: SolutionId, lang: SiteLang): string {
  return `${BASE[lang]}/${SOLUTIONS[id][lang].slug}`;
}

export function solutionBySlug(slug: string, lang: SiteLang): SolutionId | undefined {
  return SOLUTION_IDS.find((id) => SOLUTIONS[id][lang].slug === slug);
}
