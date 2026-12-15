import type { Metadata } from "next";
import { defaultOgImages, siteUrl } from "@/lib/site";
import { LANDING } from "./landing-copy";
import { resourcesPath } from "./site";
import { featurePath, FEATURES, type FeatureId } from "@/lib/features";
import { toolPath, TOOLS, type ToolId } from "@/lib/tools";
import { solutionPath, SOLUTIONS, type SolutionId } from "@/lib/solutions";
import { ABOUT_COPY } from "@/components/about/AboutPage";
import { LINK_IN_BIO_COPY } from "@/components/linkinbio/LinkInBioPage";
import { aboutPath, homePath, LANG_LABEL, linkInBioPath, shortenerPath, SITE_LANGS, type SiteLang } from "./site";

/** hreflang map (relative URLs; Next resolves them against metadataBase). */
function hreflangMap(path: (l: SiteLang) => string): Record<string, string> {
  const out: Record<string, string> = {};
  for (const l of SITE_LANGS) out[LANG_LABEL[l].html] = path(l);
  out["x-default"] = path("en");
  return out;
}

export function homeLanguages() {
  return hreflangMap(homePath);
}

export function shortenerLanguages() {
  return hreflangMap(shortenerPath);
}

export function homeMetadata(lang: SiteLang): Metadata {
  const { title, description } = LANDING[lang].meta;
  const path = homePath(lang);
  return {
    // English inherits title/description from the root layout.
    ...(lang === "en" ? {} : { title: { absolute: title }, description }),
    alternates: {
      canonical: path,
      languages: homeLanguages(),
      ...(lang === "en" ? { types: { "application/rss+xml": [{ url: "/blog/rss.xml", title: "Blog de Bitlink" }] } } : {}),
    },
    ...(lang === "en"
      ? {}
      : {
          openGraph: {
            title,
            description,
            url: `${siteUrl()}${path}`,
            siteName: "Bitlink",
            type: "website",
            locale: LANG_LABEL[lang].og,
            images: defaultOgImages(),
          },
          twitter: { card: "summary_large_image", title, description, images: defaultOgImages().map((i) => i.url) },
        }),
  };
}

export function aboutMetadata(lang: SiteLang): Metadata {
  const { title, description } = ABOUT_COPY[lang];
  const path = aboutPath(lang);
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path, languages: hreflangMap(aboutPath) },
    openGraph: {
      title,
      description,
      url: `${siteUrl()}${path}`,
      siteName: "Bitlink",
      type: "website",
      locale: LANG_LABEL[lang].og,
      images: defaultOgImages(),
    },
    twitter: { card: "summary_large_image", title, description, images: defaultOgImages().map((i) => i.url) },
  };
}

export function linkInBioMetadata(lang: SiteLang): Metadata {
  const { title, description } = LINK_IN_BIO_COPY[lang];
  const path = linkInBioPath(lang);
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path, languages: hreflangMap(linkInBioPath) },
    openGraph: {
      title,
      description,
      url: `${siteUrl()}${path}`,
      siteName: "Bitlink",
      type: "website",
      locale: LANG_LABEL[lang].og,
      images: defaultOgImages(),
    },
    twitter: { card: "summary_large_image", title, description, images: defaultOgImages().map((i) => i.url) },
  };
}

function landingMetadata(
  lang: SiteLang,
  { title, description }: { title: string; description: string },
  pathFor: (l: SiteLang) => string,
): Metadata {
  const path = pathFor(lang);
  // Per-landing OG from colocated opengraph-image.tsx (falls back to default if missing).
  const images = [
    { url: `${siteUrl()}${path}/opengraph-image`, width: 1200, height: 630, alt: title, type: "image/png" },
    ...defaultOgImages(),
  ];
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path, languages: hreflangMap(pathFor) },
    openGraph: {
      title,
      description,
      url: `${siteUrl()}${path}`,
      siteName: "Bitlink",
      type: "website",
      locale: LANG_LABEL[lang].og,
      images,
    },
    twitter: { card: "summary_large_image", title, description, images: images.map((i) => i.url) },
  };
}

const RESOURCES_META: Record<SiteLang, { title: string; description: string }> = {
  en: { title: "Resources: free tools, guides and comparisons | Bitlink", description: "Free QR and UTM tools, guides, comparisons and use cases for link in bio pages and short links." },
  es: { title: "Recursos: herramientas gratis, guías y comparativas | Bitlink", description: "Herramientas gratis de QR y UTM, guías, comparativas y casos de uso para tu link en bio y tus links cortos." },
  pt: { title: "Recursos: ferramentas grátis, guias e comparativos | Bitlink", description: "Ferramentas grátis de QR e UTM, guias, comparativos e casos de uso para link na bio e links curtos." },
  id: { title: "Sumber daya: alat gratis dan panduan | Bitlink", description: "Alat gratis untuk kode QR, UTM, dan link WhatsApp, plus fitur dan contoh penggunaan untuk link di bio dan link pendek." },
  fr: { title: "Ressources : outils gratuits, guides et exemples | Bitlink", description: "Outils gratuits de QR code, UTM et lien WhatsApp, plus fonctionnalités et cas d’usage pour ton lien en bio et tes liens courts." },
  tr: { title: "Kaynaklar: ücretsiz araçlar, rehberler ve örnekler | Bitlink", description: "Bio linkin ve kısa linklerin için ücretsiz QR kod, UTM ve WhatsApp link araçları; ayrıca özellikler ve kullanım örnekleri." },
};

export function resourcesMetadata(lang: SiteLang): Metadata {
  return landingMetadata(lang, RESOURCES_META[lang], resourcesPath);
}

export function solutionMetadata(id: SolutionId, lang: SiteLang): Metadata {
  return landingMetadata(lang, SOLUTIONS[id][lang], (l) => solutionPath(id, l));
}

export function featureMetadata(id: FeatureId, lang: SiteLang): Metadata {
  return landingMetadata(lang, FEATURES[id][lang], (l) => featurePath(id, l));
}

export function toolMetadata(id: ToolId, lang: SiteLang): Metadata {
  return landingMetadata(lang, TOOLS[id][lang], (l) => toolPath(id, l));
}
