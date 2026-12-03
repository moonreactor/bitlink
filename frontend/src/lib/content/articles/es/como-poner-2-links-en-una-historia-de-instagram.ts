import type { Article } from "../../types";

const article: Article = {
  lang: "es",
  key: "dos-links-en-historia",
  slug: "como-poner-2-links-en-una-historia-de-instagram",
  category: "guias",
  title: "Cómo poner 2 links en una historia de Instagram (o más de un enlace) en 2026",
  seoTitle: "Cómo poner 2 links en una historia de Instagram (2026)",
  description:
    "¿Se pueden poner dos links en la misma historia de Instagram? Lo que permite la app, 3 formas de compartir más de un enlace en historias y el paso a paso.",
  published: "2026-12-03",
  updated: "2026-12-03",
  keywords: [
    "cómo poner 2 links en una historia de instagram",
    "cómo poner dos links en una historia de instagram",
    "varios links en historias de instagram",
    "más de un enlace en historia de instagram",
    "sticker de enlace instagram",
  ],
  tldr:
    "En la mayoría de las cuentas, Instagram **solo deja agregar un sticker de enlace por historia**. Para compartir **2 links o más** tienes tres caminos: **publicar una historia por link** (una detrás de otra), **usar un único link que abra una página con todos tus enlaces** (como `bitlink.click/tunombre`) o **guardar las historias en un destacado** para que los links queden fijos en el perfil.",
  takeaways: [
    "Un sticker de enlace por historia es lo estándar en Instagram.",
    "¿Dos links? Publica dos historias seguidas, un link en cada una.",
    "¿Más de dos? Usa un link en bio con todos tus destinos.",
    "Guárdalas en destacados para que los links no desaparezcan en 24 h.",
  ],
  cover: { src: "/landing/1554080353-a576cf803bda-900x1100.webp", alt: "Fotógrafa sacando una foto con su cámara en la calle de noche" },
  body: [
    { type: "h2", text: "¿Se pueden poner 2 links en la misma historia?" },
    {
      type: "p",
      text: "En general, no. Cuando agregas un sticker **Enlace** e intentas sumar otro, la opción desaparece de la bandeja de stickers: Instagram limita a **un sticker de enlace por historia**. Puede cambiar con actualizaciones o variar según la cuenta, así que conviene probar en tu app, pero planifica como si fuera un link por historia.",
    },
    {
      type: "table",
      head: ["Forma", "Cuántos links", "Ideal para"],
      rows: [
        ["Una historia por link", "1 por historia, todas las que quieras", "2 o 3 links en secuencia"],
        ["Link en bio en el sticker", "Ilimitados en una sola página", "Muchos destinos: tienda, WhatsApp, música, turnos"],
        ["Destacados", "Los links de las historias guardadas", "Dejar links fijos en el perfil"],
      ],
    },
    { type: "h2", text: "Forma 1: una historia por cada link" },
    {
      type: "steps",
      name: "Cómo poner dos links en historias de Instagram",
      items: [
        { title: "Crea la primera historia", text: "Saca la foto o elige la imagen y toca el ícono de stickers." },
        { title: "Agrega el sticker Enlace", text: "Toca **Enlace**, pega la primera URL y, si quieres, cambia el texto del sticker (por ejemplo, “Comprar acá”)." },
        { title: "Publica", text: "Toca **Tu historia**." },
        { title: "Repite con el segundo link", text: "Crea otra historia con la segunda URL. Usa el mismo fondo y escribe “1/2” y “2/2” para marcar la secuencia." },
      ],
    },
    { type: "h2", text: "Forma 2: un link que abre todos tus links" },
    {
      type: "p",
      text: "Si tienes más de dos destinos, pon en el sticker **un link en bio**: una página con todos tus enlaces. Quien toca el sticker elige adónde ir, y tú ves los clics de cada botón. En Bitlink es gratis y sin límite de links: `bitlink.click/tunombre`. Mira [cómo poner varios links en Instagram](/es/blog/como-poner-varios-links-en-instagram).",
    },
    {
      type: "callout",
      tone: "tip",
      text: "¿Quieres saber qué historia trajo más clics? Crea un [link corto](/es/blog/novedad-links-cortos) por historia con `utm_source=instagram` y `utm_content=historia-1`, `historia-2`.",
    },
    { type: "h2", text: "Forma 3: guardarlas en destacados" },
    {
      type: "p",
      text: "Las historias desaparecen a las 24 horas, y el sticker de enlace con ellas. Para que los links queden siempre visibles, guarda cada historia en un **destacado** del perfil (por ejemplo, “Links” o “Tienda”).",
    },
    { type: "cta", title: "Todos tus links en uno", text: "Pon bitlink.click/tunombre en el sticker y en tu perfil. Gratis y con estadísticas." },
  ],
  faqs: [
    { q: "¿Se pueden poner 2 links en una historia de Instagram?", a: "En la mayoría de las cuentas Instagram permite un solo sticker de enlace por historia. Para dos links, publica dos historias seguidas o usa un link en bio que reúna ambos." },
    { q: "¿Cómo pongo más de un enlace en mis historias?", a: "Pon en el sticker un link que abra una página con todos tus enlaces, como bitlink.click/tunombre, o publica una historia por link." },
    { q: "¿Cualquier cuenta puede usar el sticker de enlace?", a: "Sí. El sticker Enlace está disponible para cuentas personales y profesionales, sin mínimo de seguidores." },
    { q: "¿Cuántos enlaces se pueden poner en el perfil de Instagram?", a: "Hasta 5, pero en la bio solo se ve el primero. Por eso conviene que el primero sea un link en bio." },
  ],
  related: ["como-poner-varios-links-en-instagram", "que-es-un-link-en-bio", "novedad-links-cortos"],
};

export default article;
