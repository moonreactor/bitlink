import { OG_SIZE, renderMarketingOg } from "@/components/marketing/ogImage";
import { successStoriesMetadata } from "@/components/marketing/SuccessStoriesPage";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Bitlink";

export default function OgImage() {
  const m = successStoriesMetadata("en");
  return renderMarketingOg({ lang: "en", eyebrow: m.crumb, title: m.title });
}
