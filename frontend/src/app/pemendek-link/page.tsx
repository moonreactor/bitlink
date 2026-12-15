import type { Metadata } from "next";
import { ShortenerPage } from "@/components/shortener/ShortenerPage";
import { shortenerLanguages } from "@/lib/i18n/seo";

export const metadata: Metadata = {
  title: "Pemendek link gratis, tanpa daftar dan tanpa batas | Bitlink",
  description:
    "Pemendek link gratis: pendekkan link tanpa daftar dan tanpa batas. Alternatif gratis untuk Bitly dengan link kustom, kode QR, dan statistik klik.",
  alternates: {
    canonical: "/pemendek-link",
    languages: shortenerLanguages(),
  },
};

export default function Page() {
  return <ShortenerPage lang="id" />;
}
