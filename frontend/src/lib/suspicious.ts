import type { SiteLang } from "./i18n/site";

/** Same codes as the visitor report form, so a report can pre-fill the flag. */
export const SUSPICIOUS_REASONS = [
  "phishing",
  "malware",
  "scam",
  "spam",
  "adult",
  "illegal",
  "impersonation",
  "other",
] as const;

export type SuspiciousReason = (typeof SUSPICIOUS_REASONS)[number];

/** Warning shown to visitors of a flagged profile. */
export const SUSPICIOUS_COPY: Record<
  SiteLang,
  {
    title: string;
    reasonLabel: string;
    advice: string;
    reasons: Record<Exclude<SuspiciousReason, "other">, string>;
  }
> = {
  en: {
    title: "This profile was flagged as suspicious",
    reasonLabel: "Reason",
    advice: "Be careful: don't share passwords, personal data or money through its links.",
    reasons: {
      phishing: "Possible phishing (attempts to steal data or passwords)",
      malware: "Possible malware or harmful downloads",
      scam: "Possible scam or fraud",
      spam: "Spam or misleading content",
      adult: "Undisclosed adult content",
      illegal: "Possible illegal products or activities",
      impersonation: "Possible impersonation of another person or brand",
    },
  },
  es: {
    title: "Este perfil fue marcado como sospechoso",
    reasonLabel: "Motivo",
    advice: "Ten cuidado: no compartas contraseñas, datos personales ni dinero a través de sus enlaces.",
    reasons: {
      phishing: "Posible phishing (intento de robar datos o contraseñas)",
      malware: "Posible malware o descargas dañinas",
      scam: "Posible estafa o fraude",
      spam: "Spam o contenido engañoso",
      adult: "Contenido para adultos sin advertencia",
      illegal: "Posibles productos o actividades ilegales",
      impersonation: "Posible suplantación de otra persona o marca",
    },
  },
  pt: {
    title: "Este perfil foi marcado como suspeito",
    reasonLabel: "Motivo",
    advice: "Cuidado: não compartilhe senhas, dados pessoais nem dinheiro por meio dos links dele.",
    reasons: {
      phishing: "Possível phishing (tentativa de roubar dados ou senhas)",
      malware: "Possível malware ou downloads nocivos",
      scam: "Possível golpe ou fraude",
      spam: "Spam ou conteúdo enganoso",
      adult: "Conteúdo adulto sem aviso",
      illegal: "Possíveis produtos ou atividades ilegais",
      impersonation: "Possível falsificação de identidade de pessoa ou marca",
    },
  },
  id: {
    title: "Profil ini ditandai mencurigakan",
    reasonLabel: "Alasan",
    advice: "Hati-hati: jangan bagikan kata sandi, data pribadi, atau uang melalui link-nya.",
    reasons: {
      phishing: "Kemungkinan phishing (upaya mencuri data atau kata sandi)",
      malware: "Kemungkinan malware atau unduhan berbahaya",
      scam: "Kemungkinan penipuan",
      spam: "Spam atau konten menyesatkan",
      adult: "Konten dewasa tanpa peringatan",
      illegal: "Kemungkinan produk atau aktivitas ilegal",
      impersonation: "Kemungkinan menyamar sebagai orang atau merek lain",
    },
  },
  fr: {
    title: "Ce profil a été signalé comme suspect",
    reasonLabel: "Motif",
    advice: "Sois prudent(e) : ne partage ni mot de passe, ni données personnelles, ni argent via ses liens.",
    reasons: {
      phishing: "Hameçonnage probable (tentative de vol de données ou de mots de passe)",
      malware: "Logiciel malveillant ou téléchargement dangereux probable",
      scam: "Arnaque probable",
      spam: "Spam ou contenu trompeur",
      adult: "Contenu pour adultes sans avertissement",
      illegal: "Produit ou activité probablement illégal(e)",
      impersonation: "Usurpation probable d’une personne ou d’une marque",
    },
  },
  tr: {
    title: "Bu profil şüpheli olarak işaretlendi",
    reasonLabel: "Neden",
    advice: "Dikkatli ol: bu profilin linkleri üzerinden şifre, kişisel bilgi veya para paylaşma.",
    reasons: {
      phishing: "Muhtemel oltalama (veri veya şifre çalma girişimi)",
      malware: "Muhtemel zararlı yazılım veya tehlikeli indirme",
      scam: "Muhtemel dolandırıcılık",
      spam: "Spam veya yanıltıcı içerik",
      adult: "Uyarısız yetişkin içeriği",
      illegal: "Muhtemelen yasa dışı ürün veya faaliyet",
      impersonation: "Bir kişinin veya markanın muhtemel taklidi",
    },
  },
};

/** The wording for a flag; null when it has no stated reason. */
export function suspiciousReasonLabel(
  lang: SiteLang,
  reason: string | null | undefined,
  custom: string | null | undefined,
): string | null {
  if (reason === "other") return custom || null;
  const reasons: Record<string, string> = SUSPICIOUS_COPY[lang].reasons;
  return (reason && reasons[reason]) || null;
}
