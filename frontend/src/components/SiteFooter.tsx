import Link from "next/link";
import { BitlinkLogo } from "@/components/BitlinkLogo";
import { LANDING } from "@/lib/i18n/landing-copy";
import { REPORT_COPY } from "@/lib/i18n/report-copy";
import { SOLUTION_IDS, solutionPath, SOLUTIONS } from "@/lib/solutions";
import { FEATURE_IDS, featurePath, FEATURES } from "@/lib/features";
import { TOOL_IDS, toolPath, TOOLS } from "@/lib/tools";
import { aboutPath, examplesPath, homePath, linkInBioPath, resourcesPath, shortenerPath, successStoriesPath, type SiteLang } from "@/lib/i18n/site";

const SOLUTIONS_TITLE: Record<SiteLang, string> = { en: "Solutions", es: "Soluciones", pt: "Soluções", id: "Solusi" };
const FEATURES_TITLE: Record<SiteLang, string> = { en: "Features", es: "Funciones", pt: "Funcionalidades", id: "Fitur" };
const TOOLS_TITLE: Record<SiteLang, string> = { en: "Free tools", es: "Herramientas", pt: "Ferramentas", id: "Alat gratis" };
const RESOURCES_LABEL: Record<SiteLang, string> = { en: "All resources", es: "Todos los recursos", pt: "Todos os recursos", id: "Semua sumber daya" };
const EXAMPLES_LABEL: Record<SiteLang, string> = { en: "Examples", es: "Ejemplos", pt: "Exemplos", id: "Contoh" };
const STORIES_LABEL: Record<SiteLang, string> = { en: "Success stories", es: "Casos de éxito", pt: "Casos de sucesso", id: "Kisah sukses" };

type Column = { title: string; links: { href: string; label: string }[] };

function columns(lang: SiteLang): Column[] {
  const f = LANDING[lang].footer;
  const product: Column = {
    title: f.product,
    links: [
      { href: aboutPath(lang), label: f.about },
      { href: linkInBioPath(lang), label: f.linkInBio },
      { href: shortenerPath(lang), label: f.freeShortener },
      // Cross-language entry points keep the other shorteners discoverable for SEO.
      ...(lang === "en"
        ? [
            { href: shortenerPath("es"), label: "Acortador de links gratis" },
            { href: shortenerPath("pt"), label: "Encurtador de links grátis" },
            { href: shortenerPath("id"), label: "Pemendek link gratis" },
          ]
        : lang === "es"
          ? [{ href: shortenerPath("pt"), label: "Encurtador de links grátis" }]
          : [{ href: shortenerPath("es"), label: "Acortador de links gratis" }]),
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
          { href: "/blog", label: "Blog in English" },
          { href: "/es/blog", label: "Blog en español" },
          { href: "/pt/blog", label: "Blog em português" },
        ],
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
          { href: "/blog", label: "Blog in English" },
          { href: "/es/blog", label: "Blog en español" },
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
          { href: "/blog", label: "Blog in English" },
          { href: "/pt/blog", label: "Blog em português" },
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
        { href: "/es/blog", label: "Blog en español" },
        { href: "/es/blog/que-es-un-link-en-bio", label: "Qué es un link en bio" },
        { href: "/pt/blog", label: "Blog em português" },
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
