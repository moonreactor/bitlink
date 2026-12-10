import { MarketingPage } from "@/components/marketing/MarketingPage";
import { SITE_LANGS, type SiteLang } from "@/lib/i18n/site";
import { SOLUTION_IDS, SOLUTION_IMAGE, solutionPath, SOLUTIONS, type SolutionId } from "@/lib/solutions";

const OTHERS: Record<SiteLang, string> = { en: "Bitlink for other uses", es: "Bitlink para otros usos", pt: "Bitlink para outros usos" };

export function SolutionPage({ id, lang }: { id: SolutionId; lang: SiteLang }) {
  return (
    <MarketingPage
      lang={lang}
      content={SOLUTIONS[id][lang]}
      path={solutionPath(id, lang)}
      alternates={Object.fromEntries(SITE_LANGS.map((l) => [l, solutionPath(id, l)])) as Record<SiteLang, string>}
      image={SOLUTION_IMAGE[id]}
      othersTitle={OTHERS[lang]}
      others={SOLUTION_IDS.filter((o) => o !== id).map((o) => ({ href: solutionPath(o, lang), label: SOLUTIONS[o][lang].nav }))}
    />
  );
}
