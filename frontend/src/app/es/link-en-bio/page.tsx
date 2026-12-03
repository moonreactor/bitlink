import { LinkInBioPage } from "@/components/linkinbio/LinkInBioPage";
import { linkInBioMetadata } from "@/lib/i18n/seo";

export const metadata = linkInBioMetadata("es");

export default function Page() {
  return <LinkInBioPage lang="es" />;
}
