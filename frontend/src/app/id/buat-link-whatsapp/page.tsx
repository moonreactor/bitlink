import { ToolPage } from "@/components/tools/ToolPage";
import { toolMetadata } from "@/lib/i18n/seo";

export const metadata = toolMetadata("whatsapp", "id");

export default function Page() {
  return <ToolPage id="whatsapp" lang="id" />;
}
