import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { LandingNav } from "@/components/landing/LandingNav";
import { ProductPreview } from "@/components/marketing/ProductPreview";
import { SiteFooter } from "@/components/SiteFooter";
import { articlePath } from "@/lib/content";
import type { Lang } from "@/lib/content/types";
import { hasBlog, LANG_LABEL, linkInBioPath, type SiteLang } from "@/lib/i18n/site";
import { breadcrumbLd, faqLd, howToLd, JsonLd, softwareLd, webApplicationLd } from "@/lib/jsonld";
import { siteUrl } from "@/lib/site";
import type { Solution } from "@/lib/solutions";

const UI: Record<
  SiteLang,
  { cta: string; note: string; steps: string; examples: string; faq: string; guides: string; bio: string }
> = {
  en: {
    cta: "Create my page",
    note: "Free forever. No plans, no card.",
    steps: "How it works",
    examples: "Concrete examples",
    faq: "Frequently asked questions",
    guides: "Guides",
    bio: "All link in bio features",
  },
  es: {
    cta: "Crear mi página",
    note: "Gratis para siempre. Sin planes ni tarjeta.",
    steps: "Cómo funciona",
    examples: "Ejemplos concretos",
    faq: "Preguntas frecuentes",
    guides: "Guías",
    bio: "Todas las funciones del link en bio",
  },
  pt: {
    cta: "Criar minha página",
    note: "Grátis para sempre. Sem planos, sem cartão.",
    steps: "Como funciona",
    examples: "Exemplos concretos",
    faq: "Perguntas frequentes",
    guides: "Guias",
    bio: "Todos os recursos do link na bio",
  },
  id: {
    cta: "Buat halaman saya",
    note: "Gratis selamanya. Tanpa paket berbayar, tanpa kartu.",
    steps: "Cara kerjanya",
    examples: "Contoh nyata",
    faq: "Pertanyaan yang sering diajukan",
    guides: "Panduan",
    bio: "Semua fitur link di bio",
  },
  fr: {
    cta: "Créer ma page",
    note: "Gratuit pour toujours. Sans abonnement, sans carte bancaire.",
    steps: "Comment ça marche",
    examples: "Exemples concrets",
    faq: "Questions fréquentes",
    guides: "Guides",
    bio: "Toutes les fonctionnalités du lien en bio",
  },
  tr: {
    cta: "Sayfamı oluştur",
    note: "Sonsuza kadar ücretsiz. Abonelik yok, kredi kartı yok.",
    steps: "Nasıl çalışır",
    examples: "Somut örnekler",
    faq: "Sık sorulan sorular",
    guides: "Rehberler",
    bio: "Bio linkinin tüm özellikleri",
  },
};

type Props = {
  lang: SiteLang;
  content: Solution;
  path: string;
  alternates: Record<SiteLang, string>;
  image?: string;
  /** Homepage-style product UI preview (example profile id). */
  previewExampleId?: string;
  /** Interactive tool shown instead of the sign-up button. */
  children?: ReactNode;
  /** Sign-up invitation shown under an interactive tool. */
  afterTool?: { title: string; text: string };
  othersTitle: string;
  others: { href: string; label: string }[];
};

/** Shared layout for solution, feature and tool landings. */
export function MarketingPage({
  lang,
  content: s,
  path,
  alternates,
  image,
  previewExampleId,
  children,
  afterTool,
  othersTitle,
  others,
}: Props) {
  const t = UI[lang];
  const WEB = siteUrl();
  return (
    <div lang={LANG_LABEL[lang].html} className="landing-root min-h-screen overflow-x-clip bg-white text-ink">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            softwareLd(),
            ...(children ? [webApplicationLd(s.nav, s.description, path, lang, image)] : []),
            howToLd(s.h1, s.steps, path, image),
            faqLd([...s.faqs], `${WEB}${path}#faq`),
            breadcrumbLd([
              { name: "Bitlink", path: lang === "en" ? "/" : `/${lang}` },
              { name: s.nav, path },
            ]),
          ],
        }}
      />
      <LandingNav lang={lang} alternates={alternates} />
      <main id="main" className="px-5 py-16 md:px-8 md:py-24">
        <div className="mx-auto max-w-3xl">
          <h1 className="font-display text-4xl font-extrabold tracking-tight md:text-6xl">{s.h1}</h1>
          <p className="mt-4 max-w-xl text-lg text-meetup-muted">{s.lead}</p>
          {children ?? (
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link href="/register" className="mu-btn-primary">
                {t.cta}
              </Link>
              <span className="text-sm text-meetup-muted">{t.note}</span>
            </div>
          )}
          {children && afterTool && (
            <aside className="mt-8 rounded-2xl bg-mist p-5">
              <p className="font-display text-lg font-bold">{afterTool.title}</p>
              <p className="mt-1 text-meetup-muted">{afterTool.text}</p>
              <Link href="/register" className="mu-btn-primary mt-4 inline-block">
                {t.cta}
              </Link>
            </aside>
          )}
          {previewExampleId ? (
            <ProductPreview lang={lang} exampleId={previewExampleId} />
          ) : (
            image && (
              <Image
                src={image}
                alt=""
                width={900}
                height={600}
                priority
                className="mt-10 h-56 w-full rounded-2xl object-cover md:h-80"
              />
            )
          )}

          <ul className="mt-14 grid gap-8 sm:grid-cols-2">
            {s.benefits.map((b) => (
              <li key={b.title}>
                <h2 className="font-display text-lg font-bold">{b.title}</h2>
                <p className="mt-1 text-meetup-muted">{b.text}</p>
              </li>
            ))}
          </ul>

          {s.examples && s.examples.length > 0 && (
            <section className="mt-16">
              <h2 className="font-display text-2xl font-bold md:text-3xl">{t.examples}</h2>
              <ul className="mt-6 space-y-6">
                {s.examples.map((ex) => (
                  <li key={ex.title}>
                    <h3 className="font-semibold">{ex.title}</h3>
                    <p className="mt-1 text-meetup-muted">{ex.text}</p>
                  </li>
                ))}
              </ul>
            </section>
          )}

          <section className="mt-16">
            <h2 className="font-display text-2xl font-bold md:text-3xl">{t.steps}</h2>
            <ol className="mt-4 list-decimal space-y-2 pl-5 text-ink/80">
              {s.steps.map((step, i) => (
                <li key={step} id={`step-${i + 1}`}>
                  {step}
                </li>
              ))}
            </ol>
          </section>

          <section id="faq" className="mt-16 scroll-mt-24">
            <h2 className="font-display text-2xl font-bold md:text-3xl">{t.faq}</h2>
            <dl className="mt-6 space-y-6">
              {s.faqs.map((f) => (
                <div key={f.q}>
                  <dt className="font-semibold">{f.q}</dt>
                  <dd className="mt-1 text-meetup-muted">{f.a}</dd>
                </div>
              ))}
            </dl>
          </section>

          <nav aria-label={t.guides} className="mt-14">
            <h2 className="font-display text-xl font-bold">{t.guides}</h2>
            <ul className="mt-3 space-y-2">
              {(hasBlog(lang) ? s.guides : []).map((g) => (
                <li key={g.slug}>
                  <Link href={articlePath(lang as Lang, g.slug)} className="font-medium underline underline-offset-4">
                    {g.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href={linkInBioPath(lang)} className="font-medium underline underline-offset-4">
                  {t.bio}
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-label={othersTitle} className="mt-10">
            <h2 className="font-display text-xl font-bold">{othersTitle}</h2>
            <ul className="mt-3 flex flex-wrap gap-3">
              {others.map((o) => (
                <li key={o.href}>
                  <Link href={o.href} className="rounded-full border border-ink/15 px-4 py-2 text-sm font-medium hover:border-ink/40">
                    {o.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </main>
      <SiteFooter lang={lang} />
    </div>
  );
}
