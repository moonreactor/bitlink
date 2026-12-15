"use client";

import Link from "next/link";
import { useState } from "react";
import { shortenerPath, type SiteLang } from "@/lib/i18n/site";

const FIELDS = ["source", "medium", "campaign", "term", "content"] as const;
type Field = (typeof FIELDS)[number];

const COPY: Record<
  SiteLang,
  {
    url: string;
    result: string;
    copy: string;
    copied: string;
    shorten: string;
    empty: string;
    labels: Record<Field, string>;
    inviteTitle: string;
    inviteText: string;
    inviteCta: string;
  }
> = {
  en: {
    url: "Destination address",
    result: "Your campaign URL",
    copy: "Copy",
    copied: "Copied",
    shorten: "Shorten this URL",
    empty: "Fill in the address, source, medium and campaign.",
    labels: {
      source: "Source (instagram)",
      medium: "Medium (social)",
      campaign: "Campaign (spring_sale)",
      term: "Term (optional)",
      content: "Content (optional)",
    },
    inviteTitle: "Want to see which campaign works?",
    inviteText:
      "Shorten your tagged URL in a free account and see clicks by country, device and source.",
    inviteCta: "Create my free account",
  },
  es: {
    url: "Dirección de destino",
    result: "Tu URL de campaña",
    copy: "Copiar",
    copied: "Copiado",
    shorten: "Acortar esta URL",
    empty: "Completa la dirección, fuente, medio y campaña.",
    labels: {
      source: "Fuente (instagram)",
      medium: "Medio (social)",
      campaign: "Campaña (oferta_primavera)",
      term: "Término (opcional)",
      content: "Contenido (opcional)",
    },
    inviteTitle: "¿Quieres ver qué campaña funciona?",
    inviteText:
      "Acorta tu URL etiquetada en una cuenta gratis y mira clics por país, dispositivo y origen.",
    inviteCta: "Crear mi cuenta gratis",
  },
  pt: {
    url: "Endereço de destino",
    result: "Sua URL de campanha",
    copy: "Copiar",
    copied: "Copiado",
    shorten: "Encurtar esta URL",
    empty: "Preencha o endereço, origem, mídia e campanha.",
    labels: {
      source: "Origem (instagram)",
      medium: "Mídia (social)",
      campaign: "Campanha (oferta_verao)",
      term: "Termo (opcional)",
      content: "Conteúdo (opcional)",
    },
    inviteTitle: "Quer ver qual campanha funciona?",
    inviteText:
      "Encurte a URL marcada numa conta grátis e veja cliques por país, dispositivo e origem.",
    inviteCta: "Criar minha conta grátis",
  },
  id: {
    url: "Alamat tujuan",
    result: "URL kampanye kamu",
    copy: "Salin",
    copied: "Disalin",
    shorten: "Pendekkan URL ini",
    empty: "Isi alamat, sumber, media, dan kampanye.",
    labels: {
      source: "Sumber (instagram)",
      medium: "Media (social)",
      campaign: "Kampanye (promo_gajian)",
      term: "Istilah (opsional)",
      content: "Konten (opsional)",
    },
    inviteTitle: "Mau lihat kampanye mana yang berhasil?",
    inviteText:
      "Pendekkan URL yang sudah ditandai di akun gratis dan lihat klik per negara, perangkat, dan sumber.",
    inviteCta: "Buat akun gratis saya",
  },
  fr: {
    url: "Adresse de destination",
    result: "L’URL de ta campagne",
    copy: "Copier",
    copied: "Copié",
    shorten: "Raccourcir cette URL",
    empty: "Renseigne l’adresse, la source, le support et la campagne.",
    labels: {
      source: "Source (instagram)",
      medium: "Support (social)",
      campaign: "Campagne (soldes_ete)",
      term: "Terme (facultatif)",
      content: "Contenu (facultatif)",
    },
    inviteTitle: "Tu veux voir quelle campagne fonctionne ?",
    inviteText:
      "Raccourcis ton URL balisée dans un compte gratuit et vois les clics par pays, appareil et source.",
    inviteCta: "Créer mon compte gratuit",
  },
  tr: {
    url: "Hedef adres",
    result: "Kampanya URL’n",
    copy: "Kopyala",
    copied: "Kopyalandı",
    shorten: "Bu URL’yi kısalt",
    empty: "Adresi, kaynağı, ortamı ve kampanyayı doldur.",
    labels: {
      source: "Kaynak (instagram)",
      medium: "Ortam (social)",
      campaign: "Kampanya (yaz_indirimi)",
      term: "Terim (isteğe bağlı)",
      content: "İçerik (isteğe bağlı)",
    },
    inviteTitle: "Hangi kampanyanın işe yaradığını görmek ister misin?",
    inviteText:
      "Etiketli URL’ni ücretsiz bir hesapta kısalt ve ülke, cihaz ve kaynağa göre tıklamaları gör.",
    inviteCta: "Ücretsiz hesabımı aç",
  },
};

function buildUrl(base: string, values: Record<Field, string>): string | null {
  if (!base.trim() || !values.source.trim() || !values.medium.trim() || !values.campaign.trim()) return null;
  try {
    const url = new URL(/^https?:\/\//i.test(base.trim()) ? base.trim() : `https://${base.trim()}`);
    for (const f of FIELDS) {
      const v = values[f].trim();
      if (v) url.searchParams.set(`utm_${f}`, v);
    }
    return url.toString();
  } catch {
    return null;
  }
}

export function UtmBuilder({ lang }: { lang: SiteLang }) {
  const t = COPY[lang];
  const [base, setBase] = useState("");
  const [values, setValues] = useState<Record<Field, string>>({ source: "", medium: "", campaign: "", term: "", content: "" });
  const [copied, setCopied] = useState("");
  const result = buildUrl(base, values);

  return (
    <div className="mt-8 space-y-4">
      <label className="block space-y-1.5">
        <span className="text-sm font-medium">{t.url}</span>
        <input className="mu-input w-full" value={base} onChange={(e) => setBase(e.target.value)} placeholder="https://" inputMode="url" />
      </label>
      <div className="grid gap-4 sm:grid-cols-2">
        {FIELDS.map((f) => (
          <label key={f} className="block space-y-1.5">
            <span className="text-sm font-medium">{t.labels[f]}</span>
            <input className="mu-input w-full" value={values[f]} onChange={(e) => setValues({ ...values, [f]: e.target.value })} />
          </label>
        ))}
      </div>
      <div className="rounded-2xl border border-ink/10 p-4" aria-live="polite">
        <p className="text-sm font-medium">{t.result}</p>
        {result ? (
          <>
            <p className="mt-1 break-all font-mono text-sm">{result}</p>
            <div className="mt-3 flex flex-wrap items-center gap-4">
              <button
                type="button"
                className="mu-btn-primary"
                onClick={() => navigator.clipboard.writeText(result).then(() => setCopied(result))}
              >
                {copied === result ? t.copied : t.copy}
              </button>
              <Link href={shortenerPath(lang)} className="text-sm font-medium underline underline-offset-4">
                {t.shorten}
              </Link>
            </div>
          </>
        ) : (
          <p className="mt-1 text-sm text-meetup-muted">{t.empty}</p>
        )}
      </div>
      {result && (
        <aside className="rounded-2xl bg-mist p-5">
          <p className="font-display text-lg font-bold">{t.inviteTitle}</p>
          <p className="mt-1 text-meetup-muted">{t.inviteText}</p>
          <Link href="/register" className="mu-btn-primary mt-4 inline-block">
            {t.inviteCta}
          </Link>
        </aside>
      )}
    </div>
  );
}
