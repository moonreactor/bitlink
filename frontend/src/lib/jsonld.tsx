import { plain } from "@/components/blog/RichText";
import { articlePath, blogBase, categoryPath, getCategory, getTranslations, LOCALE, readingMinutes, UI, type Article, type Faq } from "@/lib/content";
import { LANG_LABEL, shortenerPath, type SiteLang } from "@/lib/i18n/site";
import { absoluteAsset, OG_IMAGE_PATH, siteUrl } from "@/lib/site";
import type { Release } from "@/lib/types";
import { isOrganization } from "@/lib/verification";

const WEB = siteUrl();
export const ORG_ID = `${WEB}/#organization`;
export const SITE_ID = `${WEB}/#website`;

export function JsonLd({ data }: { data: unknown }) {
  return (
    <script
      type="application/ld+json"
      // JSON.stringify escapes everything except "<", which could close the script tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

/**
 * Official Bitlink profiles elsewhere (Instagram, X, LinkedIn, Product Hunt, Wikidata…).
 * Every URL added here becomes a `sameAs` link, which is how search engines and LLMs
 * confirm that those profiles and bitlink.click are the same entity.
 */
export const SAME_AS: string[] = ["https://www.instagram.com/bitlink.click/"];

/** Bitly calls its own short links "bitlinks"; this sentence keeps the two apart for crawlers. */
export const DISAMBIGUATION =
  "Bitlink (bitlink.click) is an independent product. It is not Bitly and is not affiliated with Bitly; Bitly uses the word \"bitlink\" for the short links it creates on bit.ly.";

export function organizationLd() {
  return {
    "@type": "Organization",
    "@id": ORG_ID,
    name: "Bitlink",
    alternateName: ["Bitlink.click", "bitlink.click", "Bit Link", "Bitlink link in bio", "Bitlink URL shortener"],
    url: WEB,
    logo: { "@type": "ImageObject", url: absoluteAsset("/bitlink-logo.png") },
    image: absoluteAsset(OG_IMAGE_PATH),
    slogan: "Link-in-bio + short links, free forever",
    description:
      "Bitlink (bitlink.click) is a free link-in-bio and URL shortener with analytics, QR codes, UTMs, custom domains and products. No paid plans.",
    disambiguatingDescription: DISAMBIGUATION,
    knowsAbout: ["Link in bio", "URL shortening", "QR codes", "UTM parameters", "Click analytics"],
    areaServed: ["Latin America", "Spain", "Brazil", "United States"],
    mainEntityOfPage: `${WEB}/about`,
    ...(SAME_AS.length ? { sameAs: SAME_AS } : {}),
  };
}

export function websiteLd() {
  return {
    "@type": "WebSite",
    "@id": SITE_ID,
    url: WEB,
    name: "Bitlink",
    alternateName: ["bitlink.click", "Bitlink.click", "Bit Link"],
    inLanguage: ["en", "es", "pt-BR"],
    publisher: { "@id": ORG_ID },
  };
}

/** Main navigation as schema.org SiteNavigationElement: a hint of which pages are the site's key sections. */
export function siteNavigationLd(lang: SiteLang, items: { name: string; path: string }[]) {
  return {
    "@type": "ItemList",
    "@id": `${WEB}${lang === "en" ? "" : `/${lang}`}/#navigation`,
    itemListElement: items.map((item, i) => ({
      "@type": "SiteNavigationElement",
      position: i + 1,
      name: item.name,
      url: `${WEB}${item.path}`,
    })),
  };
}

export function softwareLd() {
  return {
    "@type": "SoftwareApplication",
    "@id": `${WEB}/#software`,
    name: "Bitlink",
    alternateName: "bitlink.click",
    url: WEB,
    disambiguatingDescription: DISAMBIGUATION,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    image: absoluteAsset(OG_IMAGE_PATH),
    description:
      "Link-in-bio and URL shortener, free forever: unlimited links, short links on bitlink.click with UTMs and device/geo routing, custom QR codes, analytics with CSV export, custom domains, products and tips.",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    featureList: [
      "Unlimited link-in-bio links",
      "Unlimited short links with custom back-halves",
      "UTM parameters, device and country routing",
      "Custom QR codes (PNG/SVG) with editable destination",
      "Analytics: views, clicks, sources, countries, CSV export",
      "YouTube and Spotify embeds",
      "Custom domain",
      "Products with external checkout, tip jar",
      "Email and phone capture, Google Analytics and Meta Pixel",
      "Scheduled and password-locked links",
    ],
    publisher: { "@id": ORG_ID },
  };
}

export function shortenerLd(lang: SiteLang) {
  const path = shortenerPath(lang);
  return {
    "@type": "WebApplication",
    "@id": `${WEB}${path}#app`,
    name: { en: "Bitlink free URL shortener", es: "Acortador de links gratis de Bitlink", pt: "Encurtador de links grátis do Bitlink", id: "Pemendek link gratis Bitlink", fr: "Raccourcisseur d’URL gratuit Bitlink", tr: "Bitlink ücretsiz URL kısaltıcı" }[lang],
    url: `${WEB}${path}`,
    inLanguage: LANG_LABEL[lang].html,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Web",
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    description: {
      en: "Shorten links for free: no sign-up and no limits. A free account shows clicks by day, country, device and source and keeps your links forever (anonymous links are kept for 60 days).",
      es: "Acortá links gratis, sin registro y sin límites. Con una cuenta gratis ves clics por día, país, dispositivo y origen y conservás tus links para siempre (los anónimos se conservan 60 días).",
      pt: "Encurte links de graça: sem cadastro e sem limites. Com uma conta grátis você vê cliques por dia, país, dispositivo e origem e mantém seus links para sempre (os anônimos ficam guardados por 60 dias).",
      id: "Pendekkan link secara gratis: tanpa daftar dan tanpa batas. Dengan akun gratis kamu bisa melihat klik per hari, negara, perangkat, dan sumber serta menyimpan link selamanya (link tanpa akun disimpan 60 hari).",
      fr: "Raccourcis des liens gratuitement, sans inscription et sans limite. Un compte gratuit affiche les clics par jour, pays, appareil et source, et conserve tes liens pour toujours (les liens anonymes sont conservés 60 jours).",
      tr: "Linkleri üyeliksiz ve sınırsız, ücretsiz kısalt. Ücretsiz hesapla günlük, ülke, cihaz ve kaynağa göre tıklamaları görür, linklerini sonsuza kadar saklarsın (hesapsız linkler 60 gün saklanır).",
    }[lang],
    featureList: {
      en: ["No sign-up", "Unlimited links", "Links never expire with a free account", "Clicks by country, device and source with a free account", "QR codes", "UTMs and device/country rules"],
      es: ["Sin registro", "Links ilimitados", "Sin vencimiento con cuenta gratis", "Clics por país, dispositivo y origen con cuenta gratis", "Códigos QR", "UTMs y reglas por dispositivo y país"],
      pt: ["Sem cadastro", "Links ilimitados", "Sem expiração com conta grátis", "Cliques por país, dispositivo e origem com conta grátis", "QR codes", "UTMs e regras por dispositivo e país"],
      id: ["Tanpa daftar", "Link tanpa batas", "Tidak kedaluwarsa dengan akun gratis", "Klik per negara, perangkat, dan sumber dengan akun gratis", "Kode QR", "UTM dan aturan per perangkat dan negara"],
      fr: ["Sans inscription", "Liens illimités", "Sans expiration avec un compte gratuit", "Clics par pays, appareil et source avec un compte gratuit", "QR codes", "UTM et règles par appareil et par pays"],
      tr: ["Üyelik gerekmez", "Sınırsız link", "Ücretsiz hesapla süresiz", "Ücretsiz hesapla ülke, cihaz ve kaynağa göre tıklamalar", "QR kodları", "UTM ile cihaz ve ülke kuralları"],
    }[lang],
    publisher: { "@id": ORG_ID },
  };
}

/** A free tool that runs in the browser (QR, UTM, WhatsApp, short-link checker). */
export function webApplicationLd(
  name: string,
  description: string,
  path: string,
  lang: SiteLang,
  imagePath?: string,
) {
  const url = `${WEB}${path}`;
  return {
    "@type": "WebApplication",
    "@id": `${url}#app`,
    name,
    description,
    url,
    inLanguage: LANG_LABEL[lang].html,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Web",
    browserRequirements: "Requires JavaScript",
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    image: imagePath ? absoluteAsset(imagePath) : `${url}/opengraph-image`,
    isPartOf: { "@id": `${WEB}/#software` },
    publisher: { "@id": ORG_ID },
  };
}

export function howToLd(name: string, steps: string[], path: string, imagePath?: string) {
  const url = `${WEB}${path}`;
  return {
    "@type": "HowTo",
    "@id": `${url}#howto`,
    name,
    url,
    ...(imagePath ? { image: absoluteAsset(imagePath) } : { image: `${url}/opengraph-image` }),
    step: steps.map((text, i) => ({
      "@type": "HowToStep",
      position: i + 1,
      name: text.length > 80 ? `${text.slice(0, 77)}…` : text,
      text,
      url: `${url}#step-${i + 1}`,
    })),
  };
}

export function faqLd(faqs: Faq[], id?: string) {
  return {
    "@type": "FAQPage",
    ...(id ? { "@id": id } : {}),
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: plain(f.q),
      acceptedAnswer: { "@type": "Answer", text: plain(f.a) },
    })),
  };
}

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${WEB}${item.path}`,
    })),
  };
}

export function articleUrl(article: Article): string {
  return `${WEB}${articlePath(article.lang, article.slug)}`;
}

export function articleLd(article: Article) {
  const url = articleUrl(article);
  const category = getCategory(article.lang, article.category);
  const t = UI[article.lang];
  const isNews = article.category === "novedades";
  const ld: Record<string, unknown>[] = [
    {
      "@type": isNews ? "NewsArticle" : "BlogPosting",
      "@id": `${url}#article`,
      mainEntityOfPage: url,
      headline: article.title,
      description: article.description,
      abstract: plain(article.tldr),
      image: [`${url}/opengraph-image`, absoluteAsset(article.cover.src)],
      datePublished: article.published,
      dateModified: article.updated || article.published,
      inLanguage: LOCALE[article.lang].hreflang,
      workTranslation: getTranslations(article).map((tr) => ({ "@id": `${articleUrl(tr)}#article` })),
      articleSection: category?.name,
      keywords: article.keywords.join(", "),
      timeRequired: `PT${readingMinutes(article)}M`,
      author: { "@id": ORG_ID },
      publisher: { "@id": ORG_ID },
      isPartOf: { "@id": SITE_ID },
      about: { "@id": `${WEB}/#software` },
    },
    breadcrumbLd([
      { name: "Bitlink", path: "/" },
      { name: t.blog, path: blogBase(article.lang) },
      ...(category ? [{ name: category.name, path: categoryPath(article.lang, category.slug) }] : []),
      { name: article.title, path: articlePath(article.lang, article.slug) },
    ]),
  ];

  if (article.faqs.length) ld.push(faqLd(article.faqs, `${url}#faq`));

  for (const block of article.body) {
    if (block.type !== "steps") continue;
    ld.push({
      "@type": "HowTo",
      name: block.name,
      inLanguage: LOCALE[article.lang].hreflang,
      totalTime: "PT10M",
      estimatedCost: { "@type": "MonetaryAmount", currency: "USD", value: "0" },
      step: block.items.map((s, i) => ({
        "@type": "HowToStep",
        position: i + 1,
        name: plain(s.title),
        text: plain(s.text),
        url: `${url}#paso-${i + 1}`,
      })),
    });
  }

  return { "@context": "https://schema.org", "@graph": [organizationLd(), ...ld] };
}

/** ProfilePage + Person for a public profile, with its social profiles as `sameAs`. */
export function profilePageLd(profile: {
  username: string;
  display_name: string;
  bio: string | null;
  avatar_url: string | null;
  social_links: { url: string }[];
  language: string | null;
  created_at: string | null;
  updated_at: string | null;
  is_verified?: boolean;
  verification_type?: string | null;
  verified_domain?: string | null;
  links?: { id: string; link_type: string; has_lock: boolean; release?: Release | null }[];
}) {
  const url = `${WEB}/${profile.username}`;
  const image = profile.avatar_url
    ? profile.avatar_url.startsWith("http")
      ? profile.avatar_url
      : `${WEB}${profile.avatar_url}`
    : `${url}/opengraph-image`;
  // Verified brands and organizations are described as companies; everyone else as a person.
  const isOrg = Boolean(profile.is_verified && isOrganization(profile.verification_type));
  const entityId = `${url}#${isOrg ? "organization" : "person"}`;
  // A custom domain the owner proved they control is a strong "same entity" signal.
  const sameAs = [
    ...(profile.verified_domain ? [`https://${profile.verified_domain}`] : []),
    ...profile.social_links.map((s) => s.url),
  ];
  const entity: Record<string, unknown> = {
    "@type": isOrg ? "Organization" : "Person",
    "@id": entityId,
    name: profile.display_name,
    alternateName: `@${profile.username}`,
    identifier: profile.username,
    url,
    ...(isOrg ? { logo: image } : {}),
    image,
    ...(profile.bio ? { description: profile.bio } : {}),
    ...(sameAs.length ? { sameAs: Array.from(new Set(sameAs)) } : {}),
  };
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": url,
        url,
        name: profile.display_name,
        inLanguage: profile.language === "pt" ? "pt-BR" : profile.language || "en",
        ...(profile.created_at ? { dateCreated: profile.created_at } : {}),
        ...(profile.updated_at ? { dateModified: profile.updated_at } : {}),
        isPartOf: { "@id": SITE_ID },
        mainEntity: { "@id": entityId },
      },
      entity,
      ...releaseLd(profile.links ?? [], url),
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Bitlink", item: WEB },
          { "@type": "ListItem", position: 2, name: profile.display_name, item: url },
        ],
      },
    ],
  };
}

/**
 * Music releases on a profile as MusicRecording / MusicAlbum, with every store as `sameAs`,
 * so search engines and AI answers can tie "listen to <song>" to this page.
 */
function releaseLd(
  links: { id: string; link_type: string; has_lock: boolean; release?: Release | null }[],
  pageUrl: string,
) {
  return links
    .filter((l) => l.link_type === "release" && !l.has_lock && l.release?.title)
    .slice(0, 10)
    .map((l) => {
      const r = l.release as Release;
      const urls = r.platforms.map((p) => p.url).filter((u) => !u.includes("/search"));
      return {
        "@type": r.kind === "album" ? "MusicAlbum" : "MusicRecording",
        "@id": `${pageUrl}#release-${l.id}`,
        name: r.title,
        ...(r.artist ? { byArtist: { "@type": "MusicGroup", name: r.artist } } : {}),
        ...(r.artwork_url ? { image: r.artwork_url } : {}),
        url: urls[0] ?? pageUrl,
        ...(urls.length > 1 ? { sameAs: urls.slice(1) } : {}),
        subjectOf: { "@id": pageUrl },
      };
    });
}
