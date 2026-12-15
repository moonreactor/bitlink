import type { Article } from "../../types";

const article: Article = {
  lang: "fr",
  key: "menu-qr-para-restaurantes",
  slug: "menu-qr-code-restaurant",
  category: "casos-de-uso",
  title: "Menu QR code pour restaurants, bistrots et cafés : le créer gratuitement et le mettre à jour sans réimprimer",
  seoTitle: "Menu QR code pour restaurant : le créer gratuitement",
  description:
    "Comment créer un menu QR code pour ton restaurant, bistrot ou café : carte, réservation, livraison et WhatsApp sur une seule page, avec un QR code modifiable.",
  published: "2026-12-15",
  keywords: ["menu qr code", "carte digitale restaurant", "qr code menu gratuit", "menu qr restaurant", "qr code café", "qr code modifiable"],
  tldr:
    "Pour un **menu QR code** sans réimpression : crée une page avec ta **carte**, la **réservation**, la **livraison** et **WhatsApp**, puis génère un **QR code dynamique** qui pointe vers cette page ou vers un lien court. Quand un prix ou le plat du jour change, tu modifies juste la destination et le QR code posé sur les tables continue de fonctionner.",
  takeaways: [
    "La carte sur une page légère, pas dans un PDF lourd.",
    "Un QR code par emplacement (table, caisse, vitrine) pour pouvoir mesurer.",
    "Ajoute réservation, livraison, avis et Wi-Fi.",
    "Un QR code très contrasté, avec un texte qui explique à quoi il sert.",
  ],
  cover: { src: "/landing/1414235077428-338989a2e8c0-900x1100.webp", alt: "Un plat dressé dans une assiette sur la table d’un bistrot" },
  body: [
    { type: "h2", text: "Ce que contient la page de ton menu" },
    {
      type: "ul",
      items: [
        "**La carte** avec photos et prix : en collection en grille ou en lien vers ta carte.",
        "**Le menu ou la promo du jour** tout en haut.",
        "**La réservation** : un lien vers ton système de réservation ou vers WhatsApp avec un message prérempli.",
        "**La livraison et la vente à emporter** : liens vers Uber Eats, Deliveroo ou ton propre système de commande.",
        "**La localisation et les horaires** : un lien vers Google Maps.",
        "**Les avis** : un lien pour laisser un avis sur Google.",
        "**Le Wi-Fi et les réseaux** : Instagram et, si tu veux, le mot de passe du Wi-Fi dans la bio.",
      ],
    },
    { type: "h2", text: "Pas à pas" },
    {
      type: "steps",
      name: "Comment créer un menu QR code pour un restaurant",
      items: [
        { title: "Crée la page", text: "Inscris-toi sur [Bitlink](/register) avec le nom de ton établissement, par exemple `bitlink.click/lebistrotdumarche`." },
        { title: "Remplis la carte", text: "Utilise une collection en grille avec photo et nom pour chaque section (entrées, plats, desserts, boissons), ou renvoie vers ta carte." },
        { title: "Ajoute réservation et livraison", text: "WhatsApp, système de réservation et applis de livraison, sous forme de boutons." },
        { title: "Crée un lien court par emplacement", text: "`/bistrot-table`, `/bistrot-caisse`, `/bistrot-vitrine`, tous pointant vers ta page." },
        { title: "Télécharge le QR code en SVG", text: "Le SVG est fait pour l’impression : la qualité ne baisse pas sur un autocollant, de l’acrylique ou du vinyle." },
        { title: "Imprime avec un texte clair", text: "« Scanne pour voir la carte » à côté du code." },
      ],
    },
    {
      type: "callout",
      tone: "tip",
      title: "Menu du midi et menu du soir",
      text: "Avec un lien court modifiable, tu peux utiliser le même QR code pour le menu du midi ou du soir en changeant la destination, ou programmer un lien qui n’apparaît qu’à certaines heures.",
    },
    { type: "h2", text: "Concevoir le QR code pour les tables" },
    {
      type: "table",
      head: ["Support", "Recommandation"],
      rows: [
        ["Autocollant sur la table", "Au moins 3 × 3 cm, plastifié pour résister au nettoyage"],
        ["Acrylique ou chevalet", "QR code grand, petit logo, texte qui explique son usage"],
        ["Vitrine", "Grand QR code à hauteur d’yeux pour consulter la carte quand l’établissement est fermé"],
        ["Ticket ou emballage", "Un QR code vers ton avis ou ton Instagram, pour fidéliser"],
      ],
    },
    { type: "h2", text: "Ce que tu mesures" },
    {
      type: "p",
      text: "Chaque scan compte comme un clic sur le lien court : tu vois combien de scans par jour, depuis quel emplacement et sur quel type d’appareil. Si la vitrine est beaucoup scannée en dehors des horaires d’ouverture, mets le bouton de commande en ligne tout en haut. En savoir plus sur le [QR code modifiable](/fr/generateur-de-qr-code).",
    },
    { type: "cta", title: "Ton menu QR code, gratuit", text: "Carte, réservation et livraison sur une seule page, avec un QR code modifiable.", href: "/fr/solutions/restaurants", label: "Bitlink pour les restaurants" },
  ],
  faqs: [
    { q: "PDF ou page pour un menu QR code ?", a: "Une page : elle s’ouvre plus vite sur mobile, se lit mieux et se met à jour sans créer un nouveau fichier." },
    { q: "Faut-il réimprimer le QR code si les prix changent ?", a: "Non, si le QR code pointe vers un lien court ou ta page Bitlink. Tu mets à jour le contenu et le QR code reste le même." },
    { q: "Puis-je savoir combien de personnes scannent le QR code ?", a: "Oui. Chaque scan compte comme un clic sur le lien court, avec la date, le pays et l’appareil." },
    { q: "Est-ce payant ?", a: "Non. La page, les liens courts et le QR code sont gratuits sur Bitlink." },
  ],
  related: ["qu-est-ce-qu-un-lien-en-bio", "creer-un-lien-whatsapp", "parametres-utm-definition-et-exemples"],
};

export default article;
