import { HomePage } from "@/components/landing/HomePage";
import { homeMetadata } from "@/lib/i18n/seo";

export const metadata = homeMetadata("fr");

export default function Page() {
  return <HomePage lang="fr" />;
}
