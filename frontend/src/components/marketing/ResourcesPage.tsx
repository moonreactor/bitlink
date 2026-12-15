import Link from "next/link";
import { LandingNav } from "@/components/landing/LandingNav";
import { SiteFooter } from "@/components/SiteFooter";
import { articlePath, CATEGORIES, categoryPath, getArticlesByCategory } from "@/lib/content";
import type { Lang } from "@/lib/content/types";
import { FEATURE_IDS, featurePath, FEATURES } from "@/lib/features";
import { examplesPath, hasBlog, homePath, LANG_LABEL, linkInBioPath, resourcesPath, SITE_LANGS, shortenerPath, successStoriesPath, type SiteLang } from "@/lib/i18n/site";
import { breadcrumbLd, JsonLd } from "@/lib/jsonld";
import { SOLUTION_IDS, solutionPath, SOLUTIONS } from "@/lib/solutions";
import { TOOL_IDS, toolPath, TOOLS } from "@/lib/tools";

const UI: Record<SiteLang, Record<"title" | "lead" | "tools" | "features" | "solutions" | "more" | "examples" | "stories" | "all" | "shortener" | "bio" | "crumb", string>> = {
  en: { crumb: "Resources", title: "Resources", lead: "Free tools, guides and comparisons for your link in bio and short links.", tools: "Free tools", features: "Features", solutions: "By use case", more: "More", examples: "Real examples", stories: "Success stories", all: "See all", shortener: "URL shortener", bio: "Link in bio" },
  es: { crumb: "Recursos", title: "Recursos", lead: "Herramientas gratis, guías y comparativas para tu link en bio y tus links cortos.", tools: "Herramientas gratis", features: "Funciones", solutions: "Según tu actividad", more: "Más", examples: "Ejemplos reales", stories: "Casos de éxito", all: "Ver todo", shortener: "Acortador de links", bio: "Link en bio" },
  pt: { crumb: "Recursos", title: "Recursos", lead: "Ferramentas grátis, guias e comparativos para o seu link na bio e links curtos.", tools: "Ferramentas grátis", features: "Funcionalidades", solutions: "Por atividade", more: "Mais", examples: "Exemplos reais", stories: "Casos de sucesso", all: "Ver tudo", shortener: "Encurtador de links", bio: "Link na bio" },
  id: { crumb: "Sumber daya", title: "Sumber daya", lead: "Alat gratis dan panduan untuk link di bio dan link pendek kamu.", tools: "Alat gratis", features: "Fitur", solutions: "Per bidang usaha", more: "Lainnya", examples: "Contoh nyata", stories: "Kisah sukses", all: "Lihat semua", shortener: "Pemendek link", bio: "Link di bio" },
  fr: { crumb: "Ressources", title: "Ressources", lead: "Outils gratuits, guides et comparatifs pour ton lien en bio et tes liens courts.", tools: "Outils gratuits", features: "Fonctionnalités", solutions: "Par cas d’usage", more: "Plus", examples: "Exemples réels", stories: "Histoires de réussite", all: "Tout voir", shortener: "Raccourcisseur d’URL", bio: "Lien en bio" },
  tr: { crumb: "Kaynaklar", title: "Kaynaklar", lead: "Bio linkin ve kısa linklerin için ücretsiz araçlar, rehberler ve karşılaştırmalar.", tools: "Ücretsiz araçlar", features: "Özellikler", solutions: "Kullanım alanına göre", more: "Daha fazla", examples: "Gerçek örnekler", stories: "Başarı hikâyeleri", all: "Hepsini gör", shortener: "URL kısaltıcı", bio: "Bio linki" },
};

type Item = { href: string; label: string; text?: string };

function Section({ title, items, more }: { title: string; items: Item[]; more?: Item }) {
  return (
    <section className="mt-14">
      <div className="flex items-baseline justify-between gap-4">
        <h2 className="font-display text-2xl font-bold">{title}</h2>
        {more && (
          <Link href={more.href} className="text-sm font-medium underline underline-offset-4" aria-label={`${more.label}: ${title}`}>
            {more.label}
          </Link>
        )}
      </div>
      <ul className="mt-5 grid gap-x-8 gap-y-5 sm:grid-cols-2">
        {items.map((i) => (
          <li key={i.href}>
            <Link href={i.href} className="font-semibold underline-offset-4 hover:underline">
              {i.label}
            </Link>
            {i.text && <p className="mt-1 text-sm text-meetup-muted">{i.text}</p>}
          </li>
        ))}
      </ul>
    </section>
  );
}

export function ResourcesPage({ lang }: { lang: SiteLang }) {
  const t = UI[lang];
  const alternates = Object.fromEntries(SITE_LANGS.map((l) => [l, resourcesPath(l)])) as Record<SiteLang, string>;
  return (
    <div lang={LANG_LABEL[lang].html} className="landing-root min-h-screen overflow-x-clip bg-white text-ink">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            breadcrumbLd([
              { name: "Bitlink", path: homePath(lang) },
              { name: t.crumb, path: resourcesPath(lang) },
            ]),
          ],
        }}
      />
      <LandingNav lang={lang} alternates={alternates} />
      <main id="main" className="px-5 py-16 md:px-8 md:py-24">
        <div className="mx-auto max-w-3xl">
          <h1 className="font-display text-4xl font-extrabold tracking-tight md:text-6xl">{t.title}</h1>
          <p className="mt-4 max-w-xl text-lg text-meetup-muted">{t.lead}</p>
          <Section
            title={t.tools}
            items={[
              ...TOOL_IDS.map((id) => ({ href: toolPath(id, lang), label: TOOLS[id][lang].nav, text: TOOLS[id][lang].description })),
              { href: shortenerPath(lang), label: t.shortener },
              { href: linkInBioPath(lang), label: t.bio },
            ]}
          />
          <Section title={t.features} items={FEATURE_IDS.map((id) => ({ href: featurePath(id, lang), label: FEATURES[id][lang].nav, text: FEATURES[id][lang].lead }))} />
          <Section title={t.solutions} items={SOLUTION_IDS.map((id) => ({ href: solutionPath(id, lang), label: SOLUTIONS[id][lang].nav, text: SOLUTIONS[id][lang].lead }))} />
          <Section
            title={t.more}
            items={[
              { href: examplesPath(lang), label: t.examples },
              { href: successStoriesPath(lang), label: t.stories },
            ]}
          />
          {hasBlog(lang) && CATEGORIES[lang as Lang].map((c) => {
            const articles = getArticlesByCategory(lang as Lang, c.id).slice(0, 6);
            if (!articles.length) return null;
            return (
              <Section
                key={c.id}
                title={c.title}
                more={{ href: categoryPath(lang as Lang, c.slug), label: t.all }}
                items={articles.map((a) => ({ href: articlePath(lang as Lang, a.slug), label: a.title }))}
              />
            );
          })}
        </div>
      </main>
      <SiteFooter lang={lang} />
    </div>
  );
}
