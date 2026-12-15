import { ToolPage } from "@/components/tools/ToolPage";
import { toolMetadata } from "@/lib/i18n/seo";

export const metadata = toolMetadata("utm", "fr");

export default function Page() {
  return <ToolPage id="utm" lang="fr" />;
}
