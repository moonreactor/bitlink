import { blogIndexMetadata, BlogIndexView } from "@/components/blog/views";

export const metadata = blogIndexMetadata("id");

export default function Page() {
  return <BlogIndexView lang="id" />;
}
