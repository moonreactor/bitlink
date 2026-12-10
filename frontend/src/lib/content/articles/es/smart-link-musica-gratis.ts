import type { Article } from "../../types";

const article: Article = {
  lang: "es",
  key: "smart-link-musica",
  slug: "smart-link-musica-gratis",
  category: "guias",
  title: "Smart link de música gratis: un link a tu canción en todas las plataformas, con preview",
  seoTitle: "Smart link de música gratis: todas las plataformas",
  description:
    "Crea un smart link gratis para tu canción o álbum: Spotify, Apple Music, YouTube Music y Deezer en una tarjeta, con preview de 30 segundos y clics por plataforma.",
  published: "2026-12-07",
  keywords: [
    "smart link música",
    "smart link gratis",
    "link para canción en todas las plataformas",
    "hyperfollow alternativa",
    "link de lanzamiento musical",
    "linkfire gratis",
    "link spotify apple music",
    "reproductor en link en bio",
  ],
  tldr:
    "Un **smart link de música** es un solo link que abre tu canción o álbum en la plataforma que use cada persona: Spotify, Apple Music, YouTube Music, Deezer y más. En Bitlink lo creas **gratis** pegando el link de Spotify (o de cualquier tienda) en tu link en bio: se arma una tarjeta con la portada, un **preview de 30 segundos** para escuchar sin salir de la página y los botones de cada plataforma. Además ves **cuántos clics recibe cada plataforma**.",
  takeaways: [
    "Pega un link de Spotify, Apple Music, YouTube Music, Deezer, TIDAL o SoundCloud.",
    "Bitlink busca la misma canción en las demás plataformas y arma la tarjeta.",
    "Preview de 30 segundos con play/pausa dentro de tu página.",
    "Estadísticas de clics por plataforma: sabes dónde escucha tu público.",
    "Gratis, sin límite de lanzamientos.",
  ],
  cover: { src: "/landing/1516280440614-37939bbacd81-600x300.webp", alt: "Micrófono sobre un pie en un escenario con luz cálida de fondo" },
  body: [
    { type: "h2", text: "Qué es un smart link de música" },
    {
      type: "p",
      text: "Cuando publicas una canción, tu público está repartido: unos usan Spotify, otros Apple Music, YouTube Music o Deezer. Si compartes solo el link de Spotify, el resto tiene que buscar el tema a mano y muchos no lo hacen. Un **smart link** (también llamado *link de lanzamiento*, *fanlink* o *pre-save link*) resuelve eso con **una sola URL** que muestra todas las plataformas.",
    },
    {
      type: "p",
      text: "Distribuidoras y herramientas para artistas ofrecen páginas así para cada lanzamiento. En Bitlink la tarjeta vive **dentro de tu link en bio**, junto con tus fechas, tu merch y tus redes, así que tu público tiene todo en el mismo lugar.",
    },
    { type: "h2", text: "Cómo crear tu smart link en Bitlink" },
    {
      type: "steps",
      name: "Cómo crear un smart link de música gratis",
      items: [
        { title: "Copia el link de tu canción o álbum", text: "Desde Spotify: *Compartir → Copiar enlace de la canción*. También sirve un link de Apple Music, YouTube Music, Deezer, TIDAL o SoundCloud." },
        { title: "Pégalo en Links", text: "En tu panel de [Bitlink](/register), pega el link. Bitlink detecta que es música y lo convierte en un bloque **Music release**." },
        { title: "Revisa la tarjeta", text: "Verás la portada, el nombre del tema, el artista y las plataformas encontradas. Si quieres, cambia el título." },
        { title: "Guárdalo y ponlo arriba", text: "Arrástralo al primer lugar de tu página durante la semana del lanzamiento." },
        { title: "Comparte tu link en bio", text: "Pega `bitlink.click/tunombre` en Instagram, TikTok y YouTube. Para cada campaña, crea un [link corto](/es/blog/novedad-links-cortos) con UTM." },
      ],
    },
    { type: "h2", text: "Qué incluye la tarjeta de lanzamiento" },
    {
      type: "table",
      head: ["Función", "Qué hace"],
      rows: [
        ["Portada y datos", "Muestra el arte, el título y el artista que leemos de la tienda."],
        ["Todas las plataformas", "Spotify, Apple Music, YouTube Music y Deezer, más la tienda que pegaste (TIDAL, SoundCloud…)."],
        ["Preview de 30 segundos", "Botón de play sobre la portada: se escucha sin salir de la página y pausa la música de fondo."],
        ["Clics por plataforma", "En Analytics ves cuántos fueron a Spotify, cuántos a Apple Music, etc."],
        ["Links rastreables", "Cada botón es un link real, que se puede abrir en la app de la plataforma."],
      ],
    },
    {
      type: "callout",
      tone: "tip",
      title: "¿Y el pre-save?",
      text: "Antes del estreno, crea el lanzamiento como **link programado** con fecha de inicio el día de salida, y deja arriba el formulario de **newsletter** para avisarle a tu público. El día del estreno la tarjeta aparece sola.",
    },
    { type: "h2", text: "Smart link vs. reproductor de Spotify embebido" },
    {
      type: "table",
      head: ["", "Smart link (Music release)", "Reproductor de Spotify"],
      rows: [
        ["Plataformas", "Todas las que encontramos", "Solo Spotify"],
        ["Preview sin cuenta", "Sí, 30 segundos", "Depende de la sesión de Spotify"],
        ["Peso de la página", "Liviano (una imagen y un audio al tocar play)", "Carga un iframe completo"],
        ["Clics por plataforma", "Sí", "No"],
      ],
    },
    {
      type: "p",
      text: "Si tu público está casi todo en Spotify, el reproductor embebido sigue siendo una buena opción. Para un lanzamiento, el smart link convierte mejor porque nadie tiene que cambiar de app.",
    },
    { type: "h2", text: "Consejos para influencers y creadores" },
    {
      type: "ul",
      items: [
        "**Canción de un video viral**: si un sonido tuyo se usa en TikTok o Reels, pon el smart link arriba para que quien lo busque lo encuentre en su app.",
        "**Podcast**: pega el link de Spotify de un episodio o del show y usa el bloque como reproductor.",
        "**Colaboraciones con marcas**: deja el lanzamiento arriba y las marcas en una sección aparte; los clics por plataforma son un buen dato para tu media kit.",
        "**Un link por campaña**: `bitlink.click/nuevo-tema-ig` y `bitlink.click/nuevo-tema-tt` te dicen qué red trajo más oyentes.",
      ],
    },
    { type: "p", text: "Más ideas para tu página en [link en bio para músicos](/es/blog/link-en-bio-para-musicos)." },
    { type: "cta", title: "Tu smart link de música, gratis", text: "Pega tu link de Spotify y obtén una tarjeta con todas las plataformas y preview.", href: "/es/soluciones/musicos", label: "Bitlink para músicos" },
  ],
  faqs: [
    { q: "¿Qué es un smart link de música?", a: "Un solo link que abre una canción o álbum en la plataforma de cada persona (Spotify, Apple Music, YouTube Music, Deezer…). En Bitlink se crea gratis pegando el link de la canción en tu link en bio." },
    { q: "¿Es gratis el smart link de Bitlink?", a: "Sí. Bitlink no tiene planes pagos: puedes crear todos los lanzamientos que quieras, con preview y estadísticas por plataforma." },
    { q: "¿Qué links puedo pegar?", a: "Canciones o álbumes de Spotify, Apple Music, YouTube Music, Deezer, TIDAL, SoundCloud y Amazon Music, y links de song.link." },
    { q: "¿De dónde sale el preview de 30 segundos?", a: "De los fragmentos públicos que ofrecen Apple Music, Spotify o Deezer para ese tema. Si ninguna tienda tiene preview, la tarjeta se muestra sin botón de play." },
    { q: "¿Puedo ver en qué plataforma escucha mi público?", a: "Sí. En Analytics, cada lanzamiento muestra los clics por plataforma: Spotify, Apple Music, YouTube Music, Deezer y las demás." },
    { q: "¿Bitlink reemplaza a mi distribuidora?", a: "No. Tu distribuidora sube la música a las tiendas; Bitlink arma la página para compartirla. Funciona con cualquier distribuidora." },
  ],
  related: ["link-en-bio-para-musicos", "como-poner-link-en-tiktok", "metricas-link-en-bio"],
};

export default article;
