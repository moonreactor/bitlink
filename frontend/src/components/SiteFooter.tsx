import Link from "next/link";
import { BitlinkLogo } from "@/components/BitlinkLogo";
import { LANDING } from "@/lib/i18n/landing-copy";
import { REPORT_COPY } from "@/lib/i18n/report-copy";
import { SOLUTION_IDS, solutionPath, SOLUTIONS } from "@/lib/solutions";
import { FEATURE_IDS, featurePath, FEATURES } from "@/lib/features";
import { TOOL_IDS, toolPath, TOOLS } from "@/lib/tools";
import { aboutPath, examplesPath, hasBlog, homePath, linkInBioPath, resourcesPath, SITE_LANGS, shortenerPath, successStoriesPath, type SiteLang } from "@/lib/i18n/site";

const SOLUTIONS_TITLE: Record<SiteLang, string> = { en: "Solutions", es: "Soluciones", pt: "Soluções", id: "Solusi", fr: "Solutions", tr: "Çözümler" };
const FEATURES_TITLE: Record<SiteLang, string> = { en: "Features", es: "Funciones", pt: "Funcionalidades", id: "Fitur", fr: "Fonctionnalités", tr: "Özellikler" };
const TOOLS_TITLE: Record<SiteLang, string> = { en: "Free tools", es: "Herramientas", pt: "Ferramentas", id: "Alat gratis", fr: "Outils gratuits", tr: "Ücretsiz araçlar" };
const RESOURCES_LABEL: Record<SiteLang, string> = { en: "All resources", es: "Todos los recursos", pt: "Todos os recursos", id: "Semua sumber daya", fr: "Toutes les ressources", tr: "Tüm kaynaklar" };
const EXAMPLES_LABEL: Record<SiteLang, string> = { en: "Examples", es: "Ejemplos", pt: "Exemplos", id: "Contoh", fr: "Exemples", tr: "Örnekler" };
const STORIES_LABEL: Record<SiteLang, string> = { en: "Success stories", es: "Casos de éxito", pt: "Casos de sucesso", id: "Kisah sukses", fr: "Histoires de réussite", tr: "Başarı hikâyeleri" };

/** Each language's own name for its blog, shown to visitors of every other language. */
const BLOG_LINK_LABEL: Record<SiteLang, string> = {
  en: "Blog in English",
  es: "Blog en español",
  pt: "Blog em português",
  id: "Blog dalam Bahasa Indonesia",
  fr: "Blog en français",
  tr: "Türkçe blog",
};

const blogBase = (l: SiteLang) => (l === "en" ? "/blog" : `/${l}/blog`);

/** Links to the blogs in the other languages, so every language is reachable from every footer. */
const otherBlogs = (lang: SiteLang) =>
  SITE_LANGS.filter((l) => l !== lang && hasBlog(l)).map((l) => ({ href: blogBase(l), label: BLOG_LINK_LABEL[l] }));

type Column = { title: string; links: { href: string; label: string }[] };

function columns(lang: SiteLang): Column[] {
  const f = LANDING[lang].footer;
  const product: Column = {
    title: f.product,
    links: [
      { href: aboutPath(lang), label: f.about },
      { href: linkInBioPath(lang), label: f.linkInBio },
      { href: shortenerPath(lang), label: f.freeShortener },
      // Cross-language entry points: every language links to the other shorteners (SEO + discovery).
      ...SITE_LANGS.filter((l) => l !== lang).map((l) => ({ href: shortenerPath(l), label: LANDING[l].footer.freeShortener })),
      { href: "/register", label: f.signUp },
      { href: "/login", label: f.login },
    ],
  };

  if (lang === "id") {
    return [
      product,
      {
        title: f.guides,
        links: [
          { href: "/id/blog/apa-itu-link-di-bio", label: "Apa itu link di bio" },
          { href: "/id/blog/cara-menaruh-banyak-link-di-bio-instagram", label: "Banyak link di Instagram" },
          { href: "/id/blog/cara-membuat-link-whatsapp", label: "Cara membuat link WhatsApp" },
          { href: "/id/blog", label: "Semua artikel" },
        ],
      },
      {
        title: f.blog,
        links: [
          { href: "/id/blog", label: "Blog Bitlink" },
          ...otherBlogs(lang),
        ],
      },
    ];
  }

  if (lang === "tr") {
    return [
      product,
      {
        title: f.guides,
        links: [
          { href: "/tr/blog/bio-linki-nedir", label: "Bio linki nedir" },
          { href: "/tr/blog/instagram-biyografisine-birden-fazla-link-ekleme", label: "Instagram’da birden fazla link" },
          { href: "/tr/blog/whatsapp-linki-olusturma", label: "WhatsApp linki oluşturma" },
          { href: "/tr/blog", label: "Tüm yazılar" },
        ],
      },
      {
        title: f.blog,
        links: [{ href: "/tr/blog", label: "Bitlink Blog" }, ...otherBlogs(lang)],
      },
    ];
  }

  if (lang === "fr") {
    return [
      product,
      {
        title: f.guides,
        links: [
          { href: "/fr/blog/qu-est-ce-qu-un-lien-en-bio", label: "Qu’est-ce qu’un lien en bio" },
          { href: "/fr/blog/plusieurs-liens-dans-la-bio-instagram", label: "Plusieurs liens sur Instagram" },
          { href: "/fr/blog/creer-un-lien-whatsapp", label: "Créer un lien WhatsApp" },
          { href: "/fr/blog", label: "Tous les articles" },
        ],
      },
      {
        title: f.blog,
        links: [{ href: "/fr/blog", label: "Blog Bitlink" }, ...otherBlogs(lang)],
      },
    ];
  }

  if (lang === "pt") {
    return [
      product,
      {
        title: f.guides,
        links: [
          { href: "/pt/blog/o-que-e-link-na-bio", label: "O que é link na bio" },
          { href: "/pt/blog", label: "Todos os artigos" },
        ],
      },
      {
        title: f.blog,
        links: [
          { href: "/pt/blog", label: "Blog do Bitlink" },
          ...otherBlogs(lang),
        ],
      },
    ];
  }

  if (lang === "es") {
    return [
      product,
      {
        title: f.guides,
        links: [
          { href: "/es/blog/que-es-un-link-en-bio", label: "Qué es un link en bio" },
          { href: "/es/blog", label: "Todos los artículos" },
        ],
      },
      {
        title: f.blog,
        links: [
          { href: "/es/blog", label: "Blog de Bitlink" },
          ...otherBlogs(lang),
        ],
      },
    ];
  }

  return [
    product,
    {
      title: f.guides,
      links: [
        { href: "/blog/what-is-a-link-in-bio", label: "What is a link in bio" },
        { href: "/blog/how-to-add-multiple-links-on-instagram", label: "Multiple links on Instagram" },
        { href: "/blog/what-are-utm-parameters", label: "UTM parameters" },
        { href: "/blog/bitlink-vs-linktree", label: "Bitlink vs Linktree" },
        { href: "/blog/bitlink-vs-bitly", label: "Bitlink vs Bitly" },
      ],
    },
    {
      title: f.blog,
      links: [
        { href: "/blog", label: "All articles" },
        { href: "/blog/category/news", label: "News" },
        { href: "/blog/link-in-bio-glossary", label: "Glossary" },
        ...otherBlogs(lang),
        { href: "/es/blog/que-es-un-link-en-bio", label: "Qué es un link en bio" },
        { href: "/id/blog/apa-itu-link-di-bio", label: "Apa itu link di bio" },
        { href: "/fr/blog/qu-est-ce-qu-un-lien-en-bio", label: "Qu’est-ce qu’un lien en bio" },
      ],
    },
  ];
}

export function SiteFooter({ lang = "en" }: { lang?: SiteLang }) {
  const f = LANDING[lang].footer;
  return (
    <footer className="bg-[#1a1a1a] px-5 py-12 text-white md:px-8">
      <div className="mx-auto grid max-w-6xl gap-10 sm:grid-cols-2 md:grid-cols-4">
        <div>
          <BitlinkLogo onDark height={26} href={homePath(lang)} />
          <p className="mt-4 max-w-xs text-sm text-white/55">{f.tagline}</p>
          <a
            href="https://www.instagram.com/bitlink.click/"
            rel="me noopener"
            target="_blank"
            className="mt-4 inline-block text-sm text-white/65 hover:text-white"
          >
            Instagram · @bitlink.click
          </a>
        </div>
        {[
          ...columns(lang),
          {
            title: FEATURES_TITLE[lang],
            links: FEATURE_IDS.map((id) => ({ href: featurePath(id, lang), label: FEATURES[id][lang].nav })),
          },
          {
            title: TOOLS_TITLE[lang],
            links: [
              ...TOOL_IDS.map((id) => ({ href: toolPath(id, lang), label: TOOLS[id][lang].nav })),
              { href: resourcesPath(lang), label: RESOURCES_LABEL[lang] },
              { href: examplesPath(lang), label: EXAMPLES_LABEL[lang] },
              { href: successStoriesPath(lang), label: STORIES_LABEL[lang] },
            ],
          },
          {
            title: SOLUTIONS_TITLE[lang],
            links: SOLUTION_IDS.map((id) => ({ href: solutionPath(id, lang), label: SOLUTIONS[id][lang].nav })),
          },
        ].map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <p className="text-xs font-bold uppercase tracking-wider text-white/40">{col.title}</p>
            <ul className="mt-3 space-y-2">
              {col.links.map((l) => (
                <li key={l.href + l.label}>
                  <Link href={l.href} className="text-sm text-white/65 hover:text-white">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <p className="mx-auto mt-10 max-w-6xl text-xs text-white/35">
        © {new Date().getFullYear()} Bitlink (bitlink.click) · {f.note}
      </p>
      <p className="mx-auto mt-2 max-w-6xl text-xs text-white/35">
        {f.notBitly}{" "}
        <Link href={`${aboutPath(lang)}#bitlink-vs-bitly`} className="underline underline-offset-2 hover:text-white">
          {f.about}
        </Link>
        {" · "}
        <Link href="/report" className="underline underline-offset-2 hover:text-white">
          {REPORT_COPY[lang].pageTitle}
        </Link>
      </p>
    </footer>
  );
}
