import type { Article } from "../../types";

const article: Article = {
  lang: "es",
  key: "bitly-gratis",
  slug: "bitly-es-gratis",
  category: "comparativas",
  title: "¿Bitly es gratis? Cómo acortar un link con Bitly, qué incluye el plan gratuito y una alternativa sin límites",
  seoTitle: "¿Bitly es gratis? Límites del plan gratuito (2026)",
  description:
    "Bitly tiene un plan gratuito, pero limitado: 5 links cortos, 2 QR y 3 links personalizados por mes. Cómo acortar un link en Bitly paso a paso y una alternativa gratis.",
  published: "2026-12-03",
  updated: "2026-12-03",
  keywords: [
    "bitly gratis",
    "bitly gratuito",
    "bilty gratuito",
    "acortador de enlaces bitly",
    "bitly acortar link",
    "bilty acortar link",
    "custom link bitly",
    "link personalizado bitly",
    "is bitly free",
    "link acortar gratis",
    "precios bitly",
    "planes bitly",
  ],
  tldr:
    "**Sí, Bitly tiene un plan gratis, pero con cupos chicos**: según su página de precios, el plan Free permite **5 links cortos, 2 códigos QR y 3 links personalizados (back-halves) por mes**, sin historial de clics ni constructor de UTMs. Para acortar un link en Bitly creás una cuenta, tocás **Create new → Link**, pegás la URL y copiás el `bit.ly`. Si necesitás más links gratis, **Bitlink** (bitlink.click, que no es Bitly) acorta links **sin límite y sin registro**.",
  takeaways: [
    "Bitly Free: 5 links, 2 QR y 3 back-halves personalizados por mes.",
    "Para acortar en Bitly necesitás cuenta; el plan pago más barato es Core (USD 10/mes, anual).",
    "“Bilty” es un error de tipeo muy común: el servicio se llama Bitly (bit.ly).",
    "Bitlink acorta gratis, sin cupos y sin registro, con links personalizados al crear una cuenta gratis.",
  ],
  cover: { src: "/landing/1460925895917-afdab827c52f-360x440.webp", alt: "Laptop mostrando un panel de analítica con gráficos de clics" },
  body: [
    {
      type: "callout",
      tone: "note",
      title: "Transparencia",
      text: "Somos Bitlink, un acortador independiente: **no somos Bitly** ni estamos afiliados. Las cifras de Bitly salen de su página de precios (bitly.com/pages/pricing), consultada el 12 de noviembre de 2026. Los planes cambian: verificá antes de pagar.",
    },
    { type: "h2", text: "¿Bitly es gratis? La respuesta corta" },
    {
      type: "p",
      text: "Bitly ofrece un **plan gratuito para probar**, no para usar en campañas reales. Cada mes te deja crear una cantidad fija de links y QR, y cuando llegás al tope tenés que esperar al mes siguiente o pasar a un plan pago.",
    },
    {
      type: "table",
      caption: "Plan gratuito de Bitly según su página de precios (consultada 2026-11-12)",
      head: ["Qué incluye Bitly Free", "Límite"],
      rows: [
        ["Links cortos", "5 por mes"],
        ["Códigos QR", "2 por mes"],
        ["Links personalizados (back-half)", "3 por mes"],
        ["Historial de clics", "No incluido"],
        ["Constructor de UTMs", "No incluido"],
        ["Dominio propio", "No incluido (desde el plan Growth)"],
        ["Precio del siguiente plan", "Core: USD 10/mes con facturación anual"],
      ],
    },
    { type: "h2", text: "Cómo acortar un link con Bitly paso a paso" },
    {
      type: "steps",
      name: "Cómo acortar un link con el acortador de enlaces de Bitly",
      items: [
        { title: "Creá una cuenta", text: "Entrá a bitly.com y registrate. Hoy Bitly pide una cuenta para crear links cortos." },
        { title: "Create new → Link", text: "En el panel tocá **Create new** y elegí **Link**." },
        { title: "Pegá la URL larga", text: "Pegá el enlace que querés acortar en el campo de destino." },
        { title: "Personalizá el final (opcional)", text: "En el campo del back-half podés cambiar el código aleatorio por una palabra, por ejemplo `bit.ly/mipromo`. En el plan gratis esto cuenta contra tus 3 personalizaciones del mes." },
        { title: "Creá y copiá", text: "Tocá **Create** y copiá el link `bit.ly` para compartirlo." },
      ],
    },
    {
      type: "callout",
      tone: "tip",
      text: "La interfaz de Bitly cambia seguido. Si no ves un botón con el mismo nombre, buscá la opción para crear un link nuevo en el menú lateral.",
    },
    { type: "h2", text: "Custom link en Bitly: cómo personalizar el link" },
    {
      type: "p",
      text: "Un **custom link** (o link personalizado) es un link corto con un final legible, como `bit.ly/curso-gratis` en lugar de `bit.ly/3xK9pQa`. En Bitly se llama **back-half personalizado**. Lo podés editar al crear el link o desde el detalle del link. El límite es el problema: **3 por mes en el plan gratis**, y el dominio propio (por ejemplo `tumarca.co/curso`) recién aparece en planes pagos superiores.",
    },
    {
      type: "p",
      text: "En Bitlink, los links personalizados no tienen cupo: con una cuenta gratis elegís el final que quieras (de 2 a 40 caracteres), por ejemplo `bitlink.click/curso-gratis`, y podés editar el destino después.",
    },
    { type: "h2", text: "Precios de Bitly 2026: todos los planes" },
    {
      type: "table",
      caption: "Fuente: bitly.com/pages/pricing, consultada el 2026-11-12 (precios con facturación anual)",
      head: ["", "Free", "Core", "Growth", "Premium"],
      rows: [
        ["Precio", "USD 0", "USD 10/mes", "USD 29/mes", "USD 199/mes"],
        ["Links cortos por mes", "5", "100", "500", "3.000"],
        ["Códigos QR por mes", "2", "5", "10", "200"],
        ["Links personalizados por mes", "3", "100", "500", "3.000"],
        ["Historial de clics", "Ninguno", "30 días", "4 meses", "1 año"],
        ["Dominio propio", "No", "No", "Sí", "Sí"],
      ],
    },
    {
      type: "p",
      text: "Bitlink, en cambio, tiene un solo plan: gratis y sin cupos mensuales.",
    },
    { type: "h2", text: "“Bilty”, “bitly” y “bitlink”: aclaremos los nombres" },
    {
      type: "ul",
      items: [
        "**Bitly** (bit.ly) es el acortador de links de la empresa Bitly. “Bilty” o “bitley” son errores de tipeo frecuentes del mismo nombre.",
        "**Un bitlink**, en minúscula, es como Bitly llama a cada link corto creado en bit.ly.",
        "**Bitlink** (bitlink.click) es otro producto, independiente: un acortador de links gratis y una página de link en bio. Más detalles en [¿qué es Bitlink?](/es/que-es-bitlink).",
      ],
    },
    { type: "h2", text: "Una alternativa para acortar links gratis, sin límites" },
    {
      type: "table",
      head: ["", "Bitly Free", "Bitlink (gratis)"],
      rows: [
        ["Acortar sin crear cuenta", "No", "Sí"],
        ["Links cortos por mes", "5", "Ilimitados"],
        ["Links personalizados", "3 / mes", "Ilimitados (con cuenta gratis)"],
        ["Códigos QR", "2 / mes", "Ilimitados, PNG y SVG"],
        ["Estadísticas de clics", "Sin historial", "Clics por día, país, dispositivo y origen"],
        ["UTMs y reglas por país/dispositivo", "No", "Sí"],
        ["Costo", "USD 0", "USD 0, sin planes pagos"],
      ],
    },
    {
      type: "p",
      text: "Para comparar en detalle, mirá [Bitlink vs Bitly](/es/blog/bitlink-vs-bitly) y las [alternativas gratis a Bitly](/es/blog/alternativas-gratis-a-bitly).",
    },
    {
      type: "cta",
      title: "Acortá un link gratis ahora",
      text: "Sin registro y sin cupos. Creá una cuenta gratis si querés links personalizados y métricas.",
      href: "/acortador-de-links",
      label: "Ir al acortador",
    },
  ],
  faqs: [
    { q: "¿Bitly es gratis?", a: "Bitly tiene un plan gratuito, pero limitado: según su página de precios permite 5 links cortos, 2 códigos QR y 3 links personalizados por mes, sin historial de clics. Para más, hay que pagar desde USD 10 por mes (facturación anual)." },
    { q: "¿Cuántos links puedo acortar gratis en Bitly?", a: "5 links cortos por mes en el plan Free, según la página de precios de Bitly consultada en noviembre de 2026." },
    { q: "¿Se puede acortar un link en Bitly sin registrarse?", a: "No: hoy Bitly pide crear una cuenta. Si querés acortar sin registro, podés usar el acortador gratis de Bitlink en bitlink.click/acortador-de-links." },
    { q: "¿Cómo hago un custom link en Bitly?", a: "Al crear el link, editá el campo del back-half (lo que va después de bit.ly/) y escribí una palabra. En el plan gratis tenés 3 personalizaciones por mes." },
    { q: "¿Bilty y Bitly son lo mismo?", a: "Sí, “bilty” es un error de tipeo frecuente de Bitly. Bitlink, en cambio, es un servicio distinto e independiente." },
    { q: "¿Cuál es la mejor alternativa gratis a Bitly?", a: "Si lo que te frena son los cupos, Bitlink: links cortos, links personalizados y QR ilimitados, con UTMs y estadísticas de clics, gratis." },
  ],
  related: ["bitlink-vs-bitly", "alternativas-gratis-a-bitly", "acortador-de-links-gratis-sin-limite"],
};

export default article;
