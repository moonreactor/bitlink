import type { Article } from "../../types";

const article: Article = {
  lang: "fr",
  key: "link-whatsapp",
  slug: "creer-un-lien-whatsapp",
  category: "guias",
  title: "Comment créer un lien WhatsApp (wa.me) avec un message prérempli",
  seoTitle: "Créer un lien WhatsApp wa.me avec message",
  description:
    "Comment créer un lien WhatsApp avec un numéro français (33) et un message prérempli, où l’utiliser et comment compter combien de personnes appuient dessus.",
  published: "2026-12-15",
  keywords: ["lien whatsapp", "créer un lien whatsapp", "wa.me", "lien whatsapp avec message", "lien whatsapp numéro français", "lien whatsapp 33"],
  tldr:
    "Un lien WhatsApp, c’est `https://wa.me/` suivi du **numéro complet au format international** : pour la France, remplace le 0 initial par 33 (06 12 34 56 78 devient 33612345678), sans espaces, sans signe plus ni tirets. Ajoute `?text=` et le message **encodé** pour que la conversation s’ouvre déjà remplie. Utilise [notre générateur gratuit](/fr/generateur-lien-whatsapp) puis raccourcis le résultat avec Bitlink pour compter les clics.",
  takeaways: [
    "Format : https://wa.me/ + indicatif pays + numéro (33612…).",
    "Message : ajoute ?text= et encode les espaces en %20.",
    "Sans numéro (wa.me/?text=), la personne choisit elle-même le contact.",
    "Raccourcis le lien pour compter combien de personnes appuient dessus.",
  ],
  cover: { src: "/landing/1554486855-60050042cd53-360x440.webp", alt: "Marché en plein air avec des étals de fruits et légumes sous un parasol vert" },
  body: [
    {
      type: "callout",
      tone: "note",
      text: "Bitlink n’est affilié ni à WhatsApp ni à Meta. Les informations sur WhatsApp proviennent de son [centre d’aide](https://faq.whatsapp.com/) ; les menus peuvent changer avec les mises à jour de l’appli.",
    },
    { type: "h2", text: "Le format" },
    {
      type: "table",
      head: ["Objectif", "Lien"],
      rows: [
        ["Discuter avec ton numéro", "https://wa.me/33612345678"],
        ["Discuter avec un message prêt à envoyer", "https://wa.me/33612345678?text=Bonjour%20!"],
        ["Partager un message (la personne choisit le contact)", "https://wa.me/?text=Regarde%20%C3%A7a"],
      ],
    },
    {
      type: "p",
      text: "Le numéro s’écrit au format international, sans 0 initial, signe plus, parenthèses ni tirets : `https://wa.me/33612345678`, et non `https://wa.me/+33-06-12-34-56-78`.",
    },
    { type: "h2", text: "Pas à pas" },
    {
      type: "steps",
      name: "Comment créer un lien WhatsApp",
      items: [
        { title: "Écris le numéro", text: "Indicatif 33, puis le numéro sans le 0 initial, uniquement des chiffres." },
        { title: "Rédige le message", text: "Court et clair, par exemple le produit sur lequel la personne veut se renseigner." },
        { title: "Encode-le", text: "Les espaces deviennent %20. Le [générateur de lien WhatsApp](/fr/generateur-lien-whatsapp) le fait pour toi." },
        { title: "Teste", text: "Ouvre le lien sur ton téléphone et sur WhatsApp Web avant de le partager." },
        { title: "Raccourcis et mesure", text: "Colle-le dans le [raccourcisseur de liens Bitlink](/raccourcisseur-de-liens) pour voir combien de personnes appuient dessus." },
      ],
    },
    { type: "h2", text: "Où l’utiliser" },
    {
      type: "ul",
      items: [
        "Dans ta bio Instagram, TikTok ou YouTube, comme bouton de ta [page Bitlink](/fr/lien-en-bio).",
        "Sur un QR code imprimé sur un flyer, une vitrine ou une carte.",
        "Dans ta signature d’e-mail et en bouton sur ton site.",
        "Dans une publication ou un flyer, avec un lien différent pour chaque canal.",
      ],
    },
    {
      type: "callout",
      tone: "tip",
      text: "Crée un lien par emplacement (flyer, bio, publicité) et raccourcis chacun. Les statistiques te montreront lequel déclenche le plus de conversations.",
    },
    { type: "cta", title: "Crée ton lien WhatsApp", text: "Gratuit, sans compte.", href: "/fr/generateur-lien-whatsapp", label: "Ouvrir le générateur" },
  ],
  faqs: [
    { q: "Qu’est-ce qu’un lien wa.me ?", a: "Un lien « cliquer pour discuter » : quand on appuie dessus, il ouvre une conversation avec ce numéro, même si la personne ne l’a pas enregistré." },
    { q: "Faut-il WhatsApp Business ?", a: "Non. Selon le centre d’aide de WhatsApp, « cliquer pour discuter » fonctionne avec n’importe quel numéro." },
    { q: "Comment ajouter un message ?", a: "Ajoute ?text= et le message encodé après le numéro." },
    { q: "Mon numéro est le 06 12 34 56 78, comment l’écrire ?", a: "Retire le 0 initial et ajoute l’indicatif 33 : 06 12 34 56 78 devient wa.me/33612345678." },
  ],
  related: ["vendre-sur-instagram-sans-boutique-en-ligne", "qu-est-ce-qu-un-lien-en-bio", "plusieurs-liens-dans-la-bio-instagram"],
};

export default article;
