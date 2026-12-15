import { LANG_LABEL, type SiteLang } from "@/lib/i18n/site";

/** Kind of verified account. Drives the badge color and the schema.org type (Person vs Organization). */
export type VerificationType = "creator" | "public_figure" | "brand" | "organization";

export const VERIFICATION_TYPES: VerificationType[] = ["creator", "public_figure", "brand", "organization"];

/** Badge colors; kept in sync with backend/app/services/verification.py (used on QR codes). */
export const BADGE_COLOR: Record<VerificationType, string> = {
  creator: "#0ea5e9",
  public_figure: "#8b5cf6",
  brand: "#f59e0b",
  organization: "#64748b",
};

export function verificationType(value: string | null | undefined): VerificationType {
  return VERIFICATION_TYPES.includes(value as VerificationType) ? (value as VerificationType) : "creator";
}

/** Brands and organizations are companies, not people (schema.org Organization). */
export function isOrganization(value: string | null | undefined): boolean {
  const type = verificationType(value);
  return type === "brand" || type === "organization";
}

type VerificationCopy = {
  verified: string;
  types: Record<VerificationType, string>;
  title: (type: string) => string;
  explanation: string;
  since: (date: string) => string;
  domain: (domain: string) => string;
  close: string;
};

export const VERIFICATION_COPY: Record<SiteLang, VerificationCopy> = {
  en: {
    verified: "Verified",
    types: {
      creator: "Creator",
      public_figure: "Public figure",
      brand: "Brand",
      organization: "Organization",
    },
    title: (type) => `Verified account · ${type}`,
    explanation: "The Bitlink team reviewed this account and confirmed it belongs to who it says it does.",
    since: (date) => `Verified since ${date}`,
    domain: (domain) => `Owns the domain ${domain}`,
    close: "Close",
  },
  es: {
    verified: "Verificado",
    types: {
      creator: "Creador",
      public_figure: "Figura pública",
      brand: "Marca",
      organization: "Organización",
    },
    title: (type) => `Cuenta verificada · ${type}`,
    explanation: "El equipo de Bitlink revisó esta cuenta y confirmó que pertenece a quien dice ser.",
    since: (date) => `Verificada desde ${date}`,
    domain: (domain) => `Es dueña del dominio ${domain}`,
    close: "Cerrar",
  },
  pt: {
    verified: "Verificado",
    types: {
      creator: "Criador",
      public_figure: "Figura pública",
      brand: "Marca",
      organization: "Organização",
    },
    title: (type) => `Conta verificada · ${type}`,
    explanation: "A equipe do Bitlink revisou esta conta e confirmou que ela pertence a quem diz ser.",
    since: (date) => `Verificada desde ${date}`,
    domain: (domain) => `Dona do domínio ${domain}`,
    close: "Fechar",
  },
  id: {
    verified: "Terverifikasi",
    types: {
      creator: "Kreator",
      public_figure: "Tokoh publik",
      brand: "Merek",
      organization: "Organisasi",
    },
    title: (type) => `Akun terverifikasi · ${type}`,
    explanation: "Tim Bitlink telah meninjau akun ini dan memastikan akun ini milik pihak yang disebutkan.",
    since: (date) => `Terverifikasi sejak ${date}`,
    domain: (domain) => `Pemilik domain ${domain}`,
    close: "Tutup",
  },
  fr: {
    verified: "Vérifié",
    types: {
      creator: "Créateur",
      public_figure: "Personnalité publique",
      brand: "Marque",
      organization: "Organisation",
    },
    title: (type) => `Compte vérifié · ${type}`,
    explanation: "L’équipe Bitlink a examiné ce compte et confirmé qu’il appartient bien à la personne ou à l’entité indiquée.",
    since: (date) => `Vérifié depuis ${date}`,
    domain: (domain) => `Propriétaire du domaine ${domain}`,
    close: "Fermer",
  },
  tr: {
    verified: "Doğrulandı",
    types: {
      creator: "İçerik üreticisi",
      public_figure: "Tanınmış kişi",
      brand: "Marka",
      organization: "Kuruluş",
    },
    title: (type) => `Doğrulanmış hesap · ${type}`,
    explanation: "Bitlink ekibi bu hesabı inceledi ve belirtilen kişiye ya da kuruma ait olduğunu doğruladı.",
    since: (date) => `${date} tarihinden beri doğrulanmış`,
    domain: (domain) => `${domain} alan adının sahibi`,
    close: "Kapat",
  },
};

export function verifiedSince(iso: string | null | undefined, lang: SiteLang): string | null {
  if (!iso) return null;
  return new Date(iso).toLocaleDateString(LANG_LABEL[lang].html, {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}
