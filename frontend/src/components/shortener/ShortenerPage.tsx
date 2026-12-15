import { LandingNav } from "@/components/landing/LandingNav";
import { SiteFooter } from "@/components/SiteFooter";
import { breadcrumbLd, faqLd, JsonLd, shortenerLd } from "@/lib/jsonld";
import { LANG_LABEL, SITE_LANGS, shortenerPath, type SiteLang } from "@/lib/i18n/site";
import { siteUrl } from "@/lib/site";
import { PublicShortener } from "./PublicShortener";

const TEXT = {
  en: {
    path: "/url-shortener",
    h1: "Free Bitlink generator & URL shortener",
    lead: "Generate a short link (a bitlink) in one click. No sign-up and no limits. Create a free account to see clicks by day, country, device and source, and to keep your links forever.",
    points: [
      "Unlimited short links, free forever",
      "Links made with a free account never expire; anonymous ones are kept for 60 days",
      "Create an account to unlock click stats, UTMs, device/geo rules and QR codes",
    ],
    stepsTitle: "How to generate a bitlink",
    steps: [
      "Paste your long URL in the box above.",
      "Click Shorten: your bitlink.click short link is ready in a second.",
      "Copy it and share it — or create a free account to customize the ending and track clicks.",
    ],
    guidesTitle: "Guides",
    guides: [
      { href: "/blog/how-to-create-a-bitlink", label: "How to create a bitlink" },
      { href: "/blog/is-bitly-free", label: "Is Bitly free? Free plan limits explained" },
      { href: "/blog/free-url-shortener-no-limits", label: "Free URL shortener with no limits" },
      { href: "/blog/how-to-track-clicks-on-a-short-link", label: "How to track clicks on a short link" },
    ],
    faqTitle: "Frequently asked questions",
    faqs: [
      {
        q: "What is a bitlink generator (or bitlink creator)?",
        a: "A bitlink generator — also called a bitlink creator or bit link maker — turns a long URL into a short, shareable link. Paste your URL above and you get a short Bitlink in one click, free and with no account. Bitlink is an independent service and is not affiliated with Bitly.",
      },
      {
        q: "Is the Bitlink URL shortener free?",
        a: "Yes. You can shorten as many links as you want for free, with no account.",
      },
      {
        q: "Is this Bitly? Is Bitly free?",
        a: "No — Bitlink is an independent shortener, not Bitly. Bitly has a free plan capped at 5 short links, 2 QR codes and 3 custom back-halves per month (per its pricing page, November 2026). Bitlink has no monthly caps.",
      },
      {
        q: "Can I make a custom short link?",
        a: "Yes. With a free account you choose the ending of each link (2–40 characters), like bitlink.click/spring-sale, and you can edit the destination later. There is no monthly limit on custom links.",
      },
      {
        q: "Do I need an account to shorten a link?",
        a: "No. Paste your URL and you get a short link right away. An account is only needed if you want to see how many people clicked it.",
      },
      {
        q: "Can I track clicks on a short link?",
        a: "Yes. Create a free account and the links you shortened on this device are added to it, with the clicks recorded since day one. For each link you see clicks per day, countries, devices and sources.",
      },
      {
        q: "Do short links expire?",
        a: "Links created with a free account never expire: they stay active until you disable or delete them. Links created without an account are deleted after 60 days, unless you create an account and claim them before then.",
      },
      {
        q: "Is it safe? Do you block malicious links?",
        a: "Destinations are checked against Google Safe Browsing and phishing or malware links are rejected.",
      },
    ],
  },
  es: {
    path: "/acortador-de-links",
    h1: "Acortador de links gratis",
    lead: "Acortá cualquier link con un clic. Sin registro y sin límites. Creá una cuenta gratis para ver los clics por día, país, dispositivo y origen, y para conservar tus links para siempre.",
    points: [
      "Links cortos ilimitados, gratis para siempre",
      "Los links con cuenta gratis no vencen; los anónimos se conservan 60 días",
      "Con una cuenta tenés métricas de clics, UTMs, reglas por dispositivo/país y códigos QR",
    ],
    stepsTitle: "Cómo acortar un link",
    steps: [
      "Pega tu URL larga en el recuadro de arriba.",
      "Toca Acortar: tu link corto de bitlink.click está listo al instante.",
      "Cópialo y compártelo, o crea una cuenta gratis para personalizar el final y ver los clics.",
    ],
    guidesTitle: "Guías",
    guides: [
      { href: "/es/blog/bitly-es-gratis", label: "¿Bitly es gratis? Límites del plan gratuito" },
      { href: "/es/blog/acortador-de-links-gratis-sin-limite", label: "Acortador de links gratis y sin límite" },
      { href: "/es/blog/como-ver-cuantos-clics-tiene-un-link-corto", label: "Cómo ver cuántos clics tiene un link corto" },
    ],
    faqTitle: "Preguntas frecuentes",
    faqs: [
      {
        q: "¿El acortador de links de Bitlink es gratis?",
        a: "Sí. Podés acortar todos los links y enlaces que quieras gratis, sin cuenta y sin límite.",
      },
      {
        q: "¿Esto es Bitly? ¿Bitly es gratis?",
        a: "No: Bitlink es un acortador independiente, no es Bitly. Bitly tiene un plan gratuito limitado a 5 links cortos, 2 QR y 3 links personalizados por mes (según su página de precios, noviembre de 2026). Bitlink no tiene cupos mensuales.",
      },
      {
        q: "¿Puedo personalizar el link corto?",
        a: "Sí. Con una cuenta gratis elegís el final de cada link (de 2 a 40 caracteres), por ejemplo bitlink.click/promo, y podés cambiar el destino después. Los links personalizados no tienen límite mensual.",
      },
      {
        q: "¿Necesito una cuenta para acortar un link?",
        a: "No. Pegás tu URL y obtenés el link corto al instante. La cuenta solo hace falta si querés ver cuántas personas hicieron clic.",
      },
      {
        q: "¿Puedo ver las métricas de un link corto?",
        a: "Sí. Creá una cuenta gratis y los links que acortaste en este dispositivo se suman a ella, con los clics registrados desde el primer día. De cada link ves clics por día, países, dispositivos y orígenes.",
      },
      {
        q: "¿Los links cortos vencen?",
        a: "Los links creados con una cuenta gratis no vencen: siguen activos hasta que los desactives o borres. Los links creados sin cuenta se eliminan a los 60 días, salvo que crees una cuenta y los reclames antes.",
      },
      {
        q: "¿Es seguro? ¿Bloquean links maliciosos?",
        a: "Los destinos se revisan con Google Safe Browsing y se rechazan los links de phishing o malware.",
      },
    ],
  },
  pt: {
    path: "/encurtador-de-links",
    h1: "Encurtador de links grátis",
    lead: "Encurte qualquer link com um clique. Sem cadastro e sem limites. Crie uma conta grátis para ver cliques por dia, país, dispositivo e origem, e manter seus links para sempre.",
    points: [
      "Links curtos ilimitados, grátis para sempre",
      "Links com conta grátis nunca expiram; os anônimos ficam guardados por 60 dias",
      "Com uma conta você tem estatísticas de cliques, UTMs, regras por dispositivo/país e QR codes",
    ],
    stepsTitle: "Como encurtar um link",
    steps: [
      "Cole sua URL longa na caixa acima.",
      "Toque em Encurtar: seu link curto do bitlink.click fica pronto na hora.",
      "Copie e compartilhe, ou crie uma conta grátis para personalizar o final e ver os cliques.",
    ],
    guidesTitle: "Guias",
    guides: [
      { href: "/pt/blog/bitly-e-gratis", label: "O Bitly é grátis? Limites do plano gratuito" },
      { href: "/pt/blog/encurtador-de-links-gratis-sem-limite", label: "Encurtador de links grátis e sem limite" },
      { href: "/pt/blog/como-ver-quantos-cliques-tem-um-link-curto", label: "Como ver quantos cliques tem um link curto" },
    ],
    faqTitle: "Perguntas frequentes",
    faqs: [
      {
        q: "O encurtador de links do Bitlink é grátis?",
        a: "Sim. É um encurtador grátis: você pode encurtar quantos links quiser, sem conta e sem limite.",
      },
      {
        q: "Isto é o Bitly? O Bitly é grátis?",
        a: "Não: o Bitlink é um encurtador independente, não é o Bitly. O Bitly tem um plano gratuito limitado a 5 links curtos, 2 QR codes e 3 links personalizados por mês (segundo a página de preços, novembro de 2026). O Bitlink não tem cotas mensais.",
      },
      {
        q: "Posso personalizar o link curto?",
        a: "Sim. Com uma conta grátis você escolhe o final de cada link (de 2 a 40 caracteres), como bitlink.click/promo, e pode mudar o destino depois. Links personalizados não têm limite mensal.",
      },
      {
        q: "Preciso de uma conta para encurtar um link?",
        a: "Não. Cole sua URL e receba o link curto na hora. A conta só é necessária se você quiser ver quantas pessoas clicaram.",
      },
      {
        q: "Posso acompanhar os cliques de um link curto?",
        a: "Sim. Crie uma conta grátis e os links que você encurtou neste dispositivo são adicionados a ela, com os cliques registrados desde o primeiro dia. De cada link você vê cliques por dia, países, dispositivos e origens.",
      },
      {
        q: "Os links curtos expiram?",
        a: "Links criados com uma conta grátis nunca expiram: continuam ativos até você desativá-los ou excluí-los. Links criados sem conta são excluídos após 60 dias, a menos que você crie uma conta e os reivindique antes.",
      },
      {
        q: "É seguro? Vocês bloqueiam links maliciosos?",
        a: "Os destinos são verificados com o Google Safe Browsing e links de phishing ou malware são rejeitados.",
      },
    ],
  },
  id: {
    path: "/pemendek-link",
    h1: "Pemendek link gratis",
    lead: "Pendekkan link apa pun dengan satu klik. Tanpa daftar dan tanpa batas. Buat akun gratis untuk melihat klik per hari, negara, perangkat, dan sumber, serta menyimpan link kamu selamanya.",
    points: [
      "Link pendek tanpa batas, gratis selamanya",
      "Link dari akun gratis tidak pernah kedaluwarsa; link tanpa akun disimpan selama 60 hari",
      "Dengan akun kamu mendapat statistik klik, UTM, aturan per perangkat/negara, dan kode QR",
    ],
    stepsTitle: "Cara memendekkan link",
    steps: [
      "Tempel URL panjang kamu di kotak di atas.",
      "Ketuk Pendekkan: link pendek bitlink.click kamu langsung siap.",
      "Salin dan bagikan, atau buat akun gratis untuk mengubah akhiran link dan melihat kliknya.",
    ],
    guidesTitle: "Alat lainnya",
    guides: [
      { href: "/id/cek-link-pendek", label: "Cek ke mana link pendek mengarah" },
      { href: "/id/generator-kode-qr", label: "Buat kode QR untuk link kamu" },
      { href: "/id/generator-utm", label: "Tambahkan parameter UTM ke link" },
    ],
    faqTitle: "Pertanyaan yang sering diajukan",
    faqs: [
      {
        q: "Apakah pemendek link Bitlink gratis?",
        a: "Ya. Ini pemendek link gratis: kamu bisa memendekkan link sebanyak apa pun, tanpa akun dan tanpa batas.",
      },
      {
        q: "Apakah ini Bitly? Apakah Bitly gratis?",
        a: "Bukan: Bitlink adalah pemendek link independen, bukan Bitly. Bitly punya paket gratis yang dibatasi 5 link pendek, 2 kode QR, dan 3 link kustom per bulan (menurut halaman harganya, November 2026). Bitlink tidak punya kuota bulanan.",
      },
      {
        q: "Bisakah link pendeknya dikustomisasi?",
        a: "Bisa. Dengan akun gratis kamu memilih akhiran setiap link (2 sampai 40 karakter), seperti bitlink.click/promo, dan bisa mengubah tujuannya nanti. Link kustom tidak punya batas bulanan.",
      },
      {
        q: "Apakah perlu akun untuk memendekkan link?",
        a: "Tidak. Tempel URL kamu dan langsung dapat link pendek. Akun hanya diperlukan kalau kamu ingin melihat berapa orang yang mengklik.",
      },
      {
        q: "Bisakah saya melacak klik link pendek?",
        a: "Bisa. Buat akun gratis dan link yang kamu pendekkan di perangkat ini akan ditambahkan ke akunmu, dengan klik tercatat sejak hari pertama. Untuk setiap link kamu bisa melihat klik per hari, negara, perangkat, dan sumber.",
      },
      {
        q: "Apakah link pendek bisa kedaluwarsa?",
        a: "Link yang dibuat dengan akun gratis tidak pernah kedaluwarsa: tetap aktif sampai kamu menonaktifkan atau menghapusnya. Link yang dibuat tanpa akun dihapus setelah 60 hari, kecuali kamu membuat akun dan mengklaimnya sebelum itu.",
      },
      {
        q: "Apakah aman? Apakah link berbahaya diblokir?",
        a: "Tujuan link diperiksa dengan Google Safe Browsing, dan link phishing atau malware ditolak.",
      },
    ],
  },
  fr: {
    path: "/raccourcisseur-de-liens",
    h1: "Générateur de bitlink et raccourcisseur d’URL gratuit",
    lead: "Génère un lien court (un bitlink) en un clic. Sans inscription et sans limite. Crée un compte gratuit pour voir les clics par jour, pays, appareil et source, et garder tes liens pour toujours.",
    points: [
      "Des liens courts illimités, gratuits pour toujours",
      "Les liens créés avec un compte gratuit n’expirent jamais ; les liens anonymes sont conservés 60 jours",
      "Crée un compte pour débloquer les statistiques de clics, les UTM, les règles par appareil/pays et les QR codes",
    ],
    stepsTitle: "Comment générer un bitlink",
    steps: [
      "Colle ton URL longue dans la zone ci-dessus.",
      "Clique sur Raccourcir : ton lien court bitlink.click est prêt en une seconde.",
      "Copie-le et partage-le — ou crée un compte gratuit pour personnaliser la fin du lien et suivre les clics.",
    ],
    guidesTitle: "Outils gratuits",
    guides: [
      { href: "/fr/generateur-de-qr-code", label: "Générateur de QR code gratuit" },
      { href: "/fr/generateur-utm", label: "Créer un lien avec paramètres UTM" },
      { href: "/fr/verificateur-de-liens-courts", label: "Vérifier où mène un lien court" },
      { href: "/fr/generateur-lien-whatsapp", label: "Créer un lien WhatsApp (wa.me)" },
    ],
    faqTitle: "Questions fréquentes",
    faqs: [
      {
        q: "Qu’est-ce qu’un générateur de bitlink (ou créateur de bitlink) ?",
        a: "Un générateur de bitlink — aussi appelé créateur de bitlink ou « bit link maker » — transforme une URL longue en un lien court et facile à partager. Colle ton URL ci-dessus et tu obtiens un lien Bitlink court en un clic, gratuitement et sans compte. Bitlink est un service indépendant et n’est pas affilié à Bitly.",
      },
      {
        q: "Le raccourcisseur d’URL Bitlink est-il gratuit ?",
        a: "Oui. Tu peux raccourcir autant de liens que tu veux gratuitement, sans compte.",
      },
      {
        q: "C’est Bitly ? Bitly est-il gratuit ?",
        a: "Non — Bitlink est un raccourcisseur indépendant, pas Bitly. Bitly propose une offre gratuite limitée à 5 liens courts, 2 QR codes et 3 alias personnalisés par mois (selon sa page de tarifs, novembre 2026). Bitlink n’a aucun plafond mensuel.",
      },
      {
        q: "Puis-je créer un lien court personnalisé ?",
        a: "Oui. Avec un compte gratuit, tu choisis la fin de chaque lien (2 à 40 caractères), par exemple bitlink.click/soldes-ete, et tu peux modifier la destination plus tard. Il n’y a aucune limite mensuelle de liens personnalisés.",
      },
      {
        q: "Ai-je besoin d’un compte pour raccourcir un lien ?",
        a: "Non. Colle ton URL et tu obtiens un lien court immédiatement. Un compte n’est nécessaire que si tu veux voir combien de personnes ont cliqué.",
      },
      {
        q: "Puis-je suivre les clics d’un lien court ?",
        a: "Oui. Crée un compte gratuit : les liens raccourcis sur cet appareil y sont ajoutés, avec les clics enregistrés depuis le premier jour. Pour chaque lien, tu vois les clics par jour, les pays, les appareils et les sources.",
      },
      {
        q: "Les liens courts expirent-ils ?",
        a: "Les liens créés avec un compte gratuit n’expirent jamais : ils restent actifs jusqu’à ce que tu les désactives ou les supprimes. Les liens créés sans compte sont supprimés au bout de 60 jours, sauf si tu crées un compte et les réclames avant.",
      },
      {
        q: "Est-ce sûr ? Bloquez-vous les liens malveillants ?",
        a: "Les destinations sont vérifiées avec Google Safe Browsing et les liens d’hameçonnage ou de logiciels malveillants sont refusés.",
      },
    ],
  },
  tr: {
    path: "/link-kisaltici",
    h1: "Bitlink oluşturucu ve ücretsiz URL kısaltıcı",
    lead: "Tek tıkla kısa bir link (bitlink) oluştur. Üyelik yok, limit yok. Günlük, ülke, cihaz ve kaynağa göre tıklamaları görmek ve linklerini sonsuza kadar saklamak için ücretsiz hesap aç.",
    points: [
      "Sınırsız kısa link, sonsuza kadar ücretsiz",
      "Ücretsiz hesapla oluşturulan linkler asla sona ermez; anonim linkler 60 gün saklanır",
      "Tıklama istatistiklerini, UTM’leri, cihaz/ülke kurallarını ve QR kodlarını açmak için hesap aç",
    ],
    stepsTitle: "Bitlink nasıl oluşturulur",
    steps: [
      "Uzun URL’ni yukarıdaki alana yapıştır.",
      "Kısalt’a tıkla: bitlink.click kısa linkin bir saniyede hazır.",
      "Kopyala ve paylaş — ya da linkin sonunu özelleştirmek ve tıklamaları takip etmek için ücretsiz hesap aç.",
    ],
    guidesTitle: "Ücretsiz araçlar",
    guides: [
      { href: "/tr/qr-kod-olusturucu", label: "Ücretsiz QR kod oluşturucu" },
      { href: "/tr/utm-olusturucu", label: "UTM parametreli link oluştur" },
      { href: "/tr/kisa-link-kontrol", label: "Kısa linkin nereye gittiğini kontrol et" },
      { href: "/tr/whatsapp-link-olusturucu", label: "WhatsApp linki (wa.me) oluştur" },
    ],
    faqTitle: "Sık sorulan sorular",
    faqs: [
      {
        q: "Bitlink oluşturucu (ya da bitlink yapıcı) nedir?",
        a: "Bitlink oluşturucu — “bit link maker” olarak da bilinir — uzun bir URL’yi paylaşması kolay kısa bir linke dönüştürür. URL’ni yukarı yapıştır, tek tıkla, ücretsiz ve hesapsız kısa bir Bitlink linki al. Bitlink bağımsız bir hizmettir ve Bitly ile bağlantısı yoktur.",
      },
      {
        q: "Bitlink URL kısaltıcı ücretsiz mi?",
        a: "Evet. Hesapsız, istediğin kadar linki ücretsiz kısaltabilirsin.",
      },
      {
        q: "Bu Bitly mi? Bitly ücretsiz mi?",
        a: "Hayır — Bitlink bağımsız bir kısaltıcıdır, Bitly değildir. Bitly’nin ücretsiz planı, fiyat sayfasına göre (Kasım 2026) ayda 5 kısa link, 2 QR kodu ve 3 özel uzantıyla sınırlıdır. Bitlink’te aylık limit yoktur.",
      },
      {
        q: "Özel bir kısa link oluşturabilir miyim?",
        a: "Evet. Ücretsiz hesapla her linkin sonunu (2–40 karakter) seçersin, örneğin bitlink.click/yaz-indirimi, ve hedefi sonra değiştirebilirsin. Aylık özel link limiti yoktur.",
      },
      {
        q: "Link kısaltmak için hesap gerekli mi?",
        a: "Hayır. URL’ni yapıştır, anında kısa bir link al. Kaç kişinin tıkladığını görmek istersen hesap gerekir.",
      },
      {
        q: "Kısa bir linkin tıklamalarını takip edebilir miyim?",
        a: "Evet. Ücretsiz hesap aç: bu cihazda kısalttığın linkler hesabına eklenir ve tıklamalar ilk günden kaydedilir. Her link için günlük tıklamaları, ülkeleri, cihazları ve kaynakları görürsün.",
      },
      {
        q: "Kısa linkler sona erer mi?",
        a: "Ücretsiz hesapla oluşturulan linkler asla sona ermez: sen devre dışı bırakana ya da silene kadar aktif kalır. Hesapsız oluşturulan linkler, hesap açıp sahiplenmediğin sürece 60 gün sonra silinir.",
      },
      {
        q: "Güvenli mi? Zararlı linkleri engelliyor musunuz?",
        a: "Hedefler Google Safe Browsing ile kontrol edilir; oltalama ve zararlı yazılım linkleri reddedilir.",
      },
    ],
  },
} as const;

export function ShortenerPage({ lang }: { lang: SiteLang }) {
  const t = TEXT[lang];
  const alternates = Object.fromEntries(SITE_LANGS.map((l) => [l, shortenerPath(l)])) as Record<SiteLang, string>;
  const WEB = siteUrl();
  return (
    <div lang={LANG_LABEL[lang].html} className="landing-root min-h-screen overflow-x-clip bg-white text-ink">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@graph": [
            shortenerLd(lang),
            faqLd([...t.faqs], `${WEB}${t.path}#faq`),
            breadcrumbLd([
              { name: "Bitlink", path: lang === "en" ? "/" : `/${lang}` },
              { name: t.h1, path: t.path },
            ]),
          ],
        }}
      />
      <LandingNav lang={lang} alternates={alternates} />
      <main id="main" className="px-5 py-16 md:px-8 md:py-24">
        <div className="mx-auto max-w-3xl">
          <h1 className="font-display text-4xl font-extrabold tracking-tight md:text-6xl">{t.h1}</h1>
          <p className="mt-4 max-w-xl text-lg text-meetup-muted">{t.lead}</p>
          <div id="acortador" className="mt-8 scroll-mt-24">
            <PublicShortener lang={lang} />
          </div>
          <ul className="mt-10 space-y-2 text-ink/80">
            {t.points.map((p) => (
              <li key={p} className="flex gap-2">
                <span className="text-emerald-600">✓</span>
                {p}
              </li>
            ))}
          </ul>

          <section className="mt-14">
            <h2 className="font-display text-2xl font-bold md:text-3xl">{t.stepsTitle}</h2>
            <ol className="mt-4 list-decimal space-y-2 pl-5 text-ink/80">
              {t.steps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </section>

          <section id="faq" className="mt-16 scroll-mt-24">
            <h2 className="font-display text-2xl font-bold md:text-3xl">{t.faqTitle}</h2>
            <dl className="mt-6 space-y-6">
              {t.faqs.map((f) => (
                <div key={f.q}>
                  <dt className="font-semibold">{f.q}</dt>
                  <dd className="mt-1 text-meetup-muted">{f.a}</dd>
                </div>
              ))}
            </dl>
          </section>

          <nav aria-label={t.guidesTitle} className="mt-12">
            <h2 className="font-display text-xl font-bold">{t.guidesTitle}</h2>
            <ul className="mt-3 space-y-2">
              {t.guides.map((g) => (
                <li key={g.href}>
                  <a href={g.href} className="font-medium text-ink underline underline-offset-4 hover:text-ink/70">
                    {g.label}
                  </a>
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
