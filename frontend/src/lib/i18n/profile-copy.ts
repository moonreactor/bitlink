import type { SiteLang } from "./site";

export type ProfileCopy = {
  locked: string;
  password: string;
  unlock: string;
  cancel: string;
  open: string;
  enterCode: string;
  unlockLink: (title: string) => string;
  invalidPassword: string;
  invalidCode: string;
  subscribe: string;
  getUpdates: string;
  join: string;
  emailPlaceholder: string;
  phonePlaceholder: string;
  addEmailOrPhone: string;
  thanks: string;
  failed: string;
  close: string;
  share: string;
  copied: string;
  verified: string;
  tipDefault: string;
  madeWith: string;
  createCta: string;
  aboutTitle: string;
  aboutText: (name: string, joined: string) => string;
  aboutSocials: string;
  aboutLinks: string;
  discoverTitle: string;
  avatarAlt: (name: string) => string;
  lockedAria: string;
  listenOn: string;
  playPreview: string;
  pausePreview: string;
  previewLabel: string;
};

export const PROFILE_COPY: Record<SiteLang, ProfileCopy> = {
  en: {
    locked: "This page is locked",
    password: "Password",
    unlock: "Unlock",
    cancel: "Cancel",
    open: "Open",
    enterCode: "Enter code",
    unlockLink: (t) => `Unlock “${t}”`,
    invalidPassword: "Invalid password",
    invalidCode: "Invalid code",
    subscribe: "Subscribe",
    getUpdates: "Get updates",
    join: "Join",
    emailPlaceholder: "you@email.com",
    phonePlaceholder: "+1 555 123 4567",
    addEmailOrPhone: "Add an email or phone number.",
    thanks: "Thanks for subscribing!",
    failed: "Something went wrong",
    close: "Close",
    share: "Share",
    copied: "Link copied",
    verified: "Verified",
    tipDefault: "Tip me",
    madeWith: "Made with Bitlink",
    createCta: "Create your Bitlink — free",
    aboutTitle: "About this account",
    aboutText: (n, j) => `${n} has been on Bitlink since ${j}.`,
    aboutSocials: "Social profiles",
    aboutLinks: "Links on this page",
    discoverTitle: "Discover more",
    avatarAlt: (n) => `${n} — profile photo`,
    lockedAria: "Locked link",
    listenOn: "Play",
    playPreview: "Play preview",
    pausePreview: "Pause preview",
    previewLabel: "30-second preview",
  },
  es: {
    locked: "Esta página está bloqueada",
    password: "Contraseña",
    unlock: "Desbloquear",
    cancel: "Cancelar",
    open: "Abrir",
    enterCode: "Ingresá el código",
    unlockLink: (t) => `Desbloquear “${t}”`,
    invalidPassword: "Contraseña incorrecta",
    invalidCode: "Código incorrecto",
    subscribe: "Suscribirme",
    getUpdates: "Recibir novedades",
    join: "Unirme",
    emailPlaceholder: "vos@email.com",
    phonePlaceholder: "+54 9 11 1234 5678",
    addEmailOrPhone: "Ingresá un email o un teléfono.",
    thanks: "¡Gracias por suscribirte!",
    failed: "Algo salió mal",
    close: "Cerrar",
    share: "Compartir",
    copied: "Link copiado",
    verified: "Verificado",
    tipDefault: "Invitame un café",
    madeWith: "Hecho con Bitlink",
    createCta: "Creá tu Bitlink — gratis",
    aboutTitle: "Sobre esta cuenta",
    aboutText: (n, j) => `${n} está en Bitlink desde ${j}.`,
    aboutSocials: "Redes sociales",
    aboutLinks: "Links de esta página",
    discoverTitle: "Descubrí más",
    avatarAlt: (n) => `${n} — foto de perfil`,
    lockedAria: "Link bloqueado",
    listenOn: "Escuchar",
    playPreview: "Escuchar preview",
    pausePreview: "Pausar preview",
    previewLabel: "Preview de 30 segundos",
  },
  pt: {
    locked: "Esta página está bloqueada",
    password: "Senha",
    unlock: "Desbloquear",
    cancel: "Cancelar",
    open: "Abrir",
    enterCode: "Digite o código",
    unlockLink: (t) => `Desbloquear “${t}”`,
    invalidPassword: "Senha incorreta",
    invalidCode: "Código incorreto",
    subscribe: "Inscrever-se",
    getUpdates: "Receber novidades",
    join: "Entrar",
    emailPlaceholder: "voce@email.com",
    phonePlaceholder: "+55 11 91234 5678",
    addEmailOrPhone: "Informe um e-mail ou telefone.",
    thanks: "Obrigado por se inscrever!",
    failed: "Algo deu errado",
    close: "Fechar",
    share: "Compartilhar",
    copied: "Link copiado",
    verified: "Verificado",
    tipDefault: "Me pague um café",
    madeWith: "Feito com Bitlink",
    createCta: "Crie seu Bitlink — grátis",
    aboutTitle: "Sobre esta conta",
    aboutText: (n, j) => `${n} está no Bitlink desde ${j}.`,
    aboutSocials: "Redes sociais",
    aboutLinks: "Links desta página",
    discoverTitle: "Descubra mais",
    avatarAlt: (n) => `${n} — foto de perfil`,
    lockedAria: "Link bloqueado",
    listenOn: "Ouvir",
    playPreview: "Ouvir prévia",
    pausePreview: "Pausar prévia",
    previewLabel: "Prévia de 30 segundos",
  },
  id: {
    locked: "Halaman ini terkunci",
    password: "Kata sandi",
    unlock: "Buka kunci",
    cancel: "Batal",
    open: "Buka",
    enterCode: "Masukkan kode",
    unlockLink: (t) => `Buka kunci “${t}”`,
    invalidPassword: "Kata sandi salah",
    invalidCode: "Kode salah",
    subscribe: "Berlangganan",
    getUpdates: "Dapatkan kabar terbaru",
    join: "Gabung",
    emailPlaceholder: "kamu@email.com",
    phonePlaceholder: "+62 812 3456 7890",
    addEmailOrPhone: "Masukkan email atau nomor telepon.",
    thanks: "Terima kasih sudah berlangganan!",
    failed: "Terjadi kesalahan",
    close: "Tutup",
    share: "Bagikan",
    copied: "Link disalin",
    verified: "Terverifikasi",
    tipDefault: "Traktir aku kopi",
    madeWith: "Dibuat dengan Bitlink",
    createCta: "Buat Bitlink kamu — gratis",
    aboutTitle: "Tentang akun ini",
    aboutText: (n, j) => `${n} ada di Bitlink sejak ${j}.`,
    aboutSocials: "Media sosial",
    aboutLinks: "Link di halaman ini",
    discoverTitle: "Temukan lainnya",
    avatarAlt: (n) => `${n} — foto profil`,
    lockedAria: "Link terkunci",
    listenOn: "Dengarkan",
    playPreview: "Putar cuplikan",
    pausePreview: "Jeda cuplikan",
    previewLabel: "Cuplikan 30 detik",
  },
  fr: {
    locked: "Cette page est verrouillée",
    password: "Mot de passe",
    unlock: "Déverrouiller",
    cancel: "Annuler",
    open: "Ouvrir",
    enterCode: "Saisis le code",
    unlockLink: (t) => `Déverrouiller « ${t} »`,
    invalidPassword: "Mot de passe incorrect",
    invalidCode: "Code incorrect",
    subscribe: "S’abonner",
    getUpdates: "Reçois les nouveautés",
    join: "Rejoindre",
    emailPlaceholder: "toi@email.com",
    phonePlaceholder: "+33 6 12 34 56 78",
    addEmailOrPhone: "Saisis un e-mail ou un numéro de téléphone.",
    thanks: "Merci de t’être abonné(e) !",
    failed: "Une erreur est survenue",
    close: "Fermer",
    share: "Partager",
    copied: "Lien copié",
    verified: "Vérifié",
    tipDefault: "Offre-moi un café",
    madeWith: "Créé avec Bitlink",
    createCta: "Crée ton Bitlink — gratuit",
    aboutTitle: "À propos de ce compte",
    aboutText: (n, j) => `${n} est sur Bitlink depuis ${j}.`,
    aboutSocials: "Réseaux sociaux",
    aboutLinks: "Liens de cette page",
    discoverTitle: "Découvre-en d’autres",
    avatarAlt: (n) => `${n} — photo de profil`,
    lockedAria: "Lien verrouillé",
    listenOn: "Écouter sur",
    playPreview: "Lire l’extrait",
    pausePreview: "Mettre l’extrait en pause",
    previewLabel: "Extrait de 30 secondes",
  },
};
