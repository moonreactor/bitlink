import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SolutionPage } from "@/components/solutions/SolutionPage";
import { solutionMetadata } from "@/lib/i18n/seo";
import { SOLUTION_IDS, solutionBySlug, SOLUTIONS } from "@/lib/solutions";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return SOLUTION_IDS.map((id) => ({ slug: SOLUTIONS[id].tr.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const id = solutionBySlug((await params).slug, "tr");
  return id ? solutionMetadata(id, "tr") : {};
}

export default async function Page({ params }: Props) {
  const id = solutionBySlug((await params).slug, "tr");
  if (!id) notFound();
  return <SolutionPage id={id} lang="tr" />;
}
