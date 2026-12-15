import { OG_SIZE, renderMarketingOg } from "@/components/marketing/ogImage";
import { SOLUTION_IDS, solutionBySlug, SOLUTIONS } from "@/lib/solutions";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "Bitlink";

export function generateStaticParams() {
  return SOLUTION_IDS.map((id) => ({ slug: SOLUTIONS[id].es.slug }));
}

export default async function OgImage({ params }: { params: Promise<{ slug: string }> }) {
  const id = solutionBySlug((await params).slug, "es");
  const s = id ? SOLUTIONS[id].es : null;
  return renderMarketingOg({ lang: "es", eyebrow: s?.nav ?? "Soluciones", title: s?.h1 ?? "Bitlink" });
}
