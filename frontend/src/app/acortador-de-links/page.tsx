import type { Metadata } from "next";
import { shortenerLanguages } from "@/lib/i18n/seo";
import { ShortenerPage } from "@/components/shortener/ShortenerPage";

export const metadata: Metadata = {
  title: "Acortador de links gratis: acortar enlaces sin registro | Bitlink",
  description:
    "Acorta links y enlaces gratis, sin registro y sin límites. Alternativa gratis a Bitly con links personalizados, QR y métricas de clics con cuenta gratis.",
  alternates: {
    canonical: "/acortador-de-links",
    languages: shortenerLanguages(),
  },
};

export default function Page() {
  return <ShortenerPage lang="es" />;
}
