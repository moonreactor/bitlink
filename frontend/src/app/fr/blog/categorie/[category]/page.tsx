import { categoryMetadata, categoryParams, CategoryView } from "@/components/blog/views";

type Props = { params: Promise<{ category: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return categoryParams("fr");
}

export async function generateMetadata({ params }: Props) {
  return categoryMetadata("fr", (await params).category);
}

export default async function Page({ params }: Props) {
  return <CategoryView lang="fr" slug={(await params).category} />;
}
