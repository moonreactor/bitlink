import Link from "next/link";
import { LandingNav } from "@/components/landing/LandingNav";
import { SiteFooter } from "@/components/SiteFooter";
import { examplesPath, homePath, LANG_LABEL, SITE_LANGS, type SiteLang } from "@/lib/i18n/site";
import { breadcrumbLd, JsonLd } from "@/lib/jsonld";
import { absoluteUrl, fetchShowcase } from "@/lib/publicProfile";
import { siteUrl } from "@/lib/site";
import type { PublicDirectoryItem } from "@/lib/types";

const COPY: Record<
  SiteLang,
  { title: string; lead: string; empty: string; note: string; open: string; crumb: string; seoTitle: string; seoDescription: string }
> = {
  en: {
    crumb: "Examples",
    title: "Real Bitlink pages",
    lead: "Verified profiles that gave us permission to feature them. Name, photo and a link to their page — nothing else.",
    empty: "No profiles have accepted to appear here yet. When a verified account says yes in the consent email, they show up in this gallery.",
    note: "Only profiles with showcase consent appear. Declined or unanswered accounts are never listed.",
    open: "Open page",
    seoTitle: "Examples: real Bitlink pages | Bitlink",
    seoDescription: "A gallery of verified Bitlink profiles that consented to appear on our site.",
  },
  es: {
    crumb: "Ejemplos",
    title: "Páginas reales de Bitlink",
    lead: "Perfiles verificados que nos dieron permiso para mostrarlos. Nombre, foto y un link a su página: nada más.",
    empty: "Todavía no hay perfiles que hayan aceptado aparecer aquí. Cuando una cuenta verificada dice que sí en el email de consentimiento, se muestra en esta galería.",
    note: "Solo aparecen perfiles con consentimiento de showcase. Quienes rechazaron o no respondieron nunca se listan.",
    open: "Abrir página",
    seoTitle: "Ejemplos: páginas reales de Bitlink | Bitlink",
    seoDescription: "Galería de perfiles verificados de Bitlink que aceptaron aparecer en nuestro sitio.",
  },
  pt: {
    crumb: "Exemplos",
    title: "Páginas reais do Bitlink",
    lead: "Perfis verificados que nos deram permissão para aparecer. Nome, foto e um link para a página — nada mais.",
    empty: "Ainda não há perfis que aceitaram aparecer aqui. Quando uma conta verificada diz sim no e-mail de consentimento, ela entra nesta galeria.",
    note: "Só aparecem perfis com consentimento de showcase. Quem recusou ou não respondeu nunca é listado.",
    open: "Abrir página",
    seoTitle: "Exemplos: páginas reais do Bitlink | Bitlink",
    seoDescription: "Galeria de perfis verificados do Bitlink que consentiram em aparecer no nosso site.",
  },
  id: {
    crumb: "Contoh",
    title: "Halaman Bitlink sungguhan",
    lead: "Profil terverifikasi yang memberi izin untuk ditampilkan. Nama, foto, dan link ke halamannya — tidak lebih.",
    empty: "Belum ada profil yang setuju ditampilkan di sini. Saat akun terverifikasi menjawab ya di email persetujuan, akun itu masuk ke galeri ini.",
    note: "Hanya profil dengan persetujuan showcase yang ditampilkan. Yang menolak atau tidak menjawab tidak pernah dicantumkan.",
    open: "Buka halaman",
    seoTitle: "Contoh: halaman Bitlink sungguhan | Bitlink",
    seoDescription: "Galeri profil Bitlink terverifikasi yang setuju ditampilkan di situs kami.",
  },
  fr: {
    crumb: "Exemples",
    title: "De vraies pages Bitlink",
    lead: "Des profils vérifiés qui nous ont autorisés à les présenter. Nom, photo et lien vers leur page — rien d’autre.",
    empty: "Aucun profil n’a encore accepté d’apparaître ici. Quand un compte vérifié répond oui dans l’e-mail de consentement, il apparaît dans cette galerie.",
    note: "Seuls les profils ayant donné leur consentement apparaissent. Les comptes qui ont refusé ou qui n’ont pas répondu ne sont jamais listés.",
    open: "Ouvrir la page",
    seoTitle: "Exemples : de vraies pages Bitlink | Bitlink",
    seoDescription: "Une galerie de profils Bitlink vérifiés qui ont consenti à apparaître sur notre site.",
  },
  tr: {
    crumb: "Örnekler",
    title: "Gerçek Bitlink sayfaları",
    lead: "Bizi kendilerini sergilemeye yetkilendiren doğrulanmış profiller. Ad, fotoğraf ve sayfalarına link — başka bir şey yok.",
    empty: "Henüz hiçbir profil burada görünmeyi kabul etmedi. Doğrulanmış bir hesap izin e-postasına evet yanıtı verdiğinde bu galeride yer alır.",
    note: "Yalnızca izin veren profiller görünür. Reddeden ya da yanıt vermeyen hesaplar asla listelenmez.",
    open: "Sayfayı aç",
    seoTitle: "Örnekler: gerçek Bitlink sayfaları | Bitlink",
    seoDescription: "Sitemizde yer almayı kabul eden doğrulanmış Bitlink profillerinden oluşan bir galeri.",
  },
};

function Card({ item, openLabel }: { item: PublicDirectoryItem; openLabel: string }) {
  const avatar = absoluteUrl(item.avatar_url);
  return (
    <li className="rounded-2xl border border-ink/10 p-5">
      <div className="flex items-center gap-4">
        {avatar ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={avatar} alt="" width={56} height={56} className="h-14 w-14 rounded-full object-cover" />
        ) : (
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-mist text-lg font-bold">
            {item.display_name.slice(0, 1).toUpperCase()}
          </span>
        )}
        <div className="min-w-0">
          <p className="truncate font-semibold">{item.display_name}</p>
          <p className="truncate text-sm text-meetup-muted">@{item.username}</p>
        </div>
      </div>
      {item.bio && <p className="mt-3 line-clamp-3 text-sm text-meetup-muted">{item.bio}</p>}
      <Link href={`/${item.username}`} className="mt-4 inline-block text-sm font-medium underline underline-offset-4">
        {openLabel}
      </Link>
    </li>
  );
}

export async function ExamplesGalleryPage({ lang }: { lang: SiteLang }) {
  const t = COPY[lang];
  const items = await fetchShowcase(48);
  const path = examplesPath(lang);
  const alternates = Object.fromEntries(SITE_LANGS.map((l) => [l, examplesPath(l)])) as Record<SiteLang, string>;
  const WEB = siteUrl();

  return (
    <div lang={LANG_LABEL[lang].html} className="landing-root min-h-screen overflow-x-clip bg-white text-ink">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            breadcrumbLd([
              { name: "Bitlink", path: homePath(lang) },
              { name: t.crumb, path },
            ]),
            {
              "@type": "CollectionPage",
              "@id": `${WEB}${path}`,
              name: t.title,
              description: t.seoDescription,
              url: `${WEB}${path}`,
              inLanguage: LANG_LABEL[lang].html,
              isAccessibleForFree: true,
            },
          ],
        }}
      />
      <LandingNav lang={lang} alternates={alternates} />
      <main id="main" className="px-5 py-16 md:px-8 md:py-24">
        <div className="mx-auto max-w-5xl">
          <h1 className="font-display text-4xl font-extrabold tracking-tight md:text-6xl">{t.title}</h1>
          <p className="mt-4 max-w-2xl text-lg text-meetup-muted">{t.lead}</p>
          <p className="mt-2 max-w-2xl text-sm text-meetup-muted">{t.note}</p>
          {items.length === 0 ? (
            <p className="mt-12 rounded-2xl bg-mist p-6 text-meetup-muted">{t.empty}</p>
          ) : (
            <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((item) => (
                <Card key={item.username} item={item} openLabel={t.open} />
              ))}
            </ul>
          )}
        </div>
      </main>
      <SiteFooter lang={lang} />
    </div>
  );
}

export function examplesMetadata(lang: SiteLang) {
  return COPY[lang];
}
