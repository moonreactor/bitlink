import type { Metadata } from "next";
import { shortenerLanguages } from "@/lib/i18n/seo";
import { ShortenerPage } from "@/components/shortener/ShortenerPage";

export const metadata: Metadata = {
  title: "Bitlink Generator: Free Bitlink Creator & URL Shortener",
  description:
    "Free bitlink generator: create a short link in one click with no account and no limits. Custom bitlinks, QR codes and click stats free. Not affiliated with Bitly.",
  alternates: {
    canonical: "/url-shortener",
    languages: shortenerLanguages(),
  },
};

export default function Page() {
  return <ShortenerPage lang="en" />;
}
