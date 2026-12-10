import { ToolPage } from "@/components/tools/ToolPage";
import { toolMetadata } from "@/lib/i18n/seo";

export const metadata = toolMetadata("qr", "pt");

export default function Page() {
  return <ToolPage id="qr" lang="pt" />;
}
