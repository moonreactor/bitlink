import { blogIndexMetadata, BlogIndexView } from "@/components/blog/views";

export const metadata = blogIndexMetadata("fr");

export default function Page() {
  return <BlogIndexView lang="fr" />;
}
