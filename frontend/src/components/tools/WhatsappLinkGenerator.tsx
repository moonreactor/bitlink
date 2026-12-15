"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { publicApi } from "@/lib/api";
import { shortenerPath, type SiteLang } from "@/lib/i18n/site";

const COPY: Record<SiteLang, Record<string, string>> = {
  en: { cc: "Country code", phone: "Phone number", msg: "Message (optional)", msgPh: "Hi! I'd like to know more about…", link: "Your WhatsApp link", copy: "Copy", copied: "Copied", qr: "Download QR", short: "Shorten it to count clicks", bad: "Enter the country code and number with 8 to 15 digits in total.", err: "Could not create the QR code." },
  es: { cc: "Código de país", phone: "Número de teléfono", msg: "Mensaje (opcional)", msgPh: "¡Hola! Quisiera saber más sobre…", link: "Tu link de WhatsApp", copy: "Copiar", copied: "Copiado", qr: "Descargar QR", short: "Acórtalo para contar clics", bad: "Escribe el código de país y el número, con 8 a 15 dígitos en total.", err: "No pudimos crear el QR." },
  pt: { cc: "Código do país", phone: "Número de telefone", msg: "Mensagem (opcional)", msgPh: "Olá! Gostaria de saber mais sobre…", link: "Seu link do WhatsApp", copy: "Copiar", copied: "Copiado", qr: "Baixar QR", short: "Encurte para contar cliques", bad: "Digite o código do país e o número, com 8 a 15 dígitos no total.", err: "Não foi possível criar o QR code." },
  id: { cc: "Kode negara", phone: "Nomor telepon", msg: "Pesan (opsional)", msgPh: "Halo! Saya mau tanya tentang…", link: "Link WhatsApp kamu", copy: "Salin", copied: "Disalin", qr: "Unduh QR", short: "Pendekkan untuk menghitung klik", bad: "Masukkan kode negara dan nomor, total 8 sampai 15 digit.", err: "Kode QR tidak bisa dibuat." },
  fr: { cc: "Indicatif pays", phone: "Numéro de téléphone", msg: "Message (facultatif)", msgPh: "Bonjour ! J’aimerais en savoir plus sur…", link: "Ton lien WhatsApp", copy: "Copier", copied: "Copié", qr: "Télécharger le QR", short: "Raccourcis-le pour compter les clics", bad: "Saisis l’indicatif pays et le numéro, de 8 à 15 chiffres au total.", err: "Impossible de créer le QR code." },
  tr: { cc: "Ülke kodu", phone: "Telefon numarası", msg: "Mesaj (isteğe bağlı)", msgPh: "Merhaba! … hakkında bilgi almak istiyorum", link: "WhatsApp linkin", copy: "Kopyala", copied: "Kopyalandı", qr: "QR’ı indir", short: "Tıklamaları saymak için kısalt", bad: "Ülke kodunu ve numarayı gir, toplam 8–15 rakam.", err: "QR kodu oluşturulamadı." },
};

const PLACEHOLDER_CC: Record<SiteLang, string> = { en: "1", es: "54", pt: "55", id: "62", fr: "33", tr: "90" };

/** https://wa.me/<number>?text=<message>, as described in WhatsApp's click-to-chat help page. */
export function buildWhatsappLink(countryCode: string, phone: string, message: string): string | null {
  // WhatsApp asks to omit zeros: also the local trunk prefix (011 5555…) that follows the country code.
  const strip = (v: string) => v.replace(/\D/g, "").replace(/^0+/, "");
  const digits = `${strip(countryCode)}${strip(phone)}`;
  if (digits.length < 8 || digits.length > 15) return null;
  const text = message.trim();
  return `https://wa.me/${digits}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
}

export function WhatsappLinkGenerator({ lang }: { lang: SiteLang }) {
  const t = COPY[lang];
  const [cc, setCc] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);
  const [failed, setFailed] = useState(false);
  const link = buildWhatsappLink(cc, phone, message);
  const started = Boolean(cc || phone);

  useEffect(() => setCopied(false), [link]);

  async function downloadQr() {
    if (!link) return;
    setFailed(false);
    try {
      const blob = await publicApi.qr({ url: link, fmt: "png", fg: "#000000", bg: "#ffffff" });
      const href = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = href;
      a.download = "whatsapp-qr.png";
      a.click();
      URL.revokeObjectURL(href);
    } catch {
      setFailed(true);
    }
  }

  return (
    <div className="mt-8 space-y-4">
      <div className="grid gap-4 sm:grid-cols-[8rem_1fr]">
        <label className="block space-y-1.5">
          <span className="text-sm font-medium">{t.cc}</span>
          <input className="mu-input w-full" value={cc} onChange={(e) => setCc(e.target.value)} placeholder={PLACEHOLDER_CC[lang]} inputMode="numeric" />
        </label>
        <label className="block space-y-1.5">
          <span className="text-sm font-medium">{t.phone}</span>
          <input className="mu-input w-full" value={phone} onChange={(e) => setPhone(e.target.value)} inputMode="tel" autoComplete="off" />
        </label>
      </div>
      <label className="block space-y-1.5">
        <span className="text-sm font-medium">{t.msg}</span>
        <textarea className="mu-input w-full" rows={3} maxLength={500} value={message} onChange={(e) => setMessage(e.target.value)} placeholder={t.msgPh} />
      </label>
      <div className="rounded-2xl border border-ink/10 p-4" aria-live="polite">
        <p className="text-sm font-medium">{t.link}</p>
        {link ? (
          <>
            <p className="mt-1 break-all font-mono text-sm">{link}</p>
            <div className="mt-3 flex flex-wrap items-center gap-3">
              <button type="button" className="mu-btn-primary" onClick={() => navigator.clipboard.writeText(link).then(() => setCopied(true))}>
                {copied ? t.copied : t.copy}
              </button>
              <button type="button" className="mu-btn-ghost" onClick={downloadQr}>
                {t.qr}
              </button>
              <Link href={shortenerPath(lang)} className="text-sm font-medium underline underline-offset-4">
                {t.short}
              </Link>
            </div>
            {failed && (
              <p role="alert" className="mt-2 text-sm text-red-600">
                {t.err}
              </p>
            )}
          </>
        ) : (
          started && <p className="mt-1 text-sm text-meetup-muted">{t.bad}</p>
        )}
      </div>
    </div>
  );
}
