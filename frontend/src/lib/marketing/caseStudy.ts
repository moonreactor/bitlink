import type { SiteLang } from "@/lib/i18n/site";

/** Questionnaire to send to real users before writing any success story. */
export const CASE_STUDY_QUESTIONNAIRE: Record<SiteLang, { title: string; intro: string; questions: string[] }> = {
  en: {
    title: "Bitlink success story questionnaire",
    intro:
      "Answer only what you are comfortable publishing. We will not invent metrics or quotes. You can review the draft before it goes live.",
    questions: [
      "Your name (or brand) and Bitlink username as you want them shown",
      "What do you use Bitlink for? (link in bio, short links, QR, music release, shop, other)",
      "Which platforms do you share your Bitlink on? (Instagram, TikTok, WhatsApp, print…)",
      "What changed after you started using Bitlink? Describe the workflow, not invented percentages",
      "One concrete example (a campaign, a release, a menu QR, a sponsor report…)",
      "Any number you are willing to share from your own dashboard (optional; leave blank if not)",
      "A short quote we may publish (optional)",
      "May we link to your public Bitlink page and use your profile photo?",
      "Preferred language for the story (English / Spanish / Portuguese)",
    ],
  },
  es: {
    title: "Cuestionario de caso de éxito de Bitlink",
    intro:
      "Responde solo lo que te sientas cómodo publicar. No inventaremos métricas ni citas. Podrás revisar el borrador antes de publicarlo.",
    questions: [
      "Tu nombre (o marca) y usuario de Bitlink como quieres que aparezcan",
      "¿Para qué usas Bitlink? (link en bio, links cortos, QR, lanzamiento musical, tienda, otro)",
      "¿En qué plataformas compartes tu Bitlink? (Instagram, TikTok, WhatsApp, impreso…)",
      "¿Qué cambió después de empezar a usar Bitlink? Describe el flujo de trabajo, no porcentajes inventados",
      "Un ejemplo concreto (una campaña, un lanzamiento, un QR de menú, un reporte a un sponsor…)",
      "Algún número que quieras compartir de tu propio panel (opcional; déjalo en blanco si no)",
      "Una cita corta que podamos publicar (opcional)",
      "¿Podemos enlazar tu página pública de Bitlink y usar tu foto de perfil?",
      "Idioma preferido del caso (inglés / español / portugués)",
    ],
  },
  pt: {
    title: "Questionário de caso de sucesso do Bitlink",
    intro:
      "Responda só o que estiver à vontade para publicar. Não inventaremos métricas nem citações. Você poderá revisar o rascunho antes de ir ao ar.",
    questions: [
      "Seu nome (ou marca) e usuário do Bitlink como quer que apareçam",
      "Para que você usa o Bitlink? (link na bio, links curtos, QR, lançamento musical, loja, outro)",
      "Em quais plataformas você compartilha o Bitlink? (Instagram, TikTok, WhatsApp, impresso…)",
      "O que mudou depois de começar a usar o Bitlink? Descreva o fluxo de trabalho, não porcentagens inventadas",
      "Um exemplo concreto (uma campanha, um lançamento, um QR de cardápio, um relatório para patrocinador…)",
      "Algum número que queira compartilhar do seu próprio painel (opcional; deixe em branco se não)",
      "Uma citação curta que possamos publicar (opcional)",
      "Podemos linkar sua página pública do Bitlink e usar sua foto de perfil?",
      "Idioma preferido do caso (inglês / espanhol / português)",
    ],
  },
  id: {
    title: "Kuesioner kisah sukses Bitlink",
    intro:
      "Jawab hanya yang kamu nyaman untuk dipublikasikan. Kami tidak akan mengarang angka atau kutipan. Kamu bisa meninjau draf sebelum tayang.",
    questions: [
      "Nama (atau merek) dan nama pengguna Bitlink kamu seperti yang ingin ditampilkan",
      "Untuk apa kamu memakai Bitlink? (link di bio, link pendek, QR, rilis musik, toko, lainnya)",
      "Di platform mana kamu membagikan Bitlink? (Instagram, TikTok, WhatsApp, cetak…)",
      "Apa yang berubah setelah kamu memakai Bitlink? Ceritakan alur kerjanya, bukan persentase karangan",
      "Satu contoh nyata (kampanye, rilis, QR menu, laporan untuk sponsor…)",
      "Angka dari dasbor kamu sendiri yang ingin dibagikan (opsional; kosongkan jika tidak)",
      "Kutipan singkat yang boleh kami publikasikan (opsional)",
      "Bolehkah kami menautkan halaman Bitlink publik kamu dan memakai foto profilmu?",
      "Bahasa yang diinginkan untuk kisah ini (Inggris / Spanyol / Portugis / Indonesia)",
    ],
  },
  fr: {
    title: "Questionnaire d’histoire de réussite Bitlink",
    intro:
      "Ne réponds qu’à ce que tu es à l’aise de publier. Nous n’inventons ni chiffres ni citations. Tu peux relire le brouillon avant sa mise en ligne.",
    questions: [
      "Ton nom (ou ta marque) et ton nom d’utilisateur Bitlink tels que tu veux qu’ils apparaissent",
      "Pour quoi utilises-tu Bitlink ? (lien en bio, liens courts, QR, sortie musicale, boutique, autre)",
      "Sur quelles plateformes partages-tu ton Bitlink ? (Instagram, TikTok, WhatsApp, imprimé…)",
      "Qu’est-ce qui a changé depuis que tu utilises Bitlink ? Raconte ta façon de travailler, pas des pourcentages inventés",
      "Un exemple concret (campagne, sortie, menu QR, rapport pour un sponsor…)",
      "Des chiffres de ton propre tableau de bord que tu veux partager (facultatif ; laisse vide sinon)",
      "Une courte citation que nous pouvons publier (facultatif)",
      "Pouvons-nous faire un lien vers ta page Bitlink publique et utiliser ta photo de profil ?",
      "Langue souhaitée pour l’histoire (anglais / espagnol / portugais / indonésien / français)",
    ],
  },
  tr: {
    title: "Bitlink başarı hikâyesi anketi",
    intro:
      "Yalnızca yayımlanmasında sakınca görmediğin soruları yanıtla. Rakam veya alıntı uydurmayız. Taslağı yayından önce sen de gözden geçirebilirsin.",
    questions: [
      "Adın (veya markan) ve Bitlink kullanıcı adın, görünmesini istediğin şekilde",
      "Bitlink’i ne için kullanıyorsun? (bio linki, kısa linkler, QR, müzik çıkışı, mağaza, diğer)",
      "Bitlink’ini hangi platformlarda paylaşıyorsun? (Instagram, TikTok, WhatsApp, basılı materyal…)",
      "Bitlink kullanmaya başladığından beri ne değişti? Uydurma yüzdeler değil, çalışma biçimini anlat",
      "Somut bir örnek (kampanya, çıkış, QR menü, sponsor raporu…)",
      "Kendi panelinden paylaşmak istediğin rakamlar (isteğe bağlı; yoksa boş bırak)",
      "Yayımlayabileceğimiz kısa bir alıntı (isteğe bağlı)",
      "Herkese açık Bitlink sayfana link verip profil fotoğrafını kullanabilir miyiz?",
      "Hikâye için tercih edilen dil (İngilizce / İspanyolca / Portekizce / Endonezce / Fransızca / Türkçe)",
    ],
  },
};

/** Empty case-study shape — fill only from questionnaire answers. */
export type CaseStudyDraft = {
  slug: string;
  displayName: string;
  username: string;
  role: string;
  summary: string;
  workflow: string;
  example: string;
  metric?: string;
  quote?: string;
  allowPhoto: boolean;
  lang: SiteLang;
};
