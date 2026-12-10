import { ResourcesPage } from "@/components/marketing/ResourcesPage";
import { resourcesMetadata } from "@/lib/i18n/seo";

export const metadata = resourcesMetadata("en");
// Articles are published by date, so refresh the lists once a day.
export const revalidate = 86400;

export default function Page() {
  return <ResourcesPage lang="en" />;
}
