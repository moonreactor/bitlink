import { MarketingPage } from "@/components/marketing/MarketingPage";
import { QrGenerator } from "@/components/tools/QrGenerator";
import { UtmBuilder } from "@/components/tools/UtmBuilder";
import { ShortLinkChecker } from "@/components/tools/ShortLinkChecker";
import { WhatsappLinkGenerator } from "@/components/tools/WhatsappLinkGenerator";
import { shortenerPath, SITE_LANGS, type SiteLang } from "@/lib/i18n/site";
import { TOOL_IDS, toolPath, TOOLS, type ToolId } from "@/lib/tools";

const OTHERS: Record<SiteLang, [string, string]> = {
  en: ["More free tools", "URL shortener"],
  es: ["Más herramientas gratis", "Acortador de links"],
  pt: ["Mais ferramentas grátis", "Encurtador de links"],
};

const AFTER: Record<SiteLang, Record<ToolId, { title: string; text: string }>> = {
  en: {
    qr: { title: "Want a QR code you can edit later?", text: "Create a free Bitlink short link and its QR code keeps working when you change the destination. You also see how many people scan it." },
    utm: { title: "Want to see which campaign works?", text: "Shorten your tagged URL in a free account and see clicks by country, device and source." },
    whatsapp: { title: "Want to know how many people tap it?", text: "Shorten the link in a free account, or put all your links on one Bitlink page for your WhatsApp Business profile." },
    checker: { title: "Want links people can trust?", text: "Create your own short links and add a verified badge to your profile for free." },
  },
  es: {
    qr: { title: "¿Quieres un QR que puedas editar después?", text: "Crea un link corto gratis en Bitlink y su QR sigue funcionando aunque cambies el destino. Además ves cuánta gente lo escanea." },
    utm: { title: "¿Quieres ver qué campaña funciona?", text: "Acorta tu URL etiquetada en una cuenta gratis y mira clics por país, dispositivo y origen." },
    whatsapp: { title: "¿Quieres saber cuánta gente lo toca?", text: "Acorta el link en una cuenta gratis, o pon todos tus links en una página Bitlink para tu perfil de WhatsApp Business." },
    checker: { title: "¿Quieres links en los que se pueda confiar?", text: "Crea tus propios links cortos y pide gratis la insignia de verificado para tu perfil." },
  },
  pt: {
    qr: { title: "Quer um QR code que dá para editar depois?", text: "Crie um link curto grátis no Bitlink e o QR continua funcionando mesmo que você mude o destino. Você também vê quantas pessoas escaneiam." },
    utm: { title: "Quer ver qual campanha funciona?", text: "Encurte a URL marcada numa conta grátis e veja cliques por país, dispositivo e origem." },
    whatsapp: { title: "Quer saber quantas pessoas tocam?", text: "Encurte o link numa conta grátis, ou coloque todos os seus links numa página Bitlink para o perfil do WhatsApp Business." },
    checker: { title: "Quer links em que as pessoas possam confiar?", text: "Crie seus próprios links curtos e peça grátis o selo de verificado para o seu perfil." },
  },
};

export function ToolPage({ id, lang }: { id: ToolId; lang: SiteLang }) {
  const [title, shortener] = OTHERS[lang];
  return (
    <MarketingPage
      lang={lang}
      content={TOOLS[id][lang]}
      path={toolPath(id, lang)}
      alternates={Object.fromEntries(SITE_LANGS.map((l) => [l, toolPath(id, l)])) as Record<SiteLang, string>}
      afterTool={AFTER[lang][id]}
      othersTitle={title}
      others={[
        ...TOOL_IDS.filter((o) => o !== id).map((o) => ({ href: toolPath(o, lang), label: TOOLS[o][lang].nav })),
        { href: shortenerPath(lang), label: shortener },
      ]}
    >
      {id === "qr" ? <QrGenerator lang={lang} /> : id === "utm" ? <UtmBuilder lang={lang} /> : id === "whatsapp" ? <WhatsappLinkGenerator lang={lang} /> : <ShortLinkChecker lang={lang} />}
    </MarketingPage>
  );
}
