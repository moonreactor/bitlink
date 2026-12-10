import { MarketingPage } from "@/components/marketing/MarketingPage";
import { QrGenerator } from "@/components/tools/QrGenerator";
import { UtmBuilder } from "@/components/tools/UtmBuilder";
import { shortenerPath, SITE_LANGS, type SiteLang } from "@/lib/i18n/site";
import { TOOL_IDS, toolPath, TOOLS, type ToolId } from "@/lib/tools";

const OTHERS: Record<SiteLang, [string, string]> = {
  en: ["More free tools", "URL shortener"],
  es: ["Más herramientas gratis", "Acortador de links"],
  pt: ["Mais ferramentas grátis", "Encurtador de links"],
};

export function ToolPage({ id, lang }: { id: ToolId; lang: SiteLang }) {
  const [title, shortener] = OTHERS[lang];
  return (
    <MarketingPage
      lang={lang}
      content={TOOLS[id][lang]}
      path={toolPath(id, lang)}
      alternates={Object.fromEntries(SITE_LANGS.map((l) => [l, toolPath(id, l)])) as Record<SiteLang, string>}
      othersTitle={title}
      others={[
        ...TOOL_IDS.filter((o) => o !== id).map((o) => ({ href: toolPath(o, lang), label: TOOLS[o][lang].nav })),
        { href: shortenerPath(lang), label: shortener },
      ]}
    >
      {id === "qr" ? <QrGenerator lang={lang} /> : <UtmBuilder lang={lang} />}
    </MarketingPage>
  );
}
