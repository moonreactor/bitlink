import { OG_SIZE, renderMarketingOg } from "@/components/marketing/ogImage";
import { FEATURE_IDS, featureBySlug, FEATURES } from "@/lib/features";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Bitlink";

export function generateStaticParams() {
  return FEATURE_IDS.map((id) => ({ slug: FEATURES[id].fr.slug }));
}

export default async function OgImage({ params }: { params: Promise<{ slug: string }> }) {
  const id = featureBySlug((await params).slug, "fr");
  const s = id ? FEATURES[id].fr : null;
  return renderMarketingOg({ lang: "fr", eyebrow: s?.nav ?? "Fonctionnalités", title: s?.h1 ?? "Bitlink" });
}
