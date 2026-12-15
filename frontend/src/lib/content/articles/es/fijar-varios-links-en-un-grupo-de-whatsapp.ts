import type { Article } from "../../types";

const article: Article = {
  lang: "es",
  key: "fijar-links-whatsapp",
  slug: "fijar-varios-links-en-un-grupo-de-whatsapp",
  category: "guias",
  title: "Cómo compartir varios links en un grupo de WhatsApp con un solo mensaje fijado",
  seoTitle: "Fijar varios links en un grupo de WhatsApp (un solo link)",
  description: "Reúne tus links en una página Bitlink, envía ese único link a un grupo de WhatsApp y fíjalo para que quede arriba del chat.",
  published: "2026-12-15",
  keywords: [
    "links en grupo de whatsapp",
    "fijar link whatsapp",
    "fijar mensaje grupo whatsapp",
    "varios links en uno whatsapp"
  ],
  tldr: "WhatsApp permite fijar **hasta cuatro mensajes** en un chat durante **24 horas, 7 días o siempre**. En vez de fijar diez links, ponlos en una **página Bitlink**, envía ese único link al grupo y fíjalo. Los miembros tocan una vez y ven todo.",
  takeaways: [
    "Un link fijado rinde más que una lista que se pierde al subir el chat.",
    "El fijado dura 24 horas, 7 días o siempre, hasta cuatro mensajes.",
    "En grupos, los administradores deciden si los miembros pueden fijar.",
    "Quien se une después no ve los mensajes fijados antes de entrar."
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
      text: "Por qué un solo link"
    },
    {
      type: "p",
      text: "Los grupos de clases, equipos, comunidades o ventas se llenan rápido y una lista de links se pierde. Un link que abre una página con tu formulario, catálogo, horarios y redes sigue siendo útil, y puedes editar la página sin enviar otro mensaje."
    },
    {
      type: "h2",
      text: "Paso a paso"
    },
    {
      type: "steps",
      name: "Cómo fijar un solo link para un grupo",
      items: [
        {
          title: "Crea tu página Bitlink",
          text: "Agrega links por secciones: horarios, formulario, catálogo, mapa y redes. Empieza en [Bitlink](/register)."
        },
        {
          title: "Copia tu link para WhatsApp",
          text: "En el panel usa el botón de WhatsApp, o agrega `?src=whatsapp` a tu dirección. Así las estadísticas muestran esas visitas como “whatsapp”."
        },
        {
          title: "Envíalo al grupo",
          text: "Pega el link en el chat con una explicación de una línea."
        },
        {
          title: "Fija el mensaje",
          text: "Mantén presionado (o pasa el cursor en el escritorio), elige Fijar y escoge 24 horas, 7 días o Siempre."
        },
        {
          title: "Actualiza la página, no el mensaje",
          text: "Cambia los links de tu página Bitlink cuando algo cambie."
        }
      ]
    },
    {
      type: "h2",
      text: "Quién puede fijar"
    },
    {
      type: "p",
      text: "Los administradores pueden permitir que los miembros fijen mensajes: abre el grupo, entra en Permisos del grupo y activa o desactiva Editar la configuración del grupo. WhatsApp también muestra a todos un mensaje del sistema con quién fijó qué."
    },
    {
      type: "callout",
      tone: "warn",
      title: "Quienes entran después",
      text: "Las personas que se unen después de enviado el mensaje no lo ven fijado. Reenvía el link de vez en cuando."
    },
    {
      type: "h2",
      text: "Ideas según el grupo"
    },
    {
      type: "table",
      head: [
        "Grupo",
        "Qué va en la página"
      ],
      rows: [
        [
          "Clase o curso",
          "Horarios, materiales, formulario, contacto de soporte"
        ],
        [
          "Negocio local",
          "Catálogo, horarios, mapa, formulario de pedido, Instagram"
        ],
        [
          "Comunidad",
          "Reglas, eventos, link de donaciones, otros canales"
        ],
        [
          "Equipo",
          "Documentos compartidos, calendario, herramientas"
        ]
      ]
    },
    {
      type: "cta",
      title: "Crea tu página",
      text: "Un link para todo el grupo. Gratis.",
      href: "/es/soluciones/whatsapp",
      label: "Bitlink para WhatsApp"
    }
  ],
  faqs: [
    {
      q: "¿Cuántos mensajes puedo fijar?",
      a: "Hasta cuatro en un chat, según el centro de ayuda de WhatsApp."
    },
    {
      q: "¿Cuánto dura un mensaje fijado?",
      a: "24 horas, 7 días o siempre, según lo que elijas."
    },
    {
      q: "¿Los miembros pueden fijar mensajes?",
      a: "Solo si los administradores lo permiten en Permisos del grupo."
    }
  ],
  related: [
    "como-crear-un-link-de-whatsapp",
    "medir-clics-desde-whatsapp",
    "que-es-un-link-en-bio"
  ]
};

export default article;
