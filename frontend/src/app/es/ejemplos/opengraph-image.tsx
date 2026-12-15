import { OG_SIZE, renderMarketingOg } from "@/components/marketing/ogImage";
import { examplesMetadata } from "@/components/marketing/ExamplesGalleryPage";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Bitlink";

export default function OgImage() {
  const m = examplesMetadata("es");
  return renderMarketingOg({ lang: "es", eyebrow: m.crumb, title: m.title });
}
