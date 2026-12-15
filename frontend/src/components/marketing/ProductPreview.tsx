import { getExamples } from "@/components/landing/examples";
import { PhoneFrame, ProfilePreview } from "@/components/landing/ProfilePreview";
import type { SiteLang } from "@/lib/i18n/site";

const CAPTION: Record<SiteLang, string> = {
  en: "Product preview — how a Bitlink page can look",
  es: "Vista del producto — así puede verse una página Bitlink",
  pt: "Prévia do produto — assim pode ficar uma página Bitlink",
  id: "Pratinjau produk — contoh tampilan halaman Bitlink",
  fr: "Aperçu du produit — à quoi peut ressembler une page Bitlink",
  tr: "Ürün önizlemesi — Bitlink sayfası nasıl görünebilir",
};

/** Reuses the same profile UI as the homepage (real link types, not a stock photo). */
export function ProductPreview({ lang, exampleId }: { lang: SiteLang; exampleId: string }) {
  const profile = getExamples(lang).find((e) => e.id === exampleId);
  if (!profile) return null;
  const url = profile.domain ?? `bitlink.click/${profile.handle}`;
  return (
    <figure className="mt-10 flex flex-col items-center">
      <PhoneFrame url={url} className="w-[260px] max-w-full" screenClassName="h-[440px]">
        <ProfilePreview profile={profile} />
      </PhoneFrame>
      <figcaption className="mt-3 text-center text-sm text-meetup-muted">{CAPTION[lang]}</figcaption>
    </figure>
  );
}
