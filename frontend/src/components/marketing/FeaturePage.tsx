import { MarketingPage } from "@/components/marketing/MarketingPage";
import { FEATURE_IDS, featurePath, FEATURES, type FeatureId } from "@/lib/features";
import { SITE_LANGS, type SiteLang } from "@/lib/i18n/site";

const OTHERS: Record<SiteLang, string> = { en: "More features", es: "Más funciones", pt: "Mais funcionalidades" };

export function FeaturePage({ id, lang }: { id: FeatureId; lang: SiteLang }) {
  return (
    <MarketingPage
      lang={lang}
      content={FEATURES[id][lang]}
      path={featurePath(id, lang)}
      alternates={Object.fromEntries(SITE_LANGS.map((l) => [l, featurePath(id, l)])) as Record<SiteLang, string>}
      othersTitle={OTHERS[lang]}
      others={FEATURE_IDS.filter((o) => o !== id).map((o) => ({ href: featurePath(o, lang), label: FEATURES[o][lang].nav }))}
    />
  );
}
