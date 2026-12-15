import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { FeaturePage } from "@/components/marketing/FeaturePage";
import { FEATURE_IDS, featureBySlug, FEATURES } from "@/lib/features";
import { featureMetadata } from "@/lib/i18n/seo";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return FEATURE_IDS.map((id) => ({ slug: FEATURES[id].fr.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const id = featureBySlug((await params).slug, "fr");
  return id ? featureMetadata(id, "fr") : {};
}

export default async function Page({ params }: Props) {
  const id = featureBySlug((await params).slug, "fr");
  if (!id) notFound();
  return <FeaturePage id={id} lang="fr" />;
}
