import { FEATURES, featurePath, type FeatureId } from "@/lib/features";
import { linkInBioPath, shortenerPath, type SiteLang } from "@/lib/i18n/site";
import { SOLUTIONS, solutionPath, type SolutionId } from "@/lib/solutions";
import { TOOLS, toolPath, type ToolId } from "@/lib/tools";
import type { Article } from "./types";

type Ref =
  | { kind: "feature"; id: FeatureId }
  | { kind: "tool"; id: ToolId }
  | { kind: "solution"; id: SolutionId }
  | { kind: "shortener" }
  | { kind: "linkInBio" };

export type RelatedLanding = { href: string; label: string };

/**
 * Article key → marketing pages (features, tools, solutions) worth linking from the post.
 * Only includes pages that exist in code; labels come from each landing's nav string.
 */
const BY_KEY: Record<string, Ref[]> = {
  "codigo-qr-editable": [{ kind: "feature", id: "qr-codes" }, { kind: "tool", id: "qr" }],
  "menu-qr-para-restaurantes": [
    { kind: "solution", id: "restaurants" },
    { kind: "feature", id: "qr-codes" },
    { kind: "tool", id: "qr" },
  ],
  "que-son-los-parametros-utm": [{ kind: "tool", id: "utm" }, { kind: "feature", id: "analytics" }],
  "novedad-links-cortos": [{ kind: "shortener" }, { kind: "tool", id: "utm" }, { kind: "feature", id: "analytics" }],
  "metricas-link-en-bio": [{ kind: "feature", id: "analytics" }, { kind: "tool", id: "utm" }],
  "como-ver-clics-link-corto": [{ kind: "feature", id: "analytics" }, { kind: "shortener" }],
  "conectar-dominio-propio": [{ kind: "feature", id: "custom-domain" }],
  "novedad-dominio-propio-y-productos": [{ kind: "feature", id: "custom-domain" }, { kind: "solution", id: "shops" }],
  "smart-link-musica": [{ kind: "feature", id: "music-smart-link" }, { kind: "solution", id: "musicians" }],
  "link-en-bio-para-musicos": [{ kind: "solution", id: "musicians" }, { kind: "feature", id: "music-smart-link" }],
  "vender-por-instagram-sin-tienda": [{ kind: "solution", id: "shops" }, { kind: "feature", id: "analytics" }],
  "que-es-un-link-en-bio": [{ kind: "linkInBio" }, { kind: "solution", id: "creators" }],
  "como-poner-varios-links-en-instagram": [{ kind: "linkInBio" }, { kind: "solution", id: "creators" }],
  "como-poner-link-en-tiktok": [{ kind: "linkInBio" }, { kind: "solution", id: "creators" }],
  "dos-links-en-historia": [{ kind: "linkInBio" }],
  "links-en-instagram-2026": [{ kind: "linkInBio" }, { kind: "solution", id: "creators" }],
  "link-de-links": [{ kind: "linkInBio" }],
  "crear-un-bitlink": [{ kind: "linkInBio" }, { kind: "shortener" }],
  "lanzamiento-bitlink": [{ kind: "linkInBio" }, { kind: "shortener" }],
  "link-whatsapp": [{ kind: "tool", id: "whatsapp" }, { kind: "solution", id: "whatsapp" }],
  "fijar-links-whatsapp": [{ kind: "solution", id: "whatsapp" }, { kind: "tool", id: "whatsapp" }],
  "link-en-bio-whatsapp-business": [{ kind: "solution", id: "whatsapp" }, { kind: "linkInBio" }],
  "medir-whatsapp": [
    { kind: "solution", id: "whatsapp" },
    { kind: "feature", id: "analytics" },
    { kind: "tool", id: "whatsapp" },
  ],
  "vista-previa-link-corto": [{ kind: "tool", id: "checker" }, { kind: "shortener" }],
  "acortar-link-sin-registro": [{ kind: "shortener" }, { kind: "tool", id: "checker" }],
  "acortador-de-links-gratis-sin-limite": [{ kind: "shortener" }, { kind: "feature", id: "analytics" }],
  "vs-bitly": [{ kind: "shortener" }, { kind: "feature", id: "analytics" }],
  "alternativas-bitly": [{ kind: "shortener" }],
  "bitly-gratis": [{ kind: "shortener" }],
  "bitly-anuncios": [{ kind: "shortener" }],
  "bitlink-vs-tinyurl": [{ kind: "shortener" }],
  "bitlink-vs-cuttly": [{ kind: "shortener" }, { kind: "feature", id: "analytics" }],
  "vs-linktree": [{ kind: "linkInBio" }, { kind: "solution", id: "creators" }],
  "alternativas-gratis-a-linktree": [{ kind: "linkInBio" }, { kind: "solution", id: "creators" }],
  "mejores-alternativas-linktree-2027": [{ kind: "linkInBio" }, { kind: "solution", id: "creators" }],
  "vs-beacons-stan-carrd": [{ kind: "linkInBio" }, { kind: "solution", id: "creators" }],
  "insignia-verificado": [{ kind: "linkInBio" }, { kind: "solution", id: "creators" }],
  "glosario-link-en-bio": [{ kind: "linkInBio" }, { kind: "shortener" }, { kind: "tool", id: "utm" }],
};

const SHORTENER_LABEL: Record<SiteLang, string> = {
  en: "Free URL shortener",
  es: "Acortador de links gratis",
  pt: "Encurtador de links grátis",
  id: "Pemendek link gratis",
  fr: "Raccourcisseur d’URL gratuit",
  tr: "Ücretsiz URL kısaltıcı",
};

const BIO_LABEL: Record<SiteLang, string> = {
  en: "Link in bio",
  es: "Link en bio",
  pt: "Link na bio",
  id: "Link di bio",
  fr: "Lien en bio",
  tr: "Bio linki",
};

function resolve(ref: Ref, lang: SiteLang): RelatedLanding {
  switch (ref.kind) {
    case "feature":
      return { href: featurePath(ref.id, lang), label: FEATURES[ref.id][lang].nav };
    case "tool":
      return { href: toolPath(ref.id, lang), label: TOOLS[ref.id][lang].nav };
    case "solution":
      return { href: solutionPath(ref.id, lang), label: SOLUTIONS[ref.id][lang].nav };
    case "shortener":
      return { href: shortenerPath(lang), label: SHORTENER_LABEL[lang] };
    case "linkInBio":
      return { href: linkInBioPath(lang), label: BIO_LABEL[lang] };
  }
}

/** Contextual feature / tool / solution links for a blog article (same key across languages). */
export function getRelatedLandings(article: Article): RelatedLanding[] {
  const refs = BY_KEY[article.key];
  if (!refs?.length) return [];
  const seen = new Set<string>();
  const out: RelatedLanding[] = [];
  for (const ref of refs) {
    const item = resolve(ref, article.lang);
    if (seen.has(item.href)) continue;
    seen.add(item.href);
    out.push(item);
  }
  return out;
}
