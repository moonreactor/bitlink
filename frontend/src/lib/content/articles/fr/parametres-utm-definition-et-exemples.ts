import type { Article } from "../../types";

const article: Article = {
  lang: "fr",
  key: "que-son-los-parametros-utm",
  slug: "parametres-utm-definition-et-exemples",
  category: "guias",
  title: "Que sont les paramètres UTM et comment les utiliser dans tes liens (avec des exemples)",
  seoTitle: "Paramètres UTM : définition, exemples et bonnes pratiques",
  description:
    "Les paramètres UTM (source, medium, campaign, term, content) expliqués avec des exemples concrets, comment les ajouter sans les taper à la main et les erreurs courantes.",
  published: "2026-12-15",
  keywords: ["paramètres utm", "utm source", "utm campaign", "lien utm", "créer un lien utm", "utm google analytics"],
  tldr:
    "Les **paramètres UTM** sont des balises ajoutées à la fin d’une URL (`?utm_source=instagram&utm_medium=social&utm_campaign=promo`) pour que Google Analytics et d’autres outils sachent d’où vient une visite. Utilise au minimum **source, medium et campaign**, toujours en minuscules, et combine-les avec un lien court pour que le lien partagé reste propre.",
  takeaways: [
    "Cinq paramètres : source, medium, campaign, term et content.",
    "Les UTM ne changent pas la destination du lien ; ils ajoutent seulement de l’information de mesure.",
    "Un lien par canal pour comparer les résultats.",
    "Un lien court masque l’URL longue et ses UTM peuvent être modifiés plus tard.",
  ],
  cover: { src: "/landing/1517836357463-d25dfeac3438-400x225.webp", alt: "Personne soulevant une haltère dans une salle de sport" },
  body: [
    { type: "h2", text: "Qu’est-ce qu’un UTM" },
    {
      type: "p",
      text: "UTM vient d’*Urchin Tracking Module*, un outil racheté par Google qui est devenu Google Analytics. C’est aujourd’hui un standard : presque toutes les plateformes d’analyse les lisent. Les UTM ne changent pas la destination du lien ; ils ajoutent seulement de l’information pour la mesure.",
    },
    { type: "h2", text: "Les cinq paramètres UTM" },
    {
      type: "table",
      head: ["Paramètre", "Indique", "Exemple"],
      rows: [
        ["`utm_source`", "La source précise du trafic", "instagram, tiktok, newsletter, google"],
        ["`utm_medium`", "Le type de canal", "social, email, qr, cpc, referral"],
        ["`utm_campaign`", "La campagne ou l’action", "soldes-ete, black-friday-2026"],
        ["`utm_term`", "Le mot-clé (surtout pour la publicité de recherche)", "chaussures-running"],
        ["`utm_content`", "La variante de contenu ou de visuel", "story-1, bouton-bleu, video-a"],
      ],
    },
    { type: "h2", text: "Un exemple concret" },
    {
      type: "p",
      text: "Une coach sportive lance un programme de 12 semaines et le promeut sur Instagram, par newsletter et avec un QR code à la salle de sport. Pour savoir quel canal vend le plus, elle crée trois liens :",
    },
    {
      type: "ul",
      items: [
        "Instagram : `...?utm_source=instagram&utm_medium=social&utm_campaign=programme-12-semaines`",
        "Newsletter : `...?utm_source=newsletter&utm_medium=email&utm_campaign=programme-12-semaines`",
        "QR code à la salle : `...?utm_source=salle&utm_medium=qr&utm_campaign=programme-12-semaines`",
      ],
    },
    {
      type: "p",
      text: "Dans Google Analytics, en filtrant la campagne `programme-12-semaines`, elle voit combien de visites et d’achats viennent de chaque source.",
    },
    { type: "h2", text: "Ajouter des UTM sans taper l’URL à la main" },
    {
      type: "p",
      text: "Une URL avec des UTM est longue et peu agréable à partager. La solution est de la combiner avec un **lien court** : le lien visible est `bitlink.click/programme`, et derrière, il redirige vers l’URL complète avec tous ses paramètres. Si tu as seulement besoin de l’URL, utilise le [générateur d’UTM gratuit](/fr/generateur-utm).",
    },
    {
      type: "steps",
      name: "Comment créer un lien court avec UTM dans Bitlink",
      items: [
        { title: "Nouveau lien court", text: "Dans le tableau de bord, va dans Short links → New." },
        { title: "Destination", text: "Colle l’URL de ta page de vente, sans UTM." },
        { title: "Remplis les UTM", text: "Source, medium et campaign (plus term ou content si besoin). Bitlink les ajoute automatiquement." },
        { title: "Un lien par canal", text: "Recommence avec une fin de lien différente pour chaque canal : `/programme-ig`, `/programme-email`, `/programme-qr`." },
        { title: "Compare", text: "Regarde les clics dans Bitlink et les conversions dans ton outil d’analyse." },
      ],
    },
    { type: "h2", text: "Erreurs courantes avec les UTM" },
    {
      type: "ol",
      items: [
        "**Mélanger majuscules et minuscules** : `Instagram` et `instagram` comptent comme deux sources différentes. Écris tout en minuscules.",
        "**Mettre des UTM sur des liens internes** de ton propre site : l’attribution de la visite d’origine est faussée.",
        "**Ne pas avoir de règle de nommage** : note dans un tableur les valeurs utilisées par ton équipe.",
        "**Espaces et symboles** : remplace-les par des tirets (`soldes-ete`, pas `soldes été`).",
        "**Oublier le medium** : sans `utm_medium`, beaucoup d’outils classent mal le trafic.",
      ],
    },
    {
      type: "callout",
      tone: "tip",
      title: "Et pour le lien en bio ?",
      text: "Ta page Bitlink enregistre déjà de quel réseau social vient chaque visite. Les UTM sont plus utiles sur les liens qui sortent de ta page vers ta boutique ou ton site.",
    },
    { type: "cta", title: "Un lien court avec UTM d’un seul coup", text: "Remplis les champs et Bitlink construit l’URL pour toi." },
  ],
  faqs: [
    { q: "Les UTM influencent-ils le référencement ?", a: "Les UTM ne font ni monter ni baisser ton classement. Évite simplement de les utiliser sur les liens internes de ton site et vérifie que tes pages ont une URL canonique." },
    { q: "Quels UTM sont obligatoires ?", a: "Techniquement aucun, mais en pratique utilise toujours utm_source, utm_medium et utm_campaign." },
    { q: "Où voir les résultats des UTM ?", a: "Dans ton outil d’analyse, par exemple Google Analytics 4, dans les rapports d’acquisition de trafic." },
    { q: "Peut-on changer les UTM après avoir partagé le lien ?", a: "Si tu utilises un lien court Bitlink, oui : tu modifies les UTM et le lien déjà partagé reste le même." },
  ],
  related: ["plusieurs-liens-dans-la-bio-instagram", "vendre-sur-instagram-sans-boutique-en-ligne", "ajouter-un-lien-dans-la-bio-tiktok"],
};

export default article;
