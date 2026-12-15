import type { Article } from "../../types";

const article: Article = {
  lang: "fr",
  key: "como-poner-varios-links-en-instagram",
  slug: "plusieurs-liens-dans-la-bio-instagram",
  category: "guias",
  title: "Comment mettre plusieurs liens dans la bio Instagram (et dans les stories) pas à pas",
  seoTitle: "Plusieurs liens dans la bio Instagram : le guide",
  description:
    "Comment mettre plus d’un lien dans ta bio Instagram : jusqu’à 5 liens natifs sur le profil, le sticker lien en story et la page de lien en bio.",
  published: "2026-12-15",
  keywords: [
    "plusieurs liens bio instagram",
    "ajouter un lien bio instagram",
    "combien de liens bio instagram",
    "lien bio instagram",
    "sticker lien instagram",
    "créer un lien en bio",
  ],
  tldr:
    "**Tu peux mettre jusqu’à 5 liens dans ta bio Instagram.** Instagram permet de les ajouter au profil, mais la bio n’affiche que le premier et cache les autres derrière un menu. Le moyen le plus efficace de partager plusieurs liens est de mettre **un seul lien en bio** (par exemple `bitlink.click/tonnom`) qui ouvre une page avec toutes tes destinations, puis de le compléter avec le **sticker lien** en story.",
  takeaways: [
    "Profil : Modifier le profil → Liens → Ajouter un lien externe.",
    "Stories : sticker « Lien », disponible pour tous les comptes.",
    "Reels et publications : le texte n’est pas cliquable ; écris « lien en bio ».",
    "Une page de lien en bio range tout et donne des statistiques.",
  ],
  cover: { src: "/landing/1614918616986-d88642582e9b-360x440.webp", alt: "La tour Eiffel au coucher du soleil au-dessus des toits de Paris" },
  body: [
    { type: "h2", text: "Où peux-tu mettre des liens sur Instagram" },
    {
      type: "table",
      head: ["Emplacement", "Cliquable ?", "Remarques"],
      rows: [
        ["Bio du profil", "Oui", "Jusqu’à 5 liens ; la bio affiche le premier et « et X autres »"],
        ["Stories", "Oui", "Avec le sticker « Lien » ; reste 24 h sauf si tu l’enregistres à la une"],
        ["Légendes des publications et Reels", "Non", "Les URL écrites dans le texte ne sont pas cliquables"],
        ["Messages privés", "Oui", "Utile pour les réponses automatiques ou les questions"],
        ["Boutons d’action (compte professionnel)", "Oui", "Réservation, commande de repas, etc., avec des partenaires compatibles"],
      ],
    },
    {
      type: "callout",
      tone: "note",
      text: "Instagram modifie souvent ses fonctionnalités, qui peuvent varier selon le pays ou le type de compte. Vérifie dans l’appli si tu vois quelque chose de différent.",
    },
    { type: "h2", text: "Option 1 : les liens natifs du profil" },
    {
      type: "p",
      text: "Dans l’appli : **Modifier le profil → Liens → Ajouter un lien externe**. Tu peux en ajouter plusieurs, mais la bio n’affiche que le premier ; pour voir les autres, il faut appuyer sur « et X autres ». Beaucoup de gens ne le font pas, donc le deuxième, le troisième et le quatrième lien sont rarement cliqués. Instagram ne détaille pas non plus combien de clics reçoit chaque lien.",
    },
    { type: "h2", text: "Option 2 : une page de lien en bio (la plus efficace)" },
    {
      type: "p",
      text: "Tu mets **un seul lien** dans ta bio et ce lien ouvre une page avec tous tes boutons, dans l’ordre que tu veux. C’est ce que font la plupart des créateurs et des marques. Si tu ne sais pas encore ce que c’est, lis [qu’est-ce qu’un lien en bio](/fr/blog/qu-est-ce-qu-un-lien-en-bio).",
    },
    {
      type: "steps",
      name: "Comment mettre plusieurs liens sur Instagram avec un lien en bio",
      items: [
        { title: "Crée ta page", text: "Inscris-toi gratuitement sur [Bitlink](/register) et choisis un nom, idéalement le même que ton @ Instagram." },
        { title: "Ajoute tes liens", text: "Boutique, WhatsApp, dernier Reel, YouTube, newsletter. Mets le plus important en haut." },
        { title: "Copie le lien", text: "Par exemple `bitlink.click/tonnom`." },
        { title: "Colle-le dans Instagram", text: "Modifier le profil → Liens → Ajouter un lien externe → colle l’URL et donne un titre comme « Tous mes liens »." },
        { title: "Mets-le en premier", text: "Si tu as plusieurs liens natifs, vérifie que le lien de ta page est en première position, car c’est celui qui s’affiche dans la bio." },
      ],
    },
    { type: "h2", text: "Option 3 : le sticker lien en story" },
    {
      type: "p",
      text: "En story, appuie sur l’icône des stickers et choisis **Lien**. Colle l’URL et modifie le texte du sticker. Pour une campagne précise, utilise un **lien court avec UTM** (`bitlink.click/promo-ig`) afin de savoir combien de clics viennent de cette story. Voir [les paramètres UTM expliqués](/fr/blog/parametres-utm-definition-et-exemples).",
    },
    {
      type: "callout",
      tone: "tip",
      title: "Enregistre-les à la une",
      text: "Les stories avec lien enregistrées à la une (« Boutique », « Réserver ») fonctionnent comme un second lien permanent sur ton profil.",
    },
    { type: "h2", text: "Comment obtenir plus de clics depuis Instagram" },
    {
      type: "ul",
      items: [
        "**Un appel à l’action dans la bio** : « 👇 Catalogue et commandes » juste au-dessus du lien.",
        "**Mentionne le lien** dans les Reels et les légendes : « lien en bio ».",
        "**Réordonne selon l’actualité** : lors d’une promo ou d’une sortie, mets-la en première position.",
        "**Regarde les sources** : dans les statistiques Bitlink, tu vois combien de personnes viennent d’Instagram par rapport aux autres réseaux.",
      ],
    },
    { type: "cta", title: "Un seul lien pour toute ta bio Instagram", text: "Crée ta page gratuitement et commence à mesurer ce qui est cliqué." },
  ],
  faqs: [
    { q: "Comment mettre plus d’un lien dans la bio Instagram ?", a: "Va dans Modifier le profil → Liens → Ajouter un lien externe et ajoute jusqu’à 5 liens. Comme la bio n’affiche que le premier, le plus pratique est d’utiliser un lien en bio (comme bitlink.click/tonnom) qui ouvre une page avec tous tes liens." },
    { q: "Comment mettre plusieurs liens dans la bio Instagram gratuitement ?", a: "Crée une page de lien en bio gratuite sur Bitlink, ajoute autant de liens que tu veux et colle son adresse comme premier lien du profil." },
    { q: "Combien de liens peut-on mettre dans la bio Instagram ?", a: "Instagram autorise jusqu’à 5 liens sur le profil, mais seul le premier est affiché dans la bio. C’est pourquoi mieux vaut que le premier soit une page de lien en bio." },
    { q: "Puis-je mettre un lien cliquable dans un Reel ?", a: "Pas dans la légende. Utilise le lien en bio, le sticker en story ou envoie le lien par message privé." },
    { q: "Faut-il un compte professionnel pour mettre un lien ?", a: "Non. Tous les comptes peuvent ajouter un lien au profil et utiliser le sticker lien en story." },
    { q: "Instagram réduit-il la portée à cause du lien en bio ?", a: "Rien ne prouve qu’un lien en bio réduise la portée. C’est une pratique standard chez les créateurs et les marques." },
  ],
  related: ["qu-est-ce-qu-un-lien-en-bio", "vendre-sur-instagram-sans-boutique-en-ligne", "parametres-utm-definition-et-exemples"],
};

export default article;
