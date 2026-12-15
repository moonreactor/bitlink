import Link from "next/link";
import { LandingNav } from "@/components/landing/LandingNav";
import { SiteFooter } from "@/components/SiteFooter";
import { homePath, LANG_LABEL, SITE_LANGS, successStoriesPath, type SiteLang } from "@/lib/i18n/site";
import { breadcrumbLd, JsonLd } from "@/lib/jsonld";
import { CASE_STUDY_QUESTIONNAIRE, type CaseStudyDraft } from "@/lib/marketing/caseStudy";
import { siteUrl } from "@/lib/site";

/**
 * Published success stories. Keep empty until real questionnaire answers exist.
 * Do not invent clients, quotes or metrics.
 */
export const PUBLISHED_CASE_STUDIES: CaseStudyDraft[] = [];

const UI: Record<
  SiteLang,
  {
    crumb: string;
    title: string;
    lead: string;
    empty: string;
    questionnaire: string;
    template: string;
    fields: string[];
    seoTitle: string;
    seoDescription: string;
  }
> = {
  en: {
    crumb: "Success stories",
    title: "Success stories",
    lead: "We only publish stories written from answers real users send us. Nothing here is invented.",
    empty: "No published stories yet. If you use Bitlink and want to share how, answer the questionnaire below — we will draft a page and send it to you for approval.",
    questionnaire: "Questionnaire",
    template: "Page template (for editors)",
    fields: ["Name / brand", "Bitlink username", "Summary", "What changed", "Concrete example", "Optional metric from their dashboard", "Optional quote"],
    seoTitle: "Success stories | Bitlink",
    seoDescription: "Real Bitlink success stories, published only with the user's answers and approval.",
  },
  es: {
    crumb: "Casos de éxito",
    title: "Casos de éxito",
    lead: "Solo publicamos historias escritas a partir de respuestas de usuarios reales. Nada aquí está inventado.",
    empty: "Todavía no hay casos publicados. Si usas Bitlink y quieres contar cómo, responde el cuestionario — armamos un borrador y te lo enviamos para aprobación.",
    questionnaire: "Cuestionario",
    template: "Plantilla de página (para editores)",
    fields: ["Nombre / marca", "Usuario de Bitlink", "Resumen", "Qué cambió", "Ejemplo concreto", "Métrica opcional de su panel", "Cita opcional"],
    seoTitle: "Casos de éxito | Bitlink",
    seoDescription: "Casos de éxito reales de Bitlink, publicados solo con las respuestas y la aprobación del usuario.",
  },
  pt: {
    crumb: "Casos de sucesso",
    title: "Casos de sucesso",
    lead: "Só publicamos histórias escritas a partir de respostas de usuários reais. Nada aqui é inventado.",
    empty: "Ainda não há casos publicados. Se você usa o Bitlink e quer contar como, responda o questionário — montamos um rascunho e enviamos para sua aprovação.",
    questionnaire: "Questionário",
    template: "Modelo de página (para editores)",
    fields: ["Nome / marca", "Usuário do Bitlink", "Resumo", "O que mudou", "Exemplo concreto", "Métrica opcional do painel", "Citação opcional"],
    seoTitle: "Casos de sucesso | Bitlink",
    seoDescription: "Casos de sucesso reais do Bitlink, publicados só com as respostas e a aprovação do usuário.",
  },
  id: {
    crumb: "Kisah sukses",
    title: "Kisah sukses",
    lead: "Kami hanya menerbitkan kisah yang ditulis dari jawaban pengguna sungguhan. Tidak ada yang dikarang di sini.",
    empty: "Belum ada kisah yang diterbitkan. Kalau kamu memakai Bitlink dan ingin bercerita, isi kuesionernya — kami buatkan draf dan kirimkan untuk kamu setujui.",
    questionnaire: "Kuesioner",
    template: "Templat halaman (untuk editor)",
    fields: ["Nama / merek", "Nama pengguna Bitlink", "Ringkasan", "Apa yang berubah", "Contoh nyata", "Metrik opsional dari dasbor", "Kutipan opsional"],
    seoTitle: "Kisah sukses | Bitlink",
    seoDescription: "Kisah sukses nyata dari Bitlink, diterbitkan hanya dengan jawaban dan persetujuan pengguna.",
  },
  fr: {
    crumb: "Histoires de réussite",
    title: "Histoires de réussite",
    lead: "Nous ne publions que des histoires rédigées à partir des réponses de vrais utilisateurs. Rien ici n’est inventé.",
    empty: "Aucune histoire publiée pour l’instant. Si tu utilises Bitlink et que tu veux raconter comment, réponds au questionnaire ci-dessous — nous rédigerons une page et te l’enverrons pour validation.",
    questionnaire: "Questionnaire",
    template: "Modèle de page (pour les rédacteurs)",
    fields: ["Nom / marque", "Nom d’utilisateur Bitlink", "Résumé", "Ce qui a changé", "Exemple concret", "Chiffre facultatif de son tableau de bord", "Citation facultative"],
    seoTitle: "Histoires de réussite | Bitlink",
    seoDescription: "De vraies histoires de réussite Bitlink, publiées uniquement avec les réponses et l’accord de l’utilisateur.",
  },
  tr: {
    crumb: "Başarı hikâyeleri",
    title: "Başarı hikâyeleri",
    lead: "Yalnızca gerçek kullanıcıların yanıtlarından yazılan hikâyeleri yayımlıyoruz. Burada hiçbir şey uydurulmaz.",
    empty: "Henüz yayımlanmış hikâye yok. Bitlink kullanıyorsan ve nasıl kullandığını anlatmak istiyorsan aşağıdaki anketi yanıtla — bir sayfa yazıp onayın için sana gönderelim.",
    questionnaire: "Anket",
    template: "Sayfa şablonu (yazarlar için)",
    fields: ["Ad / marka", "Bitlink kullanıcı adı", "Özet", "Ne değişti", "Somut örnek", "Panelinden isteğe bağlı bir rakam", "İsteğe bağlı alıntı"],
    seoTitle: "Başarı hikâyeleri | Bitlink",
    seoDescription: "Yalnızca kullanıcının yanıtları ve onayıyla yayımlanan gerçek Bitlink başarı hikâyeleri.",
  },
};

function StoryCard({ story }: { story: CaseStudyDraft }) {
  return (
    <article className="rounded-2xl border border-ink/10 p-6">
      <h2 className="font-display text-2xl font-bold">{story.displayName}</h2>
      <p className="mt-1 text-sm text-meetup-muted">
        <Link href={`/${story.username}`} className="underline underline-offset-4">
          @{story.username}
        </Link>
        {story.role ? ` · ${story.role}` : ""}
      </p>
      <p className="mt-4 text-meetup-muted">{story.summary}</p>
      <h3 className="mt-6 font-semibold">Workflow</h3>
      <p className="mt-1 text-meetup-muted">{story.workflow}</p>
      <h3 className="mt-4 font-semibold">Example</h3>
      <p className="mt-1 text-meetup-muted">{story.example}</p>
      {story.metric && (
        <>
          <h3 className="mt-4 font-semibold">From their dashboard</h3>
          <p className="mt-1 text-meetup-muted">{story.metric}</p>
        </>
      )}
      {story.quote && <blockquote className="mt-6 border-l-4 border-ink/20 pl-4 italic text-ink/80">“{story.quote}”</blockquote>}
    </article>
  );
}

export function SuccessStoriesPage({ lang }: { lang: SiteLang }) {
  const t = UI[lang];
  const q = CASE_STUDY_QUESTIONNAIRE[lang];
  const path = successStoriesPath(lang);
  const alternates = Object.fromEntries(SITE_LANGS.map((l) => [l, successStoriesPath(l)])) as Record<SiteLang, string>;
  const stories = PUBLISHED_CASE_STUDIES.filter((s) => s.lang === lang);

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
              name: t.title,
              description: t.seoDescription,
              url: `${siteUrl()}${path}`,
              inLanguage: LANG_LABEL[lang].html,
            },
          ],
        }}
      />
      <LandingNav lang={lang} alternates={alternates} />
      <main id="main" className="px-5 py-16 md:px-8 md:py-24">
        <div className="mx-auto max-w-3xl">
          <h1 className="font-display text-4xl font-extrabold tracking-tight md:text-6xl">{t.title}</h1>
          <p className="mt-4 text-lg text-meetup-muted">{t.lead}</p>

          {stories.length === 0 ? (
            <p className="mt-10 rounded-2xl bg-mist p-5 text-meetup-muted">{t.empty}</p>
          ) : (
            <div className="mt-10 space-y-8">
              {stories.map((s) => (
                <StoryCard key={s.slug} story={s} />
              ))}
            </div>
          )}

          <section className="mt-16" id="questionnaire">
            <h2 className="font-display text-2xl font-bold">{t.questionnaire}</h2>
            <p className="mt-2 text-meetup-muted">{q.intro}</p>
            <ol className="mt-6 list-decimal space-y-3 pl-5 text-ink/85">
              {q.questions.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ol>
          </section>

          <section className="mt-16">
            <h2 className="font-display text-xl font-bold">{t.template}</h2>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-meetup-muted">
              {t.fields.map((f) => (
                <li key={f}>{f}</li>
              ))}
            </ul>
            <p className="mt-3 text-sm text-meetup-muted">
              Editors: add an approved draft to <code className="rounded bg-mist px-1">PUBLISHED_CASE_STUDIES</code> in{" "}
              <code className="rounded bg-mist px-1">SuccessStoriesPage.tsx</code> only after the user confirms.
            </p>
          </section>
        </div>
      </main>
      <SiteFooter lang={lang} />
    </div>
  );
}

export function successStoriesMetadata(lang: SiteLang) {
  return UI[lang];
}
