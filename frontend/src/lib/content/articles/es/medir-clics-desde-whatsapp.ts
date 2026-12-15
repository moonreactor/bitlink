import type { Article } from "../../types";

const article: Article = {
  lang: "es",
  key: "medir-whatsapp",
  slug: "medir-clics-desde-whatsapp",
  category: "guias",
  title: "Cómo saber cuántas personas hacen clic en tus links por WhatsApp",
  seoTitle: "Medir clics desde WhatsApp (agrega ?src=whatsapp)",
  description: "WhatsApp no envía el origen, así que los clics parecen directos. Etiqueta los links con ?src=whatsapp y verás “whatsapp” en tus estadísticas de Bitlink.",
  published: "2026-12-15",
  keywords: [
    "medir clics whatsapp",
    "estadísticas link whatsapp",
    "utm whatsapp",
    "contar clics link whatsapp"
  ],
  tldr: "Las visitas que llegan desde WhatsApp suelen aparecer como **directas** porque la app no envía el origen. Agrega **`?src=whatsapp`** a tu dirección de Bitlink, o usa el **botón de WhatsApp** del panel, y tus estadísticas marcarán esas visitas como **“whatsapp”**. Funciona para tu página, sus links y los links cortos.",
  takeaways: [
    "Agrega ?src=whatsapp al link que compartes.",
    "Usa etiquetas distintas por lugar: src=grupo-ventas, src=estado.",
    "Las etiquetas son minúsculas, números, - y _, hasta 24 caracteres.",
    "Revisa el desglose de orígenes en tus estadísticas."
  ],
  cover: {
    src: "/landing/1517841905240-472988babdf9-360x440.webp",
    alt: "Persona sosteniendo un teléfono"
  },
  body: [
    {
      type: "callout",
      tone: "note",
      text: "Bitlink no tiene relación con WhatsApp ni con Meta. Los datos de WhatsApp salen de su [Centro de ayuda](https://faq.whatsapp.com/), consultado el 15 de diciembre de 2026; los menús pueden cambiar con las actualizaciones."
    },
    {
      type: "h2",
      text: "El problema"
    },
    {
      type: "p",
      text: "Cuando alguien toca un link dentro de WhatsApp, la app no le dice al sitio de dónde vino la visita. La analítica lo cuenta como tráfico directo, mezclado con quienes escribieron la dirección."
    },
    {
      type: "h2",
      text: "La solución: una etiqueta en el link"
    },
    {
      type: "p",
      text: "Agrega `?src=` y una palabra corta. Ejemplos: `bitlink.click/tunombre?src=whatsapp`, `bitlink.click/promo?src=grupo-ventas`. Bitlink registra esa palabra como origen."
    },
    {
      type: "table",
      head: [
        "Dónde compartes",
        "Ejemplo de link"
      ],
      rows: [
        [
          "Perfil de empresa",
          "bitlink.click/tunombre?src=perfil"
        ],
        [
          "Grupo de clientes",
          "bitlink.click/tunombre?src=grupo-clientes"
        ],
        [
          "Difusión o chat",
          "bitlink.click/promo?src=chats"
        ],
        [
          "Botón de WhatsApp del panel",
          "Agrega ?src=whatsapp por ti"
        ]
      ]
    },
    {
      type: "steps",
      name: "Cómo medir WhatsApp",
      items: [
        {
          title: "Crea el link",
          text: "Tu página o un [link corto](/acortador-de-links) por campaña."
        },
        {
          title: "Agrega la etiqueta",
          text: "`?src=` más una palabra, o usa el botón de WhatsApp del panel."
        },
        {
          title: "Compártelo",
          text: "Pégalo en el chat, el grupo o el perfil de empresa."
        },
        {
          title: "Lee las estadísticas",
          text: "Abre el panel y mira el desglose de orígenes (referrers)."
        }
      ]
    },
    {
      type: "callout",
      tone: "note",
      text: "La etiqueta funciona para visitas a tu página Bitlink, clics en sus links y links cortos. El destino de un link corto no recibe la etiqueta. Para parámetros UTM en Google Analytics usa el [generador de UTM](/es/generador-utm)."
    },
    {
      type: "cta",
      title: "Mira tus orígenes",
      text: "Estadísticas gratis, sin planes.",
      href: "/es/soluciones/whatsapp",
      label: "Bitlink para WhatsApp"
    }
  ],
  faqs: [
    {
      q: "¿Por qué los clics de WhatsApp aparecen como directos?",
      a: "La app no envía el origen, así que el sitio no sabe de dónde vino la visita."
    },
    {
      q: "¿Puedo usar cualquier palabra?",
      a: "Minúsculas, números, guiones y guiones bajos, hasta 24 caracteres."
    },
    {
      q: "¿Sirve con Google Analytics?",
      a: "Para Google Analytics usa parámetros UTM. La etiqueta ?src= es para tus estadísticas de Bitlink."
    }
  ],
  related: [
    "como-crear-un-link-de-whatsapp",
    "fijar-varios-links-en-un-grupo-de-whatsapp",
    "metricas-link-en-bio"
  ]
};

export default article;
