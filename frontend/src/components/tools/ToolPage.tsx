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
  id: ["Alat gratis lainnya", "Pemendek link"],
  fr: ["Plus d’outils gratuits", "Raccourcisseur de liens"],
  tr: ["Daha fazla ücretsiz araç", "Link kısaltıcı"],
};

/** Sign-up invite under tools that don't show one after a successful result (QR/UTM do). */
const AFTER: Partial<Record<ToolId, Record<SiteLang, { title: string; text: string }>>> = {
  whatsapp: {
    en: {
      title: "Want to know how many people tap it?",
      text: "Shorten the link in a free account, or put all your links on one Bitlink page for your WhatsApp Business profile.",
    },
    es: {
      title: "¿Quieres saber cuánta gente lo toca?",
      text: "Acorta el link en una cuenta gratis, o pon todos tus links en una página Bitlink para tu perfil de WhatsApp Business.",
    },
    pt: {
      title: "Quer saber quantas pessoas tocam?",
      text: "Encurte o link numa conta grátis, ou coloque todos os seus links numa página Bitlink para o perfil do WhatsApp Business.",
    },
    id: {
      title: "Mau tahu berapa orang yang mengekliknya?",
      text: "Pendekkan link-nya di akun gratis, atau taruh semua link kamu di satu halaman Bitlink untuk profil WhatsApp Business.",
    },
    fr: {
      title: "Tu veux savoir combien de personnes l’ouvrent ?",
      text: "Raccourcis le lien dans un compte gratuit, ou mets tous tes liens sur une seule page Bitlink pour ton profil WhatsApp Business.",
    },
    tr: {
      title: "Kaç kişinin açtığını bilmek ister misin?",
      text: "Linki ücretsiz bir hesapta kısalt ya da WhatsApp Business profilin için tüm linklerini tek bir Bitlink sayfasında topla.",
    },
  },
  checker: {
    en: {
      title: "Want links people can trust?",
      text: "Create your own short links and add a verified badge to your profile for free.",
    },
    es: {
      title: "¿Quieres links en los que se pueda confiar?",
      text: "Crea tus propios links cortos y pide gratis la insignia de verificado para tu perfil.",
    },
    pt: {
      title: "Quer links em que as pessoas possam confiar?",
      text: "Crie seus próprios links curtos e peça grátis o selo de verificado para o seu perfil.",
    },
    id: {
      title: "Mau link yang bisa dipercaya orang?",
      text: "Buat link pendek kamu sendiri dan ajukan lencana terverifikasi untuk profilmu, gratis.",
    },
    fr: {
      title: "Tu veux des liens auxquels on peut faire confiance ?",
      text: "Crée tes propres liens courts et demande gratuitement le badge de vérification pour ton profil.",
    },
    tr: {
      title: "Güvenilir linkler mi istiyorsun?",
      text: "Kendi kısa linklerini oluştur ve profilin için ücretsiz doğrulanmış rozeti iste.",
    },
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
      afterTool={AFTER[id]?.[lang]}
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
