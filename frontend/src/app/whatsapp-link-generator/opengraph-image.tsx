import { OG_SIZE, renderMarketingOg } from "@/components/marketing/ogImage";
import { TOOLS } from "@/lib/tools";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Bitlink";

export default function OgImage() {
  const s = TOOLS["whatsapp"]["en"];
  return renderMarketingOg({ lang: "en", eyebrow: s.nav, title: s.h1 });
}
