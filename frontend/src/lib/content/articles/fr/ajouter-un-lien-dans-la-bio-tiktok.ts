import type { Article } from "../../types";

const article: Article = {
  lang: "fr",
  key: "como-poner-link-en-tiktok",
  slug: "ajouter-un-lien-dans-la-bio-tiktok",
  category: "guias",
  title: "Comment ajouter un lien dans la bio TikTok (et pourquoi l’option n’apparaît pas)",
  seoTitle: "Comment ajouter un lien dans la bio TikTok",
  description:
    "Comment ajouter un lien dans la bio TikTok, pourquoi le champ Site web n’apparaît pas et que faire en attendant. Plus : mesurer les clics venus de TikTok.",
  published: "2026-12-15",
  keywords: ["lien bio tiktok", "ajouter un lien tiktok", "site web tiktok", "lien tiktok n’apparaît pas", "mettre un lien dans sa bio tiktok"],
  tldr:
    "Pour ajouter un lien sur TikTok, va dans **Profil → Modifier le profil → Site web**, colle l’URL et enregistre. Si l’option n’apparaît pas, ton compte ne remplit en général pas encore les conditions (pour un compte personnel, TikTok demande souvent un nombre minimum d’abonnés ; les comptes professionnels ont généralement l’option). Une fois disponible, mets **un seul lien en bio** qui regroupe toutes tes destinations.",
  takeaways: [
    "Le chemin : Profil → Modifier le profil → Site web.",
    "Si elle n’apparaît pas : vérifie le nombre d’abonnés, l’ancienneté et le type de compte.",
    "Alternatives : lien sur Instagram/YouTube, messages privés et QR code.",
    "Utilise un lien court avec UTM pour mesurer le trafic venu de TikTok.",
  ],
  cover: { src: "/landing/1470225620780-dba8ba36b745-360x440.webp", alt: "Mains d’un DJ sur une table de mixage éclairée en violet" },
  body: [
    { type: "h2", text: "Comment ajouter un lien sur TikTok" },
    {
      type: "steps",
      name: "Comment ajouter un lien dans la bio TikTok",
      items: [
        { title: "Ouvre ton profil", text: "Appuie sur l’icône de profil en bas à droite." },
        { title: "Modifier le profil", text: "Appuie sur « Modifier le profil »." },
        { title: "Site web", text: "Cherche le champ « Site web » et colle ton URL, par exemple `bitlink.click/tonnom`." },
        { title: "Enregistre", text: "Le lien apparaît, cliquable, sous ta description." },
      ],
    },
    { type: "h2", text: "Pourquoi l’option « Site web » n’apparaît pas" },
    {
      type: "p",
      text: "TikTok n’ouvre pas le lien en bio à tous les comptes. Les conditions évoluent avec le temps et selon les pays, mais les raisons les plus courantes sont :",
    },
    {
      type: "ul",
      items: [
        "**Trop peu d’abonnés** : pour un compte personnel, TikTok a longtemps demandé environ 1 000 abonnés.",
        "**Type de compte** : les comptes professionnels reçoivent souvent le champ en premier.",
        "**Limite d’âge** : le compte doit appartenir à un adulte.",
        "**Version de l’appli** : mets TikTok à jour ; parfois le champ n’existe que dans la dernière version.",
      ],
    },
    {
      type: "callout",
      tone: "note",
      text: "Vérifie les conditions actuelles dans le centre d’aide de TikTok : la plateforme les ajuste régulièrement.",
    },
    { type: "h2", text: "Que faire en attendant" },
    {
      type: "ol",
      items: [
        "**Renvoyer vers un autre réseau** : TikTok affiche les icônes Instagram et YouTube sur ton profil. Si ton Instagram a un lien en bio, les gens arrivent quand même, en deux étapes.",
        "**Messages privés** : réponds avec ton lien aux personnes qui commentent « où l’acheter ? ».",
        "**Un lien facile à retenir** : dis-le dans la vidéo. `bitlink.click/tonnom` se retient et se tape facilement.",
        "**QR code à l’écran** : affiche un QR code à la fin de la vidéo pour ceux qui regardent depuis un autre appareil.",
      ],
    },
    { type: "h2", text: "Quoi mettre dans ton lien TikTok" },
    {
      type: "p",
      text: "Le public de TikTok arrive depuis un mobile, avec peu de temps et beaucoup de curiosité. Ta page doit s’ouvrir vite et montrer en premier **ce que tu as promis dans la vidéo**. Si ta vidéo parle d’un produit, ce produit doit être le premier bouton.",
    },
    {
      type: "table",
      head: ["Si ton TikTok parle de…", "Premier lien conseillé"],
      rows: [
        ["Musique", "Lecteur Spotify avec ton dernier titre"],
        ["Un produit", "La carte produit de la vidéo, avec prix et bouton d’achat (par exemple vers Vinted ou ta boutique)"],
        ["Une recette ou un tutoriel", "La recette complète ou le tutoriel long sur YouTube"],
        ["Un service", "La prise de rendez-vous ou WhatsApp"],
      ],
    },
    { type: "h2", text: "Mesurer le trafic venu de TikTok" },
    {
      type: "p",
      text: "Dans les statistiques de Bitlink, tu vois de quel réseau vient chaque visite. Pour le détail par campagne, utilise un [lien court](/raccourcisseur-de-liens) avec `utm_source=tiktok` et un `utm_campaign` par vidéo ou par série. Tu peux le construire avec le [générateur d’UTM](/fr/generateur-utm).",
    },
    { type: "cta", title: "Un lien en bio pour ton TikTok", text: "Rapide sur mobile, avec contenus intégrés et statistiques. Gratuit." },
  ],
  faqs: [
    { q: "Combien d’abonnés faut-il pour mettre un lien sur TikTok ?", a: "Pour un compte personnel, TikTok a longtemps demandé environ 1 000 abonnés, mais les conditions peuvent changer. Les comptes professionnels reçoivent souvent l’option en premier." },
    { q: "Puis-je mettre un lien dans une vidéo TikTok ?", a: "En général, les liens dans la description des vidéos ne sont pas cliquables. Utilise le lien du profil ou les messages privés." },
    { q: "Dois-je passer en compte professionnel pour avoir le lien ?", a: "Ça peut aider, mais les comptes professionnels ont des limites sur les musiques utilisables. Réfléchis en fonction de ton type de contenu." },
  ],
  related: ["plusieurs-liens-dans-la-bio-instagram", "qu-est-ce-qu-un-lien-en-bio", "parametres-utm-definition-et-exemples"],
};

export default article;
