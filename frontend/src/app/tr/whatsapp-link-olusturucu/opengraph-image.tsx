import { OG_SIZE, renderMarketingOg } from "@/components/marketing/ogImage";
import { TOOLS } from "@/lib/tools";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Bitlink";

export default function OgImage() {
  const s = TOOLS["whatsapp"]["tr"];
  return renderMarketingOg({ lang: "tr", eyebrow: s.nav, title: s.h1 });
}
