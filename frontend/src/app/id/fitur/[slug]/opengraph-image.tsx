import { OG_SIZE, renderMarketingOg } from "@/components/marketing/ogImage";
import { FEATURE_IDS, featureBySlug, FEATURES } from "@/lib/features";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Bitlink";

export function generateStaticParams() {
  return FEATURE_IDS.map((id) => ({ slug: FEATURES[id].id.slug }));
}

export default async function OgImage({ params }: { params: Promise<{ slug: string }> }) {
  const id = featureBySlug((await params).slug, "id");
  const s = id ? FEATURES[id].id : null;
  return renderMarketingOg({ lang: "id", eyebrow: s?.nav ?? "Fitur", title: s?.h1 ?? "Bitlink" });
}
