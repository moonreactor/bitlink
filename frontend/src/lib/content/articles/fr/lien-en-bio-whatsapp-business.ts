import type { Article } from "../../types";

const article: Article = {
  lang: "fr",
  key: "link-en-bio-whatsapp-business",
  slug: "lien-en-bio-whatsapp-business",
  category: "guias",
  title: "Comment mettre Bitlink dans WhatsApp Business pour que tes clients trouvent tous tes canaux",
  seoTitle: "Lien en bio pour WhatsApp Business : ajoute Bitlink",
  description:
    "Utilise Bitlink comme site dans ton profil WhatsApp Business, ajoute ton catalogue et partage le même lien dans les conversations.",
  published: "2026-12-15",
  keywords: ["lien en bio whatsapp business", "profil whatsapp business site web", "ajouter un lien whatsapp business", "whatsapp business instagram"],
  tldr:
    "Un profil WhatsApp Business peut afficher un **e-mail et un site web**, relier une Page Facebook ou un profil professionnel Instagram et contenir un **catalogue**. Mets **Bitlink** dans le champ du site : en un appui, tes clients accèdent au catalogue, aux réseaux, à la carte et aux formulaires, le tout modifiable à un seul endroit.",
  takeaways: [
    "Outils professionnels > Profil de l’entreprise > champ du site web.",
    "Un seul Bitlink remplace la liste de liens qui ne tient pas dans le profil.",
    "Ajoute ?src=whatsapp pour mesurer les visites venues du profil.",
    "Utilise le même lien dans les réponses rapides et le message d’accueil.",
  ],
  cover: { src: "/landing/1554486855-60050042cd53-360x440.webp", alt: "Marché en plein air avec des étals de fruits et légumes sous un parasol vert" },
  body: [
    {
      type: "callout",
      tone: "note",
      text: "Bitlink n’est affilié ni à WhatsApp ni à Meta. Les informations sur WhatsApp proviennent de son [centre d’aide](https://faq.whatsapp.com/), consultées le 15 décembre 2026 ; les menus peuvent changer avec les mises à jour de l’appli.",
    },
    { type: "h2", text: "Ce que peut afficher un profil professionnel" },
    {
      type: "p",
      text: "Selon WhatsApp, un profil professionnel affiche le nom, la description, l’adresse, les horaires et la catégorie, en plus de l’e-mail et du site web. Tu peux aussi relier une Page Facebook ou un profil professionnel Instagram et ajouter un catalogue.",
    },
    { type: "h2", text: "Pas à pas" },
    {
      type: "steps",
      name: "Comment ajouter Bitlink dans WhatsApp Business",
      items: [
        { title: "Crée ta page Bitlink", text: "Ajoute ton catalogue, Instagram, TikTok, la carte, les formulaires et d’autres liens. Commence sur [Bitlink](/register)." },
        { title: "Copie ton lien", text: "Utilise `bitlink.click/tonnom?src=whatsapp` pour que les statistiques marquent ces visites comme « whatsapp »." },
        { title: "Ouvre le profil", text: "Dans l’appli WhatsApp Business, ouvre Outils professionnels puis Profil de l’entreprise." },
        { title: "Modifie le champ du site", text: "Appuie sur modifier à côté de l’e-mail et du site web, colle ton Bitlink et enregistre." },
        { title: "Réutilise-le", text: "Colle le même lien dans le message d’accueil et les réponses rapides." },
      ],
    },
    {
      type: "callout",
      tone: "note",
      text: "Les menus varient selon la version et la région. Si le champ n’apparaît pas, mets l’appli à jour et consulte l’aide de WhatsApp.",
    },
    { type: "h2", text: "Quoi mettre sur ta page" },
    {
      type: "ul",
      items: [
        "Le lien vers ton catalogue ou ta liste de tarifs.",
        "Un formulaire de commande ou de réservation.",
        "La carte et les horaires d’ouverture.",
        "Instagram, TikTok et tes autres réseaux.",
        "Un lien wa.me avec un message prêt à envoyer, créé avec le [générateur gratuit](/fr/generateur-lien-whatsapp).",
      ],
    },
    { type: "cta", title: "Crée ta page", text: "Un lien en bio gratuit pour ton activité.", href: "/fr/solutions/whatsapp", label: "Bitlink pour WhatsApp" },
  ],
  faqs: [
    { q: "Puis-je ajouter un site web à mon profil WhatsApp Business ?", a: "Oui. Le profil a des champs e-mail et site web, d’après le centre d’aide de WhatsApp." },
    { q: "Puis-je relier mon Instagram ?", a: "Oui, tu peux relier une Page Facebook ou un profil professionnel Instagram, là où la fonctionnalité est disponible." },
    { q: "Bitlink fonctionne-t-il avec l’API WhatsApp Business ?", a: "Bitlink fournit seulement un lien que tu colles ; il n’y a pas d’intégration avec WhatsApp." },
  ],
  related: ["creer-un-lien-whatsapp", "vendre-sur-instagram-sans-boutique-en-ligne", "qu-est-ce-qu-un-lien-en-bio"],
};

export default article;
