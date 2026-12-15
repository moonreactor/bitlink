import type { Metadata } from "next";
import { ExamplesGalleryPage, examplesMetadata } from "@/components/marketing/ExamplesGalleryPage";
import { examplesPath, LANG_LABEL, SITE_LANGS } from "@/lib/i18n/site";
import { defaultOgImages, siteUrl } from "@/lib/site";

export function generateMetadata(): Metadata {
  const m = examplesMetadata("id");
  const path = examplesPath("id");
  const images = [{ url: `${siteUrl()}${path}/opengraph-image`, width: 1200, height: 630, alt: m.title }, ...defaultOgImages()];
  return {
    title: { absolute: m.seoTitle },
    description: m.seoDescription,
    alternates: {
      canonical: path,
      languages: Object.fromEntries([...SITE_LANGS.map((l) => [LANG_LABEL[l].html, examplesPath(l)]), ["x-default", examplesPath("en")]]),
    },
    openGraph: { title: m.seoTitle, description: m.seoDescription, url: `${siteUrl()}${path}`, siteName: "Bitlink", type: "website", locale: LANG_LABEL.id.og, images },
    twitter: { card: "summary_large_image", title: m.seoTitle, description: m.seoDescription, images: images.map((i) => i.url) },
  };
}

export default function Page() {
  return <ExamplesGalleryPage lang="id" />;
}
