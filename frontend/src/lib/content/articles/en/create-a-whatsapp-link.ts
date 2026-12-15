import type { Article } from "../../types";

const article: Article = {
  lang: "en",
  key: "link-whatsapp",
  slug: "create-a-whatsapp-link",
  category: "guias",
  title: "How to create a WhatsApp link with a pre-filled message (wa.me)",
  seoTitle: "How to create a WhatsApp link with a message (wa.me)",
  description: "Build a click-to-chat link with wa.me: number format, URL-encoded message, QR code and how to count the taps.",
  published: "2026-12-15",
  keywords: [
    "whatsapp link",
    "wa.me link",
    "click to chat",
    "whatsapp link with message",
    "create whatsapp link"
  ],
  tldr: "A WhatsApp link is `https://wa.me/` plus the **full number in international format** (no zeros, brackets or dashes). Add `?text=` and a **URL-encoded** message to pre-fill the chat. Use our [free generator](/whatsapp-link-generator) and shorten the result with Bitlink to count taps.",
  takeaways: [
    "Format: https://wa.me/ + country code + number.",
    "Message: add ?text= and encode spaces as %20.",
    "Without a number (wa.me/?text=) the person picks the contact.",
    "Shorten it to count how many people tap."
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
      text: "The format"
    },
    {
      type: "table",
      head: [
        "Goal",
        "Link"
      ],
      rows: [
        [
          "Chat with your number",
          "https://wa.me/1XXXXXXXXXX"
        ],
        [
          "Chat with a ready message",
          "https://wa.me/1XXXXXXXXXX?text=Hi%20there"
        ],
        [
          "Share a message (pick the contact)",
          "https://wa.me/?text=Check%20this%20out"
        ]
      ]
    },
    {
      type: "p",
      text: "The number is written in international format, without zeros, brackets or dashes: `https://wa.me/1XXXXXXXXXX`, not `https://wa.me/+001-(XXX)XXXXXXX`."
    },
    {
      type: "h2",
      text: "Step by step"
    },
    {
      type: "steps",
      name: "How to create a WhatsApp link",
      items: [
        {
          title: "Write the number",
          text: "Country code plus number, digits only."
        },
        {
          title: "Write the message",
          text: "Keep it short and specific, such as the product people are asking about."
        },
        {
          title: "Encode it",
          text: "Spaces become %20. The [WhatsApp link generator](/whatsapp-link-generator) does it for you."
        },
        {
          title: "Test it",
          text: "Open the link on your phone and on WhatsApp Web before sharing."
        },
        {
          title: "Shorten and measure",
          text: "Paste it into the [Bitlink shortener](/url-shortener) to see how many people tap."
        }
      ]
    },
    {
      type: "h2",
      text: "Where to use it"
    },
    {
      type: "ul",
      items: [
        "Instagram, TikTok or YouTube bio, as a button in your [Bitlink page](/link-in-bio).",
        "A QR code on a flyer, window or menu.",
        "Email signatures and website buttons.",
        "A post or flyer, with a different link per channel."
      ]
    },
    {
      type: "callout",
      tone: "tip",
      text: "Create one link per place (flyer, bio, ad) and shorten each. The stats then tell you which one brings conversations."
    },
    {
      type: "cta",
      title: "Make your WhatsApp link",
      text: "Free, no account.",
      href: "/whatsapp-link-generator",
      label: "Open the generator"
    }
  ],
  faqs: [
    {
      q: "What is a wa.me link?",
      a: "A click-to-chat link: when someone taps it, a chat with that number opens, even if they don't have it saved."
    },
    {
      q: "Do I need WhatsApp Business?",
      a: "No. According to WhatsApp's help center, click to chat works with any WhatsApp number."
    },
    {
      q: "How do I add a message?",
      a: "Add ?text= and the URL-encoded message after the number."
    }
  ],
  related: [
    "whatsapp-business-link-in-bio",
    "track-clicks-from-whatsapp",
    "how-to-create-a-bitlink"
  ]
};

export default article;
