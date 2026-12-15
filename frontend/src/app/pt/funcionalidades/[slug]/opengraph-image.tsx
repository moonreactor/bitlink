import { OG_SIZE, renderMarketingOg } from "@/components/marketing/ogImage";
import { FEATURE_IDS, featureBySlug, FEATURES } from "@/lib/features";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Bitlink";

export function generateStaticParams() {
  return FEATURE_IDS.map((id) => ({ slug: FEATURES[id].pt.slug }));
}

export default async function OgImage({ params }: { params: Promise<{ slug: string }> }) {
  const id = featureBySlug((await params).slug, "pt");
  const s = id ? FEATURES[id].pt : null;
  return renderMarketingOg({ lang: "pt", eyebrow: s?.nav ?? "Funcionalidades", title: s?.h1 ?? "Bitlink" });
}
