import type { Article } from "../../types";

const article: Article = {
  lang: "en",
  key: "vista-previa-link-corto",
  slug: "how-to-check-where-a-short-link-goes",
  category: "guias",
  title: "How to check where a short link goes before you click it",
  seoTitle: "How to check where a short link goes before clicking",
  description: "Short links hide the destination. How to see where one leads before opening it: the + trick on Bitlink, link expanders and warning signs.",
  published: "2026-12-10",
  keywords: [
    "check where a short link goes",
    "expand short url",
    "is this short link safe",
    "preview shortened link",
    "check link before clicking"
  ],
  tldr: "To see where a **Bitlink** short link goes, **add a + to the end** (`bitlink.click/code+`): you get the destination and who shared it, without visiting it. For other shorteners, use a **link expander** or check with the person who sent it. If a link arrives unexpectedly and asks for a password or payment, don't open it.",
  takeaways: [
    "Add + to any Bitlink short link to preview it.",
    "Use a link expander for other shorteners.",
    "Check the domain, not just the page design.",
    "Unexpected link plus urgency is a red flag."
  ],
  cover: {
    src: "/landing/1460925895917-afdab827c52f-360x440.webp",
    alt: "Laptop showing an analytics dashboard with click charts"
  },
  body: [
    {
      type: "h2",
      text: "Preview a Bitlink link with +"
    },
    {
      type: "steps",
      name: "How to preview a Bitlink short link",
      items: [
        {
          title: "Copy the short link",
          text: "For example `bitlink.click/promo`. Don't tap it yet."
        },
        {
          title: "Add + at the end",
          text: "`bitlink.click/promo+`"
        },
        {
          title: "Read the preview",
          text: "You see the destination address, the creation date and who shared it — with a verified badge if that account is verified."
        },
        {
          title: "Continue only if it matches",
          text: "Tap the continue button when the destination is what you expected."
        }
      ]
    },
    {
      type: "h2",
      text: "Other shorteners"
    },
    {
      type: "p",
      text: "Paste the link into a link-expander tool, which follows the redirect for you and shows the final address. You can also check it with Google's Safe Browsing site status tool."
    },
    {
      type: "h2",
      text: "Warning signs"
    },
    {
      type: "ul",
      items: [
        "**Urgency:** “your account will be closed today”.",
        "**Look-alike domains:** an extra letter or a different ending.",
        "**Requests for passwords, codes or payment** right after opening.",
        "**A sender you don't know**, or a friend writing in an unusual way."
      ]
    },
    {
      type: "h2",
      text: "If you share short links"
    },
    {
      type: "p",
      text: "Make them trustworthy: use a readable custom ending, tell people where it leads, and remind them they can add + to check. Bitlink also blocks destinations flagged by Google Safe Browsing."
    },
    {
      type: "cta",
      title: "Short links people can check",
      text: "Free, with custom endings and a built-in preview.",
      href: "/url-shortener",
      label: "Shorten a link"
    }
  ],
  faqs: [
    {
      q: "How can I see where a short link goes without clicking it?",
      a: "On Bitlink add a + to the end of the link. For other shorteners, use a link expander."
    },
    {
      q: "Are short links safe?",
      a: "A short link is as safe as its destination. Preview it, check the domain and don't enter passwords from unexpected links."
    },
    {
      q: "What does the + at the end of a Bitlink link do?",
      a: "It opens a preview with the destination, creation date and who shared it, instead of redirecting."
    }
  ],
  related: [
    "why-do-bitly-links-show-ads",
    "how-to-track-clicks-on-a-short-link",
    "how-to-create-a-bitlink"
  ]
};

export default article;
