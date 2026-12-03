import type { Article } from "../../types";

const article: Article = {
  lang: "es",
  key: "como-poner-link-en-tiktok",
  slug: "como-poner-link-en-tiktok",
  category: "guias",
  title: "Cómo poner un link en TikTok: agregar enlaces en el perfil paso a paso (y qué hacer si no te aparece)",
  seoTitle: "Cómo poner un link en TikTok paso a paso (2026)",
  description:
    "Cómo poner, agregar o pegar un link en el perfil de TikTok paso a paso, dónde se pueden poner enlaces, cómo poner varios y qué hacer si no te aparece la opción.",
  published: "2026-11-07",
  updated: "2026-12-03",
  keywords: [
    "cómo poner un link en tiktok",
    "cómo poner enlaces en tiktok",
    "cómo agregar link a tiktok",
    "cómo agregar links en tiktok",
    "cómo añadir enlaces en tiktok",
    "añadir enlace en tiktok",
    "colocar link en tiktok",
    "cómo colocar link en tiktok",
    "cómo pegar un link en tiktok",
    "cómo poner un link en el perfil de tiktok",
    "se pueden poner enlaces en tiktok",
    "link en bio tiktok",
    "no me aparece sitio web tiktok",
  ],
  tldr:
    "**Sí, se pueden poner enlaces en TikTok, pero solo en lugares puntuales**: el principal es el perfil. Para poner (o agregar, añadir, colocar) un link en TikTok entrá a **Perfil → Editar perfil → Sitio web**, pegá la URL y guardá. Si la opción no aparece, normalmente es porque tu cuenta todavía no cumple los requisitos (en cuentas personales, TikTok suele pedir un mínimo de seguidores; las cuentas de empresa suelen tenerlo disponible). Cuando lo tengas, poné **un link en bio** con todos tus destinos.",
  takeaways: [
    "Ruta: Perfil → Editar perfil → Sitio web.",
    "Si no aparece: revisá seguidores, edad de la cuenta y tipo de cuenta.",
    "Alternativas: link en Instagram/YouTube, mensajes directos y QR.",
    "Usá un link corto con UTM para medir el tráfico de TikTok.",
  ],
  cover: { src: "/landing/1470225620780-dba8ba36b745-360x440.webp", alt: "Manos de un DJ sobre una controladora iluminada con luces violetas" },
  body: [
    { type: "h2", text: "Cómo poner un link en el perfil de TikTok" },
    {
      type: "steps",
      name: "Cómo poner un link en el perfil de TikTok",
      items: [
        { title: "Abrí tu perfil", text: "Tocá el ícono de perfil abajo a la derecha." },
        { title: "Editar perfil", text: "Tocá “Editar perfil”." },
        { title: "Sitio web", text: "Buscá el campo “Sitio web” y pegá tu URL, por ejemplo `bitlink.click/tunombre`." },
        { title: "Guardá", text: "El link aparece clickeable debajo de tu descripción." },
      ],
    },
    { type: "h2", text: "¿Se pueden poner enlaces en TikTok? Dónde sí y dónde no" },
    {
      type: "p",
      text: "TikTok limita mucho los links clickeables para mantener a la gente dentro de la app. Este es el panorama general (puede variar según tu país, el tipo de cuenta y la versión de la app):",
    },
    {
      type: "table",
      head: ["Lugar", "¿Link clickeable?", "Detalle"],
      rows: [
        ["Perfil (campo “Sitio web”)", "Sí", "Un solo link; depende de que tu cuenta cumpla los requisitos"],
        ["Íconos de Instagram y YouTube en el perfil", "Sí", "Se conectan desde Editar perfil"],
        ["Descripción de los videos", "No", "Podés escribir la URL, pero no se puede tocar"],
        ["Comentarios", "No", "El texto aparece, sin link"],
        ["Mensajes directos", "Depende", "En muchos casos se muestran como link; no es igual para todas las cuentas"],
        ["Productos de TikTok Shop", "Sí", "Solo para vendedores habilitados en países con TikTok Shop"],
      ],
    },
    {
      type: "p",
      text: "Por eso, el lugar que más importa es el link del perfil: es el único que todos tus seguidores pueden tocar. Conviene que ese link abra una página con **todos tus enlaces**, no solo uno.",
    },
    { type: "h2", text: "Cómo pegar un link en TikTok (copiar y pegar)" },
    {
      type: "steps",
      name: "Cómo pegar un link en TikTok desde el celular",
      items: [
        { title: "Copiá la URL", text: "En el navegador, mantené presionada la barra de direcciones y tocá **Copiar**. Si es tu Bitlink, copiá `bitlink.click/tunombre` desde el botón “Compartir” de tu panel." },
        { title: "Abrí el campo Sitio web", text: "En TikTok: Perfil → Editar perfil → Sitio web." },
        { title: "Pegá", text: "Mantené presionado dentro del campo y tocá **Pegar**. Revisá que no haya espacios antes o después." },
        { title: "Guardá y probalo", text: "Tocá Guardar, volvé a tu perfil y tocá el link para confirmar que abre bien." },
      ],
    },
    {
      type: "callout",
      tone: "warn",
      text: "Si TikTok rechaza el link o muestra un error, puede ser que el dominio esté marcado como spam o que el link tenga caracteres raros. Probá con la URL completa (`https://…`) y sin parámetros extra.",
    },
    { type: "h2", text: "Cómo poner varios links en TikTok" },
    {
      type: "p",
      text: "El perfil de TikTok acepta **un solo sitio web**. Para agregar varios links, usá una página de [link en bio](/es/blog/que-es-un-link-en-bio): ponés un único link (por ejemplo `bitlink.click/tunombre`) y adentro sumás todos tus enlaces — tienda, música, YouTube, WhatsApp, turnos — ordenados por prioridad. Además, conectá Instagram y YouTube desde Editar perfil para tener dos íconos extra.",
    },
    { type: "h2", text: "Por qué no te aparece la opción “Sitio web”" },
    {
      type: "p",
      text: "TikTok no habilita el link en bio para todas las cuentas. Las condiciones cambian con el tiempo y por país, pero los motivos más comunes son:",
    },
    {
      type: "ul",
      items: [
        "**Pocos seguidores**: en cuentas personales, TikTok históricamente pidió alrededor de 1.000 seguidores.",
        "**Tipo de cuenta**: las cuentas de empresa (Business) suelen tener el campo disponible antes.",
        "**Edad mínima**: la cuenta tiene que pertenecer a una persona mayor de edad.",
        "**Versión de la app**: actualizá TikTok; a veces el campo aparece recién en la última versión.",
      ],
    },
    {
      type: "callout",
      tone: "note",
      text: "Verificá los requisitos actuales en el centro de ayuda de TikTok: la plataforma los ajusta periódicamente.",
    },
    { type: "h2", text: "Qué hacer mientras no tengas el link" },
    {
      type: "ol",
      items: [
        "**Mandá a otra red**: TikTok muestra los íconos de Instagram y YouTube en tu perfil. Si tu Instagram tiene un link en bio, la gente llega igual en dos pasos.",
        "**Mensajes directos**: respondé con tu link a quien comenta “¿dónde lo compro?”.",
        "**Un link fácil de recordar**: decilo en el video. `bitlink.click/tunombre` se recuerda y se escribe fácil.",
        "**QR en pantalla**: mostrá un QR al final del video para quien lo mira desde otro dispositivo.",
      ],
    },
    { type: "h2", text: "Qué poner en tu link de TikTok" },
    {
      type: "p",
      text: "El público de TikTok llega desde el celular, con poco tiempo y mucha curiosidad. Tu página debería cargar rápido y mostrar primero **lo que prometiste en el video**. Si en el video hablaste de un producto, ese producto tiene que ser el primer botón.",
    },
    {
      type: "table",
      head: ["Si tu TikTok es de…", "Primer link sugerido"],
      rows: [
        ["Música", "Reproductor de Spotify con el último tema"],
        ["Productos", "Tarjeta del producto del video con precio y botón de compra"],
        ["Recetas o tutoriales", "La receta completa o el tutorial largo en YouTube"],
        ["Servicios", "Agenda de turnos o WhatsApp"],
      ],
    },
    { type: "h2", text: "Cómo medir cuánto tráfico te trae TikTok" },
    {
      type: "p",
      text: "En las estadísticas de Bitlink ves de qué red llega cada visita. Si querés más detalle por campaña, usá un [link corto](/es/blog/novedad-links-cortos) con `utm_source=tiktok` y un `utm_campaign` por video o serie.",
    },
    { type: "cta", title: "Tu link en bio para TikTok", text: "Rápido en el celular, con embeds y estadísticas. Gratis." },
  ],
  faqs: [
    { q: "¿Se pueden poner enlaces en TikTok?", a: "Sí, pero solo en algunos lugares: el principal es el campo “Sitio web” del perfil. Los links en la descripción de los videos y en los comentarios no son clickeables." },
    { q: "¿Cómo pongo un link en el perfil de TikTok?", a: "Entrá a tu perfil, tocá Editar perfil, buscá el campo Sitio web, pegá la URL y guardá. Si el campo no aparece, tu cuenta todavía no cumple los requisitos." },
    { q: "¿Cómo pego un link en TikTok?", a: "Copiá la URL desde el navegador, andá a Editar perfil → Sitio web, mantené presionado el campo, tocá Pegar y guardá." },
    { q: "¿Cómo agrego varios links en TikTok?", a: "TikTok permite un solo sitio web en el perfil. Poné un link en bio, como bitlink.click/tunombre, que abra una página con todos tus enlaces." },
    { q: "¿Cuántos seguidores necesito para poner un link en TikTok?", a: "En cuentas personales TikTok históricamente pidió alrededor de 1.000 seguidores, aunque el requisito puede variar. Las cuentas de empresa suelen tenerlo habilitado antes." },
    { q: "¿Puedo poner links en los videos de TikTok?", a: "En general no son clickeables en la descripción. Usá el link de tu perfil o los mensajes directos." },
    { q: "¿Conviene pasar a cuenta de empresa para tener el link?", a: "Puede servir, pero las cuentas de empresa tienen restricciones en la música disponible. Evaluá si te conviene según tu contenido." },
  ],
  related: ["como-poner-varios-links-en-instagram", "que-es-un-link-en-bio", "link-en-bio-para-musicos"],
};

export default article;
