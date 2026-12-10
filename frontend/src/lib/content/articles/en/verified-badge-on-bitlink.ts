import type { Article } from "../../types";

const article: Article = {
  lang: "en",
  key: "insignia-verificado",
  slug: "verified-badge-on-bitlink",
  category: "novedades",
  title: "Bitlink verified badge: how to get it for free and what it protects",
  seoTitle: "Bitlink verified badge: free verification for your link in bio",
  description: "Bitlink verification is free: requirements, how the review works, and how verified accounts are protected from look-alike usernames.",
  published: "2026-12-10",
  keywords: [
    "verified link in bio",
    "bitlink verified badge",
    "how to get verified link in bio",
    "free verification badge",
    "impersonation protection"
  ],
  tldr: "Bitlink has a **free verified badge** for creators, public figures, brands and organizations. To request it you need a profile photo, a bio, at least one social profile icon, an account **at least 7 days old** and no policy flags. **The Bitlink team reviews every request by hand**; verification can't be bought.",
  takeaways: [
    "Free, and reviewed by the team.",
    "Four kinds: creator, public figure, brand, organization.",
    "A proof code in your social bio, website or DNS shows you control it.",
    "Verified names are protected against look-alike accounts."
  ],
  cover: {
    src: "/landing/1517841905240-472988babdf9-360x440.webp",
    alt: "Smiling woman leaning against a blue wall"
  },
  body: [
    {
      type: "h2",
      text: "What the badge means"
    },
    {
      type: "p",
      text: "The badge tells visitors that the Bitlink team reviewed the account and confirmed it belongs to who it says it does. It appears on your profile, on the preview page of your short links and on your QR codes, in a color that matches the account type."
    },
    {
      type: "h2",
      text: "Requirements"
    },
    {
      type: "table",
      head: [
        "Requirement",
        "Needed?"
      ],
      rows: [
        [
          "Profile photo",
          "Yes"
        ],
        [
          "Bio",
          "Yes"
        ],
        [
          "At least one social profile icon",
          "Yes"
        ],
        [
          "Account at least 7 days old",
          "Yes"
        ],
        [
          "No policy flags",
          "Yes"
        ],
        [
          "Verified custom domain",
          "Optional, helps your case"
        ]
      ]
    },
    {
      type: "h2",
      text: "How to request it"
    },
    {
      type: "steps",
      name: "How to request the Bitlink verified badge",
      items: [
        {
          title: "Complete your profile",
          text: "Photo, bio and your social icons."
        },
        {
          title: "Open verification",
          text: "Dashboard → Settings → Verification."
        },
        {
          title: "Add your proof code",
          text: "Put the code shown there in your social bio, your website or a DNS TXT record of your domain."
        },
        {
          title: "Send the request",
          text: "Choose your account type and add the links that prove who you are."
        },
        {
          title: "Wait for the review",
          text: "A person reviews it. If it's rejected you can try again after 14 days."
        }
      ]
    },
    {
      type: "h2",
      text: "Protection against impersonators"
    },
    {
      type: "p",
      text: "Once verified, usernames that look like yours — with `real`, `official`, extra underscores or digits that imitate letters — are blocked or flagged. Brands, organizations and public figures also get their display name protected."
    },
    {
      type: "cta",
      title: "Claim your name",
      text: "Create your free Bitlink and request the badge after 7 days."
    }
  ],
  faqs: [
    {
      q: "Is the Bitlink verified badge free?",
      a: "Yes. It costs nothing and can't be bought."
    },
    {
      q: "How long before I can request verification?",
      a: "Your account must be at least 7 days old and have a photo, a bio and a social profile icon."
    },
    {
      q: "What if my request is rejected?",
      a: "You can send a new one 14 days later."
    }
  ],
  related: [
    "what-is-a-link-in-bio",
    "introducing-bitlink",
    "how-to-check-where-a-short-link-goes"
  ]
};

export default article;
