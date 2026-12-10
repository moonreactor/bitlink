import type { Article } from "../../types";

const article: Article = {
  lang: "es",
  key: "vista-previa-link-corto",
  slug: "como-saber-a-donde-lleva-un-link-corto",
  category: "guias",
  title: "Cómo saber a dónde lleva un link corto antes de abrirlo",
  seoTitle: "Cómo saber a dónde lleva un link corto sin hacer clic",
  description: "Los links cortos ocultan el destino. Cómo verlo antes de abrirlo: el truco del + en Bitlink, expansores de links y señales de alerta.",
  published: "2026-12-10",
  keywords: [
    "a dónde lleva un link corto",
    "ver link acortado sin abrirlo",
    "expandir link corto",
    "es seguro este link",
    "revisar un link antes de abrirlo"
  ],
  tldr: "Para ver a dónde lleva un link corto de **Bitlink**, **agrega un + al final** (`bitlink.click/codigo+`): ves el destino y quién lo compartió sin visitarlo. En otros acortadores, usa un **expansor de links** o pregunta a quien te lo mandó. Si llega sin que lo esperes y pide contraseña o pago, no lo abras.",
  takeaways: [
    "Suma + a cualquier link corto de Bitlink para ver la vista previa.",
    "Usa un expansor para otros acortadores.",
    "Mira el dominio, no solo el diseño de la página.",
    "Link inesperado más urgencia es señal de alerta."
  ],
  cover: {
    src: "/landing/1460925895917-afdab827c52f-360x440.webp",
    alt: "Laptop mostrando un panel de analítica con gráficos de clics"
  },
  body: [
    {
      type: "h2",
      text: "Vista previa de un link de Bitlink con +"
    },
    {
      type: "steps",
      name: "Cómo ver a dónde lleva un link de Bitlink",
      items: [
        {
          title: "Copia el link corto",
          text: "Por ejemplo `bitlink.click/promo`, sin tocarlo todavía."
        },
        {
          title: "Agrega + al final",
          text: "`bitlink.click/promo+`"
        },
        {
          title: "Lee la vista previa",
          text: "Ves la dirección de destino, la fecha de creación y quién lo compartió, con insignia de verificado si la cuenta lo está."
        },
        {
          title: "Continúa solo si coincide",
          text: "Toca continuar cuando el destino sea el que esperabas."
        }
      ]
    },
    {
      type: "h2",
      text: "Otros acortadores"
    },
    {
      type: "p",
      text: "Pega el link en un expansor de links, que sigue la redirección por ti y muestra la dirección final. También puedes consultarlo en el verificador de estado del sitio de Google Safe Browsing."
    },
    {
      type: "h2",
      text: "Señales de alerta"
    },
    {
      type: "ul",
      items: [
        "**Urgencia:** “tu cuenta se cierra hoy”.",
        "**Dominios parecidos:** una letra de más o una terminación distinta.",
        "**Piden contraseñas, códigos o pagos** apenas abres.",
        "**Remitente desconocido**, o un amigo escribiendo raro."
      ]
    },
    {
      type: "h2",
      text: "Si compartes links cortos"
    },
    {
      type: "p",
      text: "Hazlos confiables: usa un final legible, di a dónde llevan y avisa que pueden sumar + para comprobarlo. Bitlink además bloquea destinos marcados por Google Safe Browsing."
    },
    {
      type: "cta",
      title: "Links cortos que se pueden revisar",
      text: "Gratis, con final personalizado y vista previa incluida.",
      href: "/acortador-de-links",
      label: "Acortar un link"
    }
  ],
  faqs: [
    {
      q: "¿Cómo veo a dónde lleva un link corto sin abrirlo?",
      a: "En Bitlink, agregando un + al final. En otros acortadores, con un expansor de links."
    },
    {
      q: "¿Son seguros los links cortos?",
      a: "Tan seguros como su destino. Revísalo, mira el dominio y no escribas contraseñas desde un link inesperado."
    },
    {
      q: "¿Qué hace el + al final de un link de Bitlink?",
      a: "Abre una vista previa con el destino, la fecha y quién lo compartió, en vez de redirigir."
    }
  ],
  related: [
    "por-que-bitly-muestra-anuncios",
    "como-ver-cuantos-clics-tiene-un-link-corto",
    "como-crear-un-bitlink"
  ]
};

export default article;
