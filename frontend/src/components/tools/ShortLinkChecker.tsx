"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { ApiError, publicApi } from "@/lib/api";
import type { SiteLang } from "@/lib/i18n/site";

const COPY: Record<SiteLang, Record<string, string>> = {
  en: { label: "bitlink.click link", check: "Check", busy: "Checking…", notBitlink: "This tool only checks bitlink.click links.", notFound: "We couldn't find that link. It may have been removed.", error: "Something went wrong. Try again.", goes: "Goes to", full: "Full address", title: "Title", by: "Created by", anon: "Anonymous or no public profile", warn: "Only open it if you trust this destination." },
  es: { label: "Link de bitlink.click", check: "Revisar", busy: "Revisando…", notBitlink: "Esta herramienta solo revisa links de bitlink.click.", notFound: "No encontramos ese link. Puede haber sido eliminado.", error: "Algo salió mal. Intenta de nuevo.", goes: "Lleva a", full: "Dirección completa", title: "Título", by: "Creado por", anon: "Anónimo o sin perfil público", warn: "Ábrelo solo si confías en este destino." },
  pt: { label: "Link bitlink.click", check: "Verificar", busy: "Verificando…", notBitlink: "Esta ferramenta só verifica links bitlink.click.", notFound: "Não encontramos esse link. Ele pode ter sido removido.", error: "Algo deu errado. Tente de novo.", goes: "Leva para", full: "Endereço completo", title: "Título", by: "Criado por", anon: "Anônimo ou sem perfil público", warn: "Abra só se confiar neste destino." },
  id: { label: "Link bitlink.click", check: "Cek", busy: "Mengecek…", notBitlink: "Alat ini hanya mengecek link bitlink.click.", notFound: "Link itu tidak ditemukan. Mungkin sudah dihapus.", error: "Terjadi kesalahan. Coba lagi.", goes: "Mengarah ke", full: "Alamat lengkap", title: "Judul", by: "Dibuat oleh", anon: "Anonim atau tanpa profil publik", warn: "Buka hanya jika kamu memercayai tujuan ini." },
  fr: { label: "Lien bitlink.click", check: "Vérifier", busy: "Vérification…", notBitlink: "Cet outil ne vérifie que les liens bitlink.click.", notFound: "Nous n’avons pas trouvé ce lien. Il a peut-être été supprimé.", error: "Une erreur est survenue. Réessaie.", goes: "Mène à", full: "Adresse complète", title: "Titre", by: "Créé par", anon: "Anonyme ou sans profil public", warn: "N’ouvre-le que si tu fais confiance à cette destination." },
  tr: { label: "bitlink.click linki", check: "Kontrol et", busy: "Kontrol ediliyor…", notBitlink: "Bu araç yalnızca bitlink.click linklerini kontrol eder.", notFound: "Bu linki bulamadık. Silinmiş olabilir.", error: "Bir şeyler ters gitti. Tekrar dene.", goes: "Şuraya gidiyor", full: "Tam adres", title: "Başlık", by: "Oluşturan", anon: "Anonim veya herkese açık profili yok", warn: "Yalnızca bu hedefe güveniyorsan aç." },
};

/** Accepts bitlink.click/abc, https://bitlink.click/abc+ or a bare code. */
export function parseBitlinkCode(input: string): string | null | "other" {
  const raw = input.trim();
  if (!raw) return null;
  const withScheme = /^[a-z]+:\/\//i.test(raw) ? raw : `https://${raw}`;
  let url: URL;
  try {
    url = new URL(withScheme);
  } catch {
    return null;
  }
  const host = url.hostname.toLowerCase().replace(/^www\./, "");
  if (host !== "bitlink.click") {
    return raw.includes(".") || raw.includes("/") ? "other" : /^[a-z0-9_-]{2,40}$/i.test(raw) ? raw.toLowerCase() : null;
  }
  const code = decodeURIComponent(url.pathname.split("/").filter(Boolean)[0] || "").replace(/\+$/, "");
  return /^[a-z0-9_-]{2,40}$/i.test(code) ? code.toLowerCase() : null;
}

type Result = Awaited<ReturnType<typeof publicApi.shortLinkPreview>>;

export function ShortLinkChecker({ lang }: { lang: SiteLang }) {
  const t = COPY[lang];
  const [value, setValue] = useState("");
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<Result | null>(null);
  const [error, setError] = useState("");

  async function check(e: FormEvent) {
    e.preventDefault();
    setResult(null);
    setError("");
    const code = parseBitlinkCode(value);
    if (code === "other" || code === null) {
      setError(t.notBitlink);
      return;
    }
    setBusy(true);
    try {
      setResult(await publicApi.shortLinkPreview(code));
    } catch (err) {
      setError(err instanceof ApiError && err.status === 404 ? t.notFound : t.error);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="mt-8 space-y-4">
      <form onSubmit={check} className="flex flex-wrap items-end gap-3">
        <label className="min-w-0 flex-1 space-y-1.5">
          <span className="block text-sm font-medium">{t.label}</span>
          <input className="mu-input w-full" value={value} onChange={(e) => setValue(e.target.value)} placeholder="bitlink.click/…" inputMode="url" required />
        </label>
        <button type="submit" className="mu-btn-primary disabled:opacity-60" disabled={busy}>
          {busy ? t.busy : t.check}
        </button>
      </form>
      {error && (
        <p role="alert" className="text-sm text-red-600">
          {error}
        </p>
      )}
      {result && (
        <dl className="space-y-3 rounded-2xl border border-ink/10 p-4" aria-live="polite">
          <div>
            <dt className="text-sm text-meetup-muted">{t.goes}</dt>
            <dd className="font-display text-2xl font-bold">{result.host}</dd>
          </div>
          <div>
            <dt className="text-sm text-meetup-muted">{t.full}</dt>
            <dd className="break-all font-mono text-sm">{result.url}</dd>
          </div>
          {result.title && (
            <div>
              <dt className="text-sm text-meetup-muted">{t.title}</dt>
              <dd>{result.title}</dd>
            </div>
          )}
          <div>
            <dt className="text-sm text-meetup-muted">{t.by}</dt>
            <dd>
              {result.owner ? (
                <Link href={`/${result.owner.username}`} className="underline underline-offset-4">
                  {result.owner.display_name} (@{result.owner.username})
                </Link>
              ) : (
                t.anon
              )}
            </dd>
          </div>
          <p className="text-sm text-meetup-muted">{t.warn}</p>
        </dl>
      )}
    </div>
  );
}
