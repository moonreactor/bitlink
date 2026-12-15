import { OG_SIZE, renderMarketingOg } from "@/components/marketing/ogImage";
import { SOLUTION_IDS, solutionBySlug, SOLUTIONS } from "@/lib/solutions";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Bitlink";

export function generateStaticParams() {
  return SOLUTION_IDS.map((id) => ({ slug: SOLUTIONS[id].en.slug }));
}

export default async function OgImage({ params }: { params: Promise<{ slug: string }> }) {
  const id = solutionBySlug((await params).slug, "en");
  const s = id ? SOLUTIONS[id].en : null;
  return renderMarketingOg({ lang: "en", eyebrow: s?.nav ?? "Solutions", title: s?.h1 ?? "Bitlink" });
}
