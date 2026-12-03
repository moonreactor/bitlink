import type { Metadata } from "next";
import { ShortenerPage } from "@/components/shortener/ShortenerPage";
import { shortenerLanguages } from "@/lib/i18n/seo";

export const metadata: Metadata = {
  title: "Encurtador de links grátis, sem cadastro e sem limites | Bitlink",
  description:
    "Encurtador grátis: encurte links sem cadastro e sem limites. Alternativa grátis ao Bitly com links personalizados, QR code e estatísticas de cliques.",
  alternates: {
    canonical: "/encurtador-de-links",
    languages: shortenerLanguages(),
  },
};

export default function Page() {
  return <ShortenerPage lang="pt" />;
}
