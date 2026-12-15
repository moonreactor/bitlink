"use client";

import Link from "next/link";
import { FormEvent, useEffect, useState } from "react";
import { publicApi } from "@/lib/api";
import type { SiteLang } from "@/lib/i18n/site";

const COPY: Record<
  SiteLang,
  {
    url: string;
    fg: string;
    bg: string;
    make: string;
    busy: string;
    error: string;
    alt: string;
    inviteTitle: string;
    inviteText: string;
    inviteCta: string;
  }
> = {
  en: {
    url: "Web address",
    fg: "QR color",
    bg: "Background",
    make: "Create QR code",
    busy: "Creating…",
    error: "Could not create the code. Check the address and try again.",
    alt: "Your QR code",
    inviteTitle: "Want a QR code you can edit later?",
    inviteText:
      "Create a free Bitlink short link and its QR code keeps working when you change the destination. You also see how many people scan it.",
    inviteCta: "Create my free account",
  },
  es: {
    url: "Dirección web",
    fg: "Color del QR",
    bg: "Fondo",
    make: "Crear código QR",
    busy: "Creando…",
    error: "No pudimos crear el código. Revisa la dirección e intenta de nuevo.",
    alt: "Tu código QR",
    inviteTitle: "¿Quieres un QR que puedas editar después?",
    inviteText:
      "Crea un link corto gratis en Bitlink y su QR sigue funcionando aunque cambies el destino. Además ves cuánta gente lo escanea.",
    inviteCta: "Crear mi cuenta gratis",
  },
  pt: {
    url: "Endereço web",
    fg: "Cor do QR",
    bg: "Fundo",
    make: "Criar QR code",
    busy: "Criando…",
    error: "Não foi possível criar o código. Confira o endereço e tente de novo.",
    alt: "Seu QR code",
    inviteTitle: "Quer um QR code que dá para editar depois?",
    inviteText:
      "Crie um link curto grátis no Bitlink e o QR continua funcionando mesmo que você mude o destino. Você também vê quantas pessoas escaneiam.",
    inviteCta: "Criar minha conta grátis",
  },
  id: {
    url: "Alamat web",
    fg: "Warna QR",
    bg: "Latar",
    make: "Buat kode QR",
    busy: "Membuat…",
    error: "Kode tidak bisa dibuat. Periksa alamatnya lalu coba lagi.",
    alt: "Kode QR kamu",
    inviteTitle: "Mau kode QR yang bisa diubah nanti?",
    inviteText:
      "Buat link pendek gratis di Bitlink dan QR tetap berfungsi meski kamu mengganti tujuannya. Kamu juga bisa melihat berapa orang yang memindainya.",
    inviteCta: "Buat akun gratis saya",
  },
  fr: {
    url: "Adresse web",
    fg: "Couleur du QR code",
    bg: "Arrière-plan",
    make: "Créer le QR code",
    busy: "Création…",
    error: "Impossible de créer le code. Vérifie l’adresse et réessaie.",
    alt: "Ton QR code",
    inviteTitle: "Tu veux un QR code que tu pourras modifier plus tard ?",
    inviteText:
      "Crée un lien court Bitlink gratuit : son QR code continue de fonctionner quand tu changes la destination. Tu vois aussi combien de personnes le scannent.",
    inviteCta: "Créer mon compte gratuit",
  },
  tr: {
    url: "Web adresi",
    fg: "QR kod rengi",
    bg: "Arka plan",
    make: "QR kodu oluştur",
    busy: "Oluşturuluyor…",
    error: "Kod oluşturulamadı. Adresi kontrol edip tekrar dene.",
    alt: "QR kodun",
    inviteTitle: "Sonradan değiştirebileceğin bir QR kod ister misin?",
    inviteText:
      "Ücretsiz bir Bitlink kısa linki oluştur: hedefi değiştirsen de QR kodu çalışmaya devam eder. Kaç kişinin taradığını da görürsün.",
    inviteCta: "Ücretsiz hesabımı aç",
  },
};

export function QrGenerator({ lang }: { lang: SiteLang }) {
  const t = COPY[lang];
  const [url, setUrl] = useState("");
  const [fg, setFg] = useState("#000000");
  const [bg, setBg] = useState("#ffffff");
  const [preview, setPreview] = useState<{ src: string; url: string; fg: string; bg: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    return () => {
      if (preview) URL.revokeObjectURL(preview.src);
    };
  }, [preview]);

  const fullUrl = () => (/^https?:\/\//i.test(url.trim()) ? url.trim() : `https://${url.trim()}`);

  async function create(e: FormEvent) {
    e.preventDefault();
    if (!url.trim()) return;
    setBusy(true);
    setFailed(false);
    try {
      const made = { url: fullUrl(), fg, bg };
      const blob = await publicApi.qr({ ...made, fmt: "png" });
      setPreview({ ...made, src: URL.createObjectURL(blob) });
    } catch {
      setPreview(null);
      setFailed(true);
    } finally {
      setBusy(false);
    }
  }

  async function download(fmt: "png" | "svg") {
    if (!preview) return;
    setFailed(false);
    try {
      const blob = await publicApi.qr({ url: preview.url, fg: preview.fg, bg: preview.bg, fmt });
      const href = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = href;
      a.download = `qr-bitlink.${fmt}`;
      a.click();
      URL.revokeObjectURL(href);
    } catch {
      setFailed(true);
    }
  }

  return (
    <div className="mt-8 space-y-5">
      <form onSubmit={create} className="space-y-4">
        <label className="block space-y-1.5">
          <span className="text-sm font-medium">{t.url}</span>
          <input className="mu-input w-full" value={url} onChange={(e) => setUrl(e.target.value)} placeholder="https://" inputMode="url" maxLength={990} required />
        </label>
        <div className="flex flex-wrap items-end gap-4">
          <label className="space-y-1.5">
            <span className="block text-sm font-medium">{t.fg}</span>
            <input type="color" value={fg} onChange={(e) => setFg(e.target.value)} className="h-10 w-24 cursor-pointer" />
          </label>
          <label className="space-y-1.5">
            <span className="block text-sm font-medium">{t.bg}</span>
            <input type="color" value={bg} onChange={(e) => setBg(e.target.value)} className="h-10 w-24 cursor-pointer" />
          </label>
          <button type="submit" className="mu-btn-primary disabled:opacity-60" disabled={busy}>
            {busy ? t.busy : t.make}
          </button>
        </div>
      </form>
      {failed && (
        <p role="alert" className="text-sm text-red-600">
          {t.error}
        </p>
      )}
      {preview && (
        <>
          <div className="flex flex-wrap items-center gap-5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={preview.src} alt={t.alt} className="w-48 rounded-lg ring-1 ring-ink/10" />
            <div className="flex gap-2">
              <button type="button" className="mu-btn-primary" onClick={() => download("png")}>
                PNG
              </button>
              <button type="button" className="mu-btn-ghost" onClick={() => download("svg")}>
                SVG
              </button>
            </div>
          </div>
          <aside className="rounded-2xl bg-mist p-5">
            <p className="font-display text-lg font-bold">{t.inviteTitle}</p>
            <p className="mt-1 text-meetup-muted">{t.inviteText}</p>
            <Link href="/register" className="mu-btn-primary mt-4 inline-block">
              {t.inviteCta}
            </Link>
          </aside>
        </>
      )}
    </div>
  );
}
