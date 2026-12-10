import type { Article } from "../../types";

const article: Article = {
  lang: "es",
  key: "bitlink-vs-tinyurl",
  slug: "bitlink-vs-tinyurl",
  category: "comparativas",
  title: "Bitlink vs TinyURL: límites gratis, precios y funciones",
  seoTitle: "Bitlink vs TinyURL (2026): límites y precios",
  description: "El plan gratis de TinyURL incluye 30 links por mes; Pro cuesta US$9 al mes con pago anual. Comparación con Bitlink, que no tiene planes pagos.",
  published: "2026-12-10",
  keywords: [
    "bitlink vs tinyurl",
    "alternativa a tinyurl",
    "alternativa gratis a tinyurl",
    "tinyurl precios"
  ],
  tldr: "**TinyURL** ofrece un plan gratis con **30 links por mes** y Pro desde **US$9 al mes** (US$108 al año). **Bitlink** es gratis, sin cupo mensual de links con cuenta, y suma una página de link en bio. TinyURL conviene si necesitas links cortos con **tu propio dominio**.",
  takeaways: [
    "Compara el límite mensual de links, no solo el precio.",
    "Bitlink no tiene planes pagos.",
    "No hace falta borrar tus links anteriores para cambiar.",
    "Los links cortos con dominio propio son un punto a favor de TinyURL."
  ],
  cover: {
    src: "/landing/1460925895917-afdab827c52f-360x440.webp",
    alt: "Laptop con un panel de estadísticas"
  },
  body: [
    {
      type: "callout",
      tone: "note",
      text: "**Aclaración:** Bitlink es nuestro producto. Los datos de TinyURL salen de su [página de precios](https://tinyurl.com/app/pricing), consultada el 10 de diciembre de 2026. Precios y límites pueden cambiar."
    },
    {
      type: "h2",
      text: "Comparación rápida"
    },
    {
      type: "table",
      head: [
        "Función",
        "Bitlink",
        "TinyURL"
      ],
      rows: [
        [
          "Precio mensual",
          "Gratis, sin planes pagos",
          "Gratis; Pro US$9/mes con pago anual"
        ],
        [
          "Links por mes gratis",
          "Sin cupo mensual con cuenta",
          "30"
        ],
        [
          "Links cortos con tu dominio",
          "No (bitlink.click)",
          "Sí: 1 dominio en Free, 3 en Pro"
        ],
        [
          "Página de link en bio",
          "Incluida",
          "No figura en la página de precios"
        ],
        [
          "Uso sin cuenta",
          "Sí; los links anónimos se borran a los 60 días",
          "No verificado"
        ]
      ]
    },
    {
      type: "h2",
      text: "Cuándo conviene Bitlink"
    },
    {
      type: "ul",
      items: [
        "Creas más de unas decenas de links al mes y no quieres pagar suscripción.",
        "Además quieres link en bio, QR y UTM en la misma cuenta.",
        "Quieres destinos por dispositivo o país sin costo."
      ]
    },
    {
      type: "h2",
      text: "Cuándo conviene TinyURL"
    },
    {
      type: "ul",
      items: [
        "Necesitas links cortos con tu propio dominio.",
        "Necesitas crear decenas de miles de links en lote.",
        "Tu empresa exige un SLA de disponibilidad (figura en Enterprise)."
      ]
    },
    {
      type: "h2",
      text: "Cómo pasar tus links"
    },
    {
      type: "steps",
      name: "Cómo pasar tus links",
      items: [
        {
          title: "Anota tus links activos",
          text: "Guarda cada destino y dónde está publicado el link corto anterior."
        },
        {
          title: "Créalos en Bitlink",
          text: "Elige los finales que quieras y agrega UTM."
        },
        {
          title: "Reemplaza lo que puedas",
          text: "Actualiza bios, publicaciones e impresiones nuevas. Mantén los anteriores mientras sigan impresos."
        }
      ]
    },
    {
      type: "cta",
      title: "Crea un link corto",
      text: "Gratis, con o sin cuenta.",
      href: "/acortador-de-links",
      label: "Acortar un link"
    }
  ],
  faqs: [
    {
      q: "¿Bitlink es una alternativa gratis a TinyURL?",
      a: "Sí. Bitlink no tiene planes pagos ni cupo mensual de links para cuentas."
    },
    {
      q: "¿Cuántos links incluye el plan gratis de TinyURL?",
      a: "30 por mes, según su página de precios el 10 de diciembre de 2026."
    }
  ],
  related: [
    "alternativas-gratis-a-bitly",
    "acortador-de-links-gratis-sin-limite",
    "bitlink-vs-cuttly"
  ]
};

export default article;
