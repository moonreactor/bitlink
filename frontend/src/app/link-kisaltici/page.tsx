import type { Metadata } from "next";
import { ShortenerPage } from "@/components/shortener/ShortenerPage";
import { shortenerLanguages } from "@/lib/i18n/seo";

export const metadata: Metadata = {
  title: "Ücretsiz link kısaltıcı, üyeliksiz ve sınırsız | Bitlink",
  description:
    "Ücretsiz link kısaltıcı: linklerini üyeliksiz ve sınırsız kısalt. Özel linkler, QR kodları ve tıklama istatistikleriyle Bitly’ye ücretsiz bir alternatif.",
  alternates: {
    canonical: "/link-kisaltici",
    languages: shortenerLanguages(),
  },
};

export default function Page() {
  return <ShortenerPage lang="tr" />;
}
