import { ToolPage } from "@/components/tools/ToolPage";
import { toolMetadata } from "@/lib/i18n/seo";

export const metadata = toolMetadata("whatsapp", "pt");

export default function Page() {
  return <ToolPage id="whatsapp" lang="pt" />;
}
