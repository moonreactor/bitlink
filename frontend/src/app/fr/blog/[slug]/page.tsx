import { articleMetadata, articleParams, ArticleView } from "@/components/blog/views";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return articleParams("fr");
}

export async function generateMetadata({ params }: Props) {
  return articleMetadata("fr", (await params).slug);
}

export default async function Page({ params }: Props) {
  return <ArticleView lang="fr" slug={(await params).slug} />;
}
