import type { Article } from "../../types";

const article: Article = {
  lang: "es",
  key: "link-whatsapp",
  slug: "como-crear-un-link-de-whatsapp",
  category: "guias",
  title: "Cómo crear un link de WhatsApp con mensaje predefinido (wa.me)",
  seoTitle: "Cómo crear un link de WhatsApp con mensaje (wa.me)",
  description: "Arma un link de chat con wa.me: formato del número, mensaje codificado, QR y cómo contar los toques.",
  published: "2026-12-15",
  keywords: [
    "link de whatsapp",
    "link wa.me",
    "crear link de whatsapp",
    "link de whatsapp con mensaje",
    "chat con un clic"
  ],
  tldr: "Un link de WhatsApp es `https://wa.me/` más el **número completo en formato internacional** (sin ceros, paréntesis ni guiones). Agrega `?text=` y un mensaje **codificado** para dejar el chat listo. Usa nuestro [generador gratis](/es/generador-link-whatsapp) y acorta el resultado con Bitlink para contar los toques.",
  takeaways: [
    "Formato: https://wa.me/ + código de país + número.",
    "Mensaje: agrega ?text= y codifica los espacios como %20.",
    "Sin número (wa.me/?text=) la persona elige el contacto.",
    "Acórtalo para contar cuántas personas lo tocan."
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
      text: "El formato"
    },
    {
      type: "table",
      head: [
        "Objetivo",
        "Link"
      ],
      rows: [
        [
          "Chat con tu número",
          "https://wa.me/1XXXXXXXXXX"
        ],
        [
          "Chat con mensaje listo",
          "https://wa.me/1XXXXXXXXXX?text=Hola%20que%20tal"
        ],
        [
          "Compartir un mensaje (elige el contacto)",
          "https://wa.me/?text=Mira%20esto"
        ]
      ]
    },
    {
      type: "p",
      text: "El número va en formato internacional, sin ceros, paréntesis ni guiones: `https://wa.me/1XXXXXXXXXX`, no `https://wa.me/+001-(XXX)XXXXXXX`."
    },
    {
      type: "h2",
      text: "Paso a paso"
    },
    {
      type: "steps",
      name: "Cómo crear un link de WhatsApp",
      items: [
        {
          title: "Escribe el número",
          text: "Código de país más número, solo dígitos."
        },
        {
          title: "Escribe el mensaje",
          text: "Corto y concreto, por ejemplo el producto por el que preguntan."
        },
        {
          title: "Codifícalo",
          text: "Los espacios pasan a %20. El [generador de link de WhatsApp](/es/generador-link-whatsapp) lo hace por ti."
        },
        {
          title: "Pruébalo",
          text: "Abre el link en tu teléfono y en WhatsApp Web antes de compartirlo."
        },
        {
          title: "Acórtalo y mide",
          text: "Pégalo en el [acortador de Bitlink](/acortador-de-links) para ver cuántas personas lo tocan."
        }
      ]
    },
    {
      type: "h2",
      text: "Dónde usarlo"
    },
    {
      type: "ul",
      items: [
        "En la bio de Instagram, TikTok o YouTube, como botón de tu [página Bitlink](/es/link-en-bio).",
        "En un QR sobre un volante, una vidriera o una carta.",
        "En la firma de correo y en botones de tu web.",
        "En una publicación o volante, con un link distinto por canal."
      ]
    },
    {
      type: "callout",
      tone: "tip",
      text: "Crea un link por lugar (volante, bio, anuncio) y acorta cada uno. Las estadísticas te dirán cuál trae conversaciones."
    },
    {
      type: "cta",
      title: "Crea tu link de WhatsApp",
      text: "Gratis, sin cuenta.",
      href: "/es/generador-link-whatsapp",
      label: "Abrir el generador"
    }
  ],
  faqs: [
    {
      q: "¿Qué es un link wa.me?",
      a: "Un link de chat con un clic: al tocarlo se abre una conversación con ese número, aunque no lo tengan guardado."
    },
    {
      q: "¿Necesito WhatsApp Business?",
      a: "No. Según el centro de ayuda de WhatsApp, el chat con un clic funciona con cualquier número."
    },
    {
      q: "¿Cómo agrego un mensaje?",
      a: "Agrega ?text= y el mensaje codificado después del número."
    }
  ],
  related: [
    "link-en-bio-en-whatsapp-business",
    "medir-clics-desde-whatsapp",
    "como-crear-un-bitlink"
  ]
};

export default article;
