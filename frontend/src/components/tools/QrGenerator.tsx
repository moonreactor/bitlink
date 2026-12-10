"use client";

import { FormEvent, useEffect, useState } from "react";
import { publicApi } from "@/lib/api";
import type { SiteLang } from "@/lib/i18n/site";

const COPY: Record<SiteLang, Record<string, string>> = {
  en: { url: "Web address", fg: "QR color", bg: "Background", make: "Create QR code", busy: "Creating…", error: "Could not create the code. Check the address and try again.", alt: "Your QR code" },
  es: { url: "Dirección web", fg: "Color del QR", bg: "Fondo", make: "Crear código QR", busy: "Creando…", error: "No pudimos crear el código. Revisa la dirección e intenta de nuevo.", alt: "Tu código QR" },
  pt: { url: "Endereço web", fg: "Cor do QR", bg: "Fundo", make: "Criar QR code", busy: "Criando…", error: "Não foi possível criar o código. Confira o endereço e tente de novo.", alt: "Seu QR code" },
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
      )}
    </div>
  );
}
