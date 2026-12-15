import { MarketingPage } from "@/components/marketing/MarketingPage";
import { SITE_LANGS, type SiteLang } from "@/lib/i18n/site";
import {
  SOLUTION_EXAMPLES,
  SOLUTION_EXTRA_FAQS,
  SOLUTION_PREVIEW,
} from "@/lib/marketing/landingExtras";
import { localPhoto } from "@/components/landing/examples";
import { SOLUTION_IDS, SOLUTION_IMAGE, solutionPath, SOLUTIONS, type SolutionId } from "@/lib/solutions";

const OTHERS: Record<SiteLang, string> = {
  en: "Bitlink for other uses",
  es: "Bitlink para otros usos",
  pt: "Bitlink para outros usos",
  id: "Bitlink untuk kebutuhan lain",
  fr: "Bitlink pour d’autres usages",
  tr: "Bitlink’in diğer kullanım alanları",
};

export function SolutionPage({ id, lang }: { id: SolutionId; lang: SiteLang }) {
  const base = SOLUTIONS[id][lang];
  const content = {
    ...base,
    examples: SOLUTION_EXAMPLES[id]?.[lang],
    faqs: [...base.faqs, ...(SOLUTION_EXTRA_FAQS[id]?.[lang] ?? [])],
  };
  return (
    <MarketingPage
      lang={lang}
      content={content}
      path={solutionPath(id, lang)}
      alternates={Object.fromEntries(SITE_LANGS.map((l) => [l, solutionPath(id, l)])) as Record<SiteLang, string>}
      image={localPhoto(SOLUTION_IMAGE[id], lang)}
      previewExampleId={SOLUTION_PREVIEW[id]}
      othersTitle={OTHERS[lang]}
      others={SOLUTION_IDS.filter((o) => o !== id).map((o) => ({
        href: solutionPath(o, lang),
        label: SOLUTIONS[o][lang].nav,
      }))}
    />
  );
}
