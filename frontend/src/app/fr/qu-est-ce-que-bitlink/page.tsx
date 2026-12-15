import { AboutPage } from "@/components/about/AboutPage";
import { aboutMetadata } from "@/lib/i18n/seo";

export const metadata = aboutMetadata("fr");

export default function Page() {
  return <AboutPage lang="fr" />;
}
