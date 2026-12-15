import { MarketingPage } from "@/components/marketing/MarketingPage";
import { FEATURE_IDS, featurePath, FEATURES, type FeatureId } from "@/lib/features";
import { SITE_LANGS, type SiteLang } from "@/lib/i18n/site";
import { FEATURE_EXAMPLES, FEATURE_EXTRA_FAQS, FEATURE_PREVIEW } from "@/lib/marketing/landingExtras";

const OTHERS: Record<SiteLang, string> = {
  en: "More features",
  es: "Más funciones",
  pt: "Mais funcionalidades",
  id: "Fitur lainnya",
  fr: "Autres fonctionnalités",
  tr: "Diğer özellikler",
};

export function FeaturePage({ id, lang }: { id: FeatureId; lang: SiteLang }) {
  const base = FEATURES[id][lang];
  const content = {
    ...base,
    examples: FEATURE_EXAMPLES[id][lang],
    faqs: [...base.faqs, ...FEATURE_EXTRA_FAQS[id][lang]],
  };
  return (
    <MarketingPage
      lang={lang}
      content={content}
      path={featurePath(id, lang)}
      alternates={Object.fromEntries(SITE_LANGS.map((l) => [l, featurePath(id, l)])) as Record<SiteLang, string>}
      previewExampleId={FEATURE_PREVIEW[id]}
      othersTitle={OTHERS[lang]}
      others={FEATURE_IDS.filter((o) => o !== id).map((o) => ({
        href: featurePath(o, lang),
        label: FEATURES[o][lang].nav,
      }))}
    />
  );
}
