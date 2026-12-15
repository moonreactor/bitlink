import type { Article } from "../../types";

const article: Article = {
  lang: "en",
  key: "medir-whatsapp",
  slug: "track-clicks-from-whatsapp",
  category: "guias",
  title: "How to know how many people click your links on WhatsApp",
  seoTitle: "Track clicks from WhatsApp (add ?src=whatsapp)",
  description: "WhatsApp sends no referrer, so clicks look direct. Tag links with ?src=whatsapp and see them as “whatsapp” in your Bitlink stats.",
  published: "2026-12-15",
  keywords: [
    "track whatsapp clicks",
    "whatsapp link analytics",
    "whatsapp utm",
    "count whatsapp link clicks"
  ],
  tldr: "Visits that come from WhatsApp usually show up as **direct** because the app sends no referrer. Add **`?src=whatsapp`** to your Bitlink address, or use the **WhatsApp button** in the dashboard, and your stats label those visits **“whatsapp”**. Works for your page, its links and short links.",
  takeaways: [
    "Add ?src=whatsapp to the link you share.",
    "Use different tags for each place: src=grupo-ventas, src=estado.",
    "Tags are lowercase letters, numbers, - and _, up to 24 characters.",
    "Check the Sources breakdown in your stats."
  ],
  cover: {
    src: "/landing/1517841905240-472988babdf9-360x440.webp",
    alt: "Person holding a phone"
  },
  body: [
    {
      type: "callout",
      tone: "note",
      text: "Bitlink isn't affiliated with WhatsApp or Meta. WhatsApp details come from its [Help Center](https://faq.whatsapp.com/), checked on December 15, 2026; menus can change with app updates."
    },
    {
      type: "h2",
      text: "The problem"
    },
    {
      type: "p",
      text: "When someone taps a link inside WhatsApp, the app doesn't tell the website where the visit came from. Analytics show it as direct traffic, mixed with people who typed the address."
    },
    {
      type: "h2",
      text: "The fix: a tag on the link"
    },
    {
      type: "p",
      text: "Add `?src=` and a short word. Examples: `bitlink.click/yourname?src=whatsapp`, `bitlink.click/promo?src=group-sales`. Bitlink records that word as the source."
    },
    {
      type: "table",
      head: [
        "Where you share",
        "Link example"
      ],
      rows: [
        [
          "Business profile",
          "bitlink.click/yourname?src=profile"
        ],
        [
          "Customer group",
          "bitlink.click/yourname?src=group-clients"
        ],
        [
          "Broadcast or chat",
          "bitlink.click/promo?src=chats"
        ],
        [
          "Dashboard WhatsApp button",
          "Adds ?src=whatsapp for you"
        ]
      ]
    },
    {
      type: "steps",
      name: "How to measure WhatsApp",
      items: [
        {
          title: "Create the link",
          text: "Your page or a [short link](/url-shortener) per campaign."
        },
        {
          title: "Add the tag",
          text: "`?src=` plus a word, or use the WhatsApp button in the dashboard."
        },
        {
          title: "Share it",
          text: "Paste it in the chat, group or Business profile."
        },
        {
          title: "Read the stats",
          text: "Open the dashboard and look at the sources (referrers) breakdown."
        }
      ]
    },
    {
      type: "callout",
      tone: "note",
      text: "The tag works for visits to your Bitlink page, clicks on its links and short links. The destination of a short link doesn't receive the tag. For UTM parameters in Google Analytics, use the [UTM builder](/utm-builder)."
    },
    {
      type: "cta",
      title: "See your sources",
      text: "Free stats, no plans.",
      href: "/solutions/whatsapp",
      label: "Bitlink for WhatsApp"
    }
  ],
  faqs: [
    {
      q: "Why do WhatsApp clicks show as direct?",
      a: "The app doesn't send a referrer, so the site can't tell where the visit came from."
    },
    {
      q: "Can I use any word?",
      a: "Lowercase letters, numbers, hyphens and underscores, up to 24 characters."
    },
    {
      q: "Does it work with Google Analytics?",
      a: "For Google Analytics use UTM parameters. The ?src= tag is for your Bitlink stats."
    }
  ],
  related: [
    "create-a-whatsapp-link",
    "pin-several-links-in-a-whatsapp-group",
    "link-in-bio-analytics"
  ]
};

export default article;
