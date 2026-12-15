import { OG_SIZE, renderMarketingOg } from "@/components/marketing/ogImage";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Bitlink";

export default function OgImage() {
  return renderMarketingOg({
    lang: "es",
    eyebrow: "Recursos",
    title: "Herramientas gratis, guías y comparativas",
  });
}
