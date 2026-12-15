import type { Lang } from "./types";

export const LANGS: Lang[] = ["en", "es", "pt", "id", "fr", "tr"];

export const LOCALE: Record<Lang, { og: string; date: string; hreflang: string }> = {
  en: { og: "en_US", date: "en-US", hreflang: "en" },
  es: { og: "es_419", date: "es-AR", hreflang: "es" },
  pt: { og: "pt_BR", date: "pt-BR", hreflang: "pt-BR" },
  id: { og: "id_ID", date: "id-ID", hreflang: "id" },
  fr: { og: "fr_FR", date: "fr-FR", hreflang: "fr" },
  tr: { og: "tr_TR", date: "tr-TR", hreflang: "tr" },
};

/** Label of the “read this in …” link pointing at each language. */
export const READ_IN: Record<Lang, string> = {
  en: "Read in English",
  es: "Leer en español",
  pt: "Ler em português",
  id: "Baca dalam bahasa Indonesia",
  fr: "Lire en français",
  tr: "Türkçe oku",
};

/** hreflang map (incl. x-default → English) for a page that exists in several languages. */
export function hreflangMap(paths: Partial<Record<Lang, string>>): Record<string, string> {
  const out: Record<string, string> = {};
  for (const l of LANGS) {
    const p = paths[l];
    if (p) out[LOCALE[l].hreflang] = p;
  }
  const def = paths.en || Object.values(paths).find(Boolean);
  if (def) out["x-default"] = def;
  return out;
}

export function blogBase(lang: Lang): string {
  return lang === "en" ? "/blog" : `/${lang}/blog`;
}

export function articlePath(lang: Lang, slug: string): string {
  return `${blogBase(lang)}/${slug}`;
}

export function categoryPath(lang: Lang, slug: string): string {
  const segment = { en: "category", es: "categoria", pt: "categoria", id: "kategori", fr: "categorie", tr: "kategori" }[lang];
  return `${blogBase(lang)}/${segment}/${slug}`;
}

export function rssPath(lang: Lang): string {
  return `${blogBase(lang)}/rss.xml`;
}

export const UI = {
  en: {
    blog: "Blog",
    blogName: "Bitlink Blog",
    all: "All",
    categoriesNav: "Blog categories",
    categoryEyebrow: "Blog · Category",
    indexEyebrow: "Blog",
    indexTitle: "Guides, news and ideas for your link in bio.",
    indexIntro:
      "Everything you need to get more clicks from your link in bio, short links and QR codes — explained step by step.",
    metaTitle: "Bitlink Blog: link-in-bio, short link and QR code guides",
    metaDescription:
      "Bitlink news and practical guides to improve your link in bio: Instagram, TikTok, UTMs, QR codes, custom domains, selling and analytics.",
    minRead: "min read",
    author: "Bitlink Team",
    updated: "Updated",
    quickAnswer: "Quick answer",
    inThisArticle: "In this article",
    faq: "Frequently asked questions",
    relatedLandings: "Related tools and features",
    keepReading: "Keep reading",
    sideCtaTitle: "Your link in bio, free forever.",
    sideCtaText: "Unlimited links, short links, QR codes and analytics.",
    ctaTitle: "Build your Bitlink for free",
    ctaText: "Link in bio, short links, QR codes and analytics. No plans, no card.",
    ctaLabel: "Create my Bitlink",
    callout: { tip: "Tip", note: "Good to know", warn: "Heads up" },
    latestEyebrow: "Blog",
    latestTitle: "Guides to get more clicks.",
    latestAll: "See all guides →",
    rssDescription: "Bitlink news and guides on link in bio, short links, QR codes, UTMs and analytics.",
  },
  es: {
    blog: "Blog",
    blogName: "Blog de Bitlink",
    all: "Todo",
    categoriesNav: "Categorías del blog",
    categoryEyebrow: "Blog · Categoría",
    indexEyebrow: "Blog",
    indexTitle: "Guías, novedades e ideas para tu link en bio.",
    indexIntro:
      "Todo lo que necesitás para que tu link en bio, tus links cortos y tus QR consigan más clics — explicado paso a paso.",
    metaTitle: "Blog de Bitlink: guías de link en bio, links cortos y QR",
    metaDescription:
      "Novedades de Bitlink y guías prácticas para mejorar tu link en bio: Instagram, TikTok, UTMs, códigos QR, dominio propio, ventas y métricas.",
    minRead: "min de lectura",
    author: "Equipo Bitlink",
    updated: "Actualizado",
    quickAnswer: "Respuesta rápida",
    inThisArticle: "En esta nota",
    faq: "Preguntas frecuentes",
    relatedLandings: "Herramientas y funciones relacionadas",
    keepReading: "Seguí leyendo",
    sideCtaTitle: "Tu link en bio, gratis para siempre.",
    sideCtaText: "Links ilimitados, links cortos, QR y estadísticas.",
    ctaTitle: "Armá tu Bitlink gratis",
    ctaText: "Link en bio, links cortos, QR y estadísticas. Sin planes ni tarjeta.",
    ctaLabel: "Crear mi Bitlink",
    callout: { tip: "Tip", note: "Para tener en cuenta", warn: "Atención" },
    latestEyebrow: "Blog",
    latestTitle: "Guías para conseguir más clics.",
    latestAll: "Ver todas las guías →",
    rssDescription: "Novedades de Bitlink y guías de link en bio, links cortos, QR, UTMs y analítica.",
  },
  pt: {
    blog: "Blog",
    blogName: "Blog do Bitlink",
    all: "Tudo",
    categoriesNav: "Categorias do blog",
    categoryEyebrow: "Blog · Categoria",
    indexEyebrow: "Blog",
    indexTitle: "Guias, novidades e ideias para o seu link na bio.",
    indexIntro:
      "Tudo o que você precisa para o seu link na bio, seus links curtos e seus QR codes terem mais cliques — explicado passo a passo.",
    metaTitle: "Blog do Bitlink: guias de link na bio, links curtos e QR code",
    metaDescription:
      "Novidades do Bitlink e guias práticos para melhorar seu link na bio: Instagram, TikTok, UTMs, QR codes, domínio próprio, vendas e métricas.",
    minRead: "min de leitura",
    author: "Equipe Bitlink",
    updated: "Atualizado",
    quickAnswer: "Resposta rápida",
    inThisArticle: "Neste artigo",
    faq: "Perguntas frequentes",
    relatedLandings: "Ferramentas e funcionalidades relacionadas",
    keepReading: "Continue lendo",
    sideCtaTitle: "Seu link na bio, grátis para sempre.",
    sideCtaText: "Links ilimitados, links curtos, QR code e estatísticas.",
    ctaTitle: "Crie seu Bitlink de graça",
    ctaText: "Link na bio, links curtos, QR code e estatísticas. Sem planos, sem cartão.",
    ctaLabel: "Criar meu Bitlink",
    callout: { tip: "Dica", note: "Bom saber", warn: "Atenção" },
    latestEyebrow: "Blog",
    latestTitle: "Guias para conseguir mais cliques.",
    latestAll: "Ver todos os guias →",
    rssDescription: "Novidades do Bitlink e guias sobre link na bio, links curtos, QR code, UTMs e análise de dados.",
  },
  id: {
    blog: "Blog",
    blogName: "Blog Bitlink",
    all: "Semua",
    categoriesNav: "Kategori blog",
    categoryEyebrow: "Blog · Kategori",
    indexEyebrow: "Blog",
    indexTitle: "Panduan, kabar, dan ide untuk link di bio kamu.",
    indexIntro:
      "Semua yang kamu butuhkan agar link di bio, link pendek, dan kode QR kamu mendapat lebih banyak klik — dijelaskan langkah demi langkah.",
    metaTitle: "Blog Bitlink: panduan link di bio, link pendek, dan kode QR",
    metaDescription:
      "Kabar Bitlink dan panduan praktis untuk link di bio kamu: Instagram, TikTok, WhatsApp, UTM, kode QR, jualan online, dan statistik.",
    minRead: "menit baca",
    author: "Tim Bitlink",
    updated: "Diperbarui",
    quickAnswer: "Jawaban singkat",
    inThisArticle: "Di artikel ini",
    faq: "Pertanyaan yang sering diajukan",
    relatedLandings: "Alat dan fitur terkait",
    keepReading: "Baca juga",
    sideCtaTitle: "Link di bio kamu, gratis selamanya.",
    sideCtaText: "Link tanpa batas, link pendek, kode QR, dan statistik.",
    ctaTitle: "Buat Bitlink kamu gratis",
    ctaText: "Link di bio, link pendek, kode QR, dan statistik. Tanpa paket berbayar, tanpa kartu.",
    ctaLabel: "Buat Bitlink saya",
    callout: { tip: "Tips", note: "Perlu diketahui", warn: "Perhatian" },
    latestEyebrow: "Blog",
    latestTitle: "Panduan untuk mendapat lebih banyak klik.",
    latestAll: "Lihat semua panduan →",
    rssDescription: "Kabar Bitlink dan panduan tentang link di bio, link pendek, kode QR, UTM, dan analitik.",
  },
  fr: {
    blog: "Blog",
    blogName: "Blog Bitlink",
    all: "Tout",
    categoriesNav: "Catégories du blog",
    categoryEyebrow: "Blog · Catégorie",
    indexEyebrow: "Blog",
    indexTitle: "Guides, actualités et idées pour ton lien en bio.",
    indexIntro:
      "Tout ce qu’il te faut pour que ton lien en bio, tes liens courts et tes QR codes génèrent plus de clics — expliqué pas à pas.",
    metaTitle: "Blog Bitlink : guides lien en bio, liens courts et QR codes",
    metaDescription:
      "Les actualités de Bitlink et des guides pratiques pour améliorer ton lien en bio : Instagram, TikTok, WhatsApp, UTM, QR codes, vente en ligne et statistiques.",
    minRead: "min de lecture",
    author: "L’équipe Bitlink",
    updated: "Mis à jour",
    quickAnswer: "Réponse rapide",
    inThisArticle: "Dans cet article",
    faq: "Questions fréquentes",
    relatedLandings: "Outils et fonctionnalités associés",
    keepReading: "À lire aussi",
    sideCtaTitle: "Ton lien en bio, gratuit pour toujours.",
    sideCtaText: "Liens illimités, liens courts, QR codes et statistiques.",
    ctaTitle: "Crée ton Bitlink gratuitement",
    ctaText: "Lien en bio, liens courts, QR codes et statistiques. Sans abonnement, sans carte bancaire.",
    ctaLabel: "Créer mon Bitlink",
    callout: { tip: "Astuce", note: "Bon à savoir", warn: "Attention" },
    latestEyebrow: "Blog",
    latestTitle: "Des guides pour obtenir plus de clics.",
    latestAll: "Voir tous les guides →",
    rssDescription: "Les actualités de Bitlink et des guides sur le lien en bio, les liens courts, les QR codes, les UTM et les statistiques.",
  },
  tr: {
    blog: "Blog",
    blogName: "Bitlink Blog",
    all: "Tümü",
    categoriesNav: "Blog kategorileri",
    categoryEyebrow: "Blog · Kategori",
    indexEyebrow: "Blog",
    indexTitle: "Bio linkin için rehberler, haberler ve fikirler.",
    indexIntro:
      "Bio linkinin, kısa linklerinin ve QR kodlarının daha çok tıklanması için ihtiyacın olan her şey — adım adım anlatıldı.",
    metaTitle: "Bitlink Blog: bio linki, kısa link ve QR kod rehberleri",
    metaDescription:
      "Bitlink haberleri ve bio linkini geliştirmek için pratik rehberler: Instagram, TikTok, WhatsApp, UTM, QR kodları, online satış ve istatistikler.",
    minRead: "dk okuma",
    author: "Bitlink Ekibi",
    updated: "Güncellendi",
    quickAnswer: "Kısa cevap",
    inThisArticle: "Bu yazıda",
    faq: "Sık sorulan sorular",
    relatedLandings: "İlgili araçlar ve özellikler",
    keepReading: "Bunları da oku",
    sideCtaTitle: "Bio linkin, sonsuza kadar ücretsiz.",
    sideCtaText: "Sınırsız link, kısa linkler, QR kodları ve istatistikler.",
    ctaTitle: "Bitlink’ini ücretsiz oluştur",
    ctaText: "Bio linki, kısa linkler, QR kodları ve istatistikler. Abonelik yok, kart yok.",
    ctaLabel: "Bitlink’imi oluştur",
    callout: { tip: "İpucu", note: "Bilmekte fayda var", warn: "Dikkat" },
    latestEyebrow: "Blog",
    latestTitle: "Daha çok tıklama için rehberler.",
    latestAll: "Tüm rehberleri gör →",
    rssDescription: "Bitlink haberleri ve bio linki, kısa linkler, QR kodları, UTM ve istatistikler üzerine rehberler.",
  },
} as const;

export type UIStrings = (typeof UI)[Lang];
