import type { Metadata } from "next";
import { ShortenerPage } from "@/components/shortener/ShortenerPage";
import { shortenerLanguages } from "@/lib/i18n/seo";

export const metadata: Metadata = {
  title: "Raccourcisseur de liens gratuit, sans inscription et sans limite | Bitlink",
  description:
    "Raccourcisseur de liens gratuit : raccourcis tes liens sans inscription et sans limite. Une alternative gratuite à Bitly avec liens personnalisés, QR codes et statistiques de clics.",
  alternates: {
    canonical: "/raccourcisseur-de-liens",
    languages: shortenerLanguages(),
  },
};

export default function Page() {
  return <ShortenerPage lang="fr" />;
}
