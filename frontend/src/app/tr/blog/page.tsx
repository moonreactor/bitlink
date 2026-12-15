import { blogIndexMetadata, BlogIndexView } from "@/components/blog/views";

export const metadata = blogIndexMetadata("tr");

export default function Page() {
  return <BlogIndexView lang="tr" />;
}
