import { OG_SIZE, renderMarketingOg } from "@/components/marketing/ogImage";
import { examplesMetadata } from "@/components/marketing/ExamplesGalleryPage";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Bitlink";

export default function OgImage() {
  const m = examplesMetadata("pt");
  return renderMarketingOg({ lang: "pt", eyebrow: m.crumb, title: m.title });
}
