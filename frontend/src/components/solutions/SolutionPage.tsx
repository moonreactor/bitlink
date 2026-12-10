import Image from "next/image";
import Link from "next/link";
import { LandingNav } from "@/components/landing/LandingNav";
import { SiteFooter } from "@/components/SiteFooter";
import { articlePath } from "@/lib/content";
import { LANG_LABEL, linkInBioPath, SITE_LANGS, type SiteLang } from "@/lib/i18n/site";
import { breadcrumbLd, faqLd, JsonLd, softwareLd } from "@/lib/jsonld";
import { siteUrl } from "@/lib/site";
import { SOLUTION_IDS, SOLUTION_IMAGE, solutionPath, SOLUTIONS, type SolutionId } from "@/lib/solutions";

const UI: Record<SiteLang, { cta: string; note: string; steps: string; faq: string; guides: string; others: string; bio: string }> = {
  en: { cta: "Create my page", note: "Free forever. No plans, no card.", steps: "How to set it up", faq: "Frequently asked questions", guides: "Guides", others: "Bitlink for other uses", bio: "All link in bio features" },
  es: { cta: "Crear mi página", note: "Gratis para siempre. Sin planes ni tarjeta.", steps: "Cómo configurarlo", faq: "Preguntas frecuentes", guides: "Guías", others: "Bitlink para otros usos", bio: "Todas las funciones del link en bio" },
  pt: { cta: "Criar minha página", note: "Grátis para sempre. Sem planos, sem cartão.", steps: "Como configurar", faq: "Perguntas frequentes", guides: "Guias", others: "Bitlink para outros usos", bio: "Todos os recursos do link na bio" },
};

export function SolutionPage({ id, lang }: { id: SolutionId; lang: SiteLang }) {
  const s = SOLUTIONS[id][lang];
  const t = UI[lang];
  const path = solutionPath(id, lang);
  const alternates = Object.fromEntries(SITE_LANGS.map((l) => [l, solutionPath(id, l)])) as Record<SiteLang, string>;
  const WEB = siteUrl();
  return (
    <div lang={LANG_LABEL[lang].html} className="landing-root min-h-screen overflow-x-clip bg-white text-ink">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            softwareLd(),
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
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link href="/register" className="mu-btn-primary">
              {t.cta}
            </Link>
            <span className="text-sm text-meetup-muted">{t.note}</span>
          </div>
          <Image
            src={SOLUTION_IMAGE[id]}
            alt=""
            width={900}
            height={600}
            priority
            className="mt-10 h-56 w-full rounded-2xl object-cover md:h-80"
          />

          <ul className="mt-14 grid gap-8 sm:grid-cols-2">
            {s.benefits.map((b) => (
              <li key={b.title}>
                <h2 className="font-display text-lg font-bold">{b.title}</h2>
                <p className="mt-1 text-meetup-muted">{b.text}</p>
              </li>
            ))}
          </ul>

          <section className="mt-16">
            <h2 className="font-display text-2xl font-bold md:text-3xl">{t.steps}</h2>
            <ol className="mt-4 list-decimal space-y-2 pl-5 text-ink/80">
              {s.steps.map((step) => (
                <li key={step}>{step}</li>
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
              {s.guides.map((g) => (
                <li key={g.slug}>
                  <Link href={articlePath(lang, g.slug)} className="font-medium underline underline-offset-4">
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

          <nav aria-label={t.others} className="mt-10">
            <h2 className="font-display text-xl font-bold">{t.others}</h2>
            <ul className="mt-3 flex flex-wrap gap-3">
              {SOLUTION_IDS.filter((other) => other !== id).map((other) => (
                <li key={other}>
                  <Link href={solutionPath(other, lang)} className="rounded-full border border-ink/15 px-4 py-2 text-sm font-medium hover:border-ink/40">
                    {SOLUTIONS[other][lang].nav}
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
