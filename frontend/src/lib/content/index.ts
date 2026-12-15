import { slugify } from "@/lib/slugify";
import { ARTICLES_EN } from "./articles/en";
import { ARTICLES_ES } from "./articles/es";
import { ARTICLES_PT } from "./articles/pt";
import { ARTICLES_ID } from "./articles/id";
import { ARTICLES_FR } from "./articles/fr";
import { ARTICLES_TR } from "./articles/tr";
import { LANGS, LOCALE } from "./i18n";
import type { Article, Block, Category, CategoryId, Lang } from "./types";

export * from "./types";
export * from "./i18n";
export { getRelatedLandings, type RelatedLanding } from "./relatedLandings";

export const CATEGORIES: Record<Lang, Category[]> = {
  en: [
    {
      id: "novedades",
      slug: "news",
      name: "News",
      title: "Bitlink news",
      description: "Launches, new features and changes in Bitlink, explained in plain language.",
    },
    {
      id: "guias",
      slug: "guides",
      name: "Guides",
      title: "Step-by-step guides",
      description: "Practical tutorials on link in bio, short links, QR codes, UTMs and analytics.",
    },
    {
      id: "comparativas",
      slug: "comparisons",
      name: "Comparisons",
      title: "Comparisons and alternatives",
      description: "What to look for before choosing a link-in-bio tool or a URL shortener.",
    },
    {
      id: "casos-de-uso",
      slug: "use-cases",
      name: "Use cases",
      title: "Use cases",
      description: "Concrete ideas for musicians, restaurants, creators, small businesses and brands.",
    },
  ],
  es: [
    {
      id: "novedades",
      slug: "novedades",
      name: "Novedades",
      title: "Novedades de Bitlink",
      description: "Lanzamientos, funciones nuevas y cambios en Bitlink, explicados en lenguaje simple.",
    },
    {
      id: "guias",
      slug: "guias",
      name: "Guías",
      title: "Guías paso a paso",
      description: "Tutoriales prácticos sobre link en bio, links cortos, códigos QR, UTMs y analítica.",
    },
    {
      id: "comparativas",
      slug: "comparativas",
      name: "Comparativas",
      title: "Comparativas y alternativas",
      description: "Qué mirar antes de elegir una herramienta de link en bio o un acortador de links.",
    },
    {
      id: "casos-de-uso",
      slug: "casos-de-uso",
      name: "Casos de uso",
      title: "Casos de uso",
      description: "Ideas concretas para músicos, restaurantes, creadores, emprendedores y marcas.",
    },
  ],
  pt: [
    {
      id: "novedades",
      slug: "novidades",
      name: "Novidades",
      title: "Novidades do Bitlink",
      description: "Lançamentos, funcionalidades novas e mudanças no Bitlink, explicados em linguagem simples.",
    },
    {
      id: "guias",
      slug: "guias",
      name: "Guias",
      title: "Guias passo a passo",
      description: "Tutoriais práticos sobre link na bio, links curtos, QR codes, UTMs e análise de dados.",
    },
    {
      id: "comparativas",
      slug: "comparativos",
      name: "Comparativos",
      title: "Comparativos e alternativas",
      description: "O que avaliar antes de escolher uma ferramenta de link na bio ou um encurtador de links.",
    },
    {
      id: "casos-de-uso",
      slug: "casos-de-uso",
      name: "Casos de uso",
      title: "Casos de uso",
      description: "Ideias concretas para músicos, restaurantes, criadores, pequenos negócios e marcas.",
    },
  ],
  id: [
    {
      id: "novedades",
      slug: "kabar",
      name: "Kabar",
      title: "Kabar Bitlink",
      description: "Peluncuran, fitur baru, dan perubahan di Bitlink, dijelaskan dengan bahasa sederhana.",
    },
    {
      id: "guias",
      slug: "panduan",
      name: "Panduan",
      title: "Panduan langkah demi langkah",
      description: "Tutorial praktis tentang link di bio, link pendek, kode QR, UTM, dan analitik.",
    },
    {
      id: "comparativas",
      slug: "perbandingan",
      name: "Perbandingan",
      title: "Perbandingan dan alternatif",
      description: "Apa yang perlu diperhatikan sebelum memilih alat link di bio atau pemendek link.",
    },
    {
      id: "casos-de-uso",
      slug: "contoh-penggunaan",
      name: "Contoh penggunaan",
      title: "Contoh penggunaan",
      description: "Ide nyata untuk musisi, restoran, kreator, UMKM, dan merek.",
    },
  ],
  fr: [
    {
      id: "novedades",
      slug: "actualites",
      name: "Actualités",
      title: "Actualités Bitlink",
      description: "Lancements, nouvelles fonctionnalités et changements chez Bitlink, expliqués simplement.",
    },
    {
      id: "guias",
      slug: "guides",
      name: "Guides",
      title: "Guides pas à pas",
      description: "Des tutoriels pratiques sur le lien en bio, les liens courts, les QR codes, les UTM et les statistiques.",
    },
    {
      id: "comparativas",
      slug: "comparatifs",
      name: "Comparatifs",
      title: "Comparatifs et alternatives",
      description: "Ce qu’il faut regarder avant de choisir un outil de lien en bio ou un raccourcisseur de liens.",
    },
    {
      id: "casos-de-uso",
      slug: "cas-d-usage",
      name: "Cas d’usage",
      title: "Cas d’usage",
      description: "Des idées concrètes pour les musiciens, restaurants, créateurs, petits commerces et marques.",
    },
  ],
  tr: [
    {
      id: "novedades",
      slug: "haberler",
      name: "Haberler",
      title: "Bitlink haberleri",
      description: "Bitlink’teki lansmanlar, yeni özellikler ve değişiklikler, sade bir dille anlatıldı.",
    },
    {
      id: "guias",
      slug: "rehberler",
      name: "Rehberler",
      title: "Adım adım rehberler",
      description: "Bio linki, kısa linkler, QR kodları, UTM ve istatistikler üzerine pratik eğitimler.",
    },
    {
      id: "comparativas",
      slug: "karsilastirmalar",
      name: "Karşılaştırmalar",
      title: "Karşılaştırmalar ve alternatifler",
      description: "Bir bio linki aracı veya link kısaltıcı seçmeden önce nelere bakmalı.",
    },
    {
      id: "casos-de-uso",
      slug: "kullanim-ornekleri",
      name: "Kullanım örnekleri",
      title: "Kullanım örnekleri",
      description: "Müzisyenler, restoranlar, içerik üreticileri, küçük işletmeler ve markalar için somut fikirler.",
    },
  ],
};

const ALL: Record<Lang, Article[]> = { en: ARTICLES_EN, es: ARTICLES_ES, pt: ARTICLES_PT, id: ARTICLES_ID, fr: ARTICLES_FR, tr: ARTICLES_TR };

/** Newest first; articles dated in the future stay hidden until their day. */
export function getArticles(lang: Lang, now: Date = new Date()): Article[] {
  const today = now.toISOString().slice(0, 10);
  return ALL[lang]
    .filter((a) => a.published <= today)
    .sort((a, b) =>
      b.published === a.published ? a.title.localeCompare(b.title) : b.published.localeCompare(a.published),
    );
}

export function getArticle(lang: Lang, slug: string): Article | undefined {
  return getArticles(lang).find((a) => a.slug === slug);
}

/** The same article in the other language(s), for hreflang and the language switch. */
export function getTranslations(article: Article): Article[] {
  return LANGS
    .filter((l) => l !== article.lang)
    .map((l) => getArticles(l).find((a) => a.key === article.key))
    .filter((a): a is Article => Boolean(a));
}

/**
 * Categories that have at least one published article in this language. A newer blog
 * (Indonesian) starts with guides only, and empty category pages should not exist.
 */
export function getActiveCategories(lang: Lang): Category[] {
  const used = new Set(getArticles(lang).map((a) => a.category));
  return CATEGORIES[lang].filter((c) => used.has(c.id));
}

export function getCategory(lang: Lang, id: CategoryId): Category | undefined {
  return getActiveCategories(lang).find((c) => c.id === id);
}

export function getCategoryBySlug(lang: Lang, slug: string): Category | undefined {
  return getActiveCategories(lang).find((c) => c.slug === slug);
}

export function getArticlesByCategory(lang: Lang, id: CategoryId): Article[] {
  return getArticles(lang).filter((a) => a.category === id);
}

export function getRelated(article: Article, count = 3): Article[] {
  const all = getArticles(article.lang).filter((a) => a.slug !== article.slug);
  const picked = (article.related || [])
    .map((slug) => all.find((a) => a.slug === slug))
    .filter((a): a is Article => Boolean(a));
  for (const a of all) {
    if (picked.length >= count) break;
    if (!picked.includes(a) && a.category === article.category) picked.push(a);
  }
  for (const a of all) {
    if (picked.length >= count) break;
    if (!picked.includes(a)) picked.push(a);
  }
  return picked.slice(0, count);
}

export function headingId(block: Extract<Block, { type: "h2" }>): string {
  return block.id || slugify(block.text);
}

export function toc(article: Article): { id: string; text: string }[] {
  return article.body
    .filter((b): b is Extract<Block, { type: "h2" }> => b.type === "h2")
    .map((b) => ({ id: headingId(b), text: b.text }));
}

function blockWords(b: Block): string {
  switch (b.type) {
    case "ul":
    case "ol":
      return b.items.join(" ");
    case "table":
      return [...b.head, ...b.rows.flat()].join(" ");
    case "steps":
      return b.items.map((s) => `${s.title} ${s.text}`).join(" ");
    case "cta":
      return `${b.title || ""} ${b.text || ""}`;
    default:
      return b.text;
  }
}

export function readingMinutes(article: Article): number {
  const text = [
    article.tldr,
    ...article.takeaways,
    ...article.body.map(blockWords),
    ...article.faqs.map((f) => f.q + " " + f.a),
  ].join(" ");
  const words = text.split(/\s+/).filter(Boolean).length;
  return Math.max(2, Math.round(words / 220));
}

export function formatDate(iso: string, lang: Lang): string {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString(LOCALE[lang].date, {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}
