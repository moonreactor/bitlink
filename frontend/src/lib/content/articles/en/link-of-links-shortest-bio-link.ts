import type { Article } from "../../types";

const article: Article = {
  lang: "en",
  key: "link-de-links",
  slug: "link-of-links-shortest-bio-link",
  category: "guias",
  title: "Link of links: what it is, and how to get the shortest bio link for Instagram and TikTok",
  seoTitle: "Link of links & the shortest bio link: a 2026 guide",
  description:
    "A “link of links” is one URL that opens a page with all your links. Here's how it works, why a short bio link gets more taps, and how to set one up free.",
  published: "2026-12-03",
  updated: "2026-12-03",
  keywords: [
    "link of links",
    "shortest biolink",
    "shortest bio link",
    "short link in bio",
    "one link for all links",
    "link hub",
    "bio link page",
  ],
  tldr:
    "A **link of links** (also called a link hub or link-in-bio page) is **one short URL that opens a page listing all your links** — store, music, videos, WhatsApp, booking. You paste it into the single link slot on Instagram, TikTok or YouTube. The **shortest bio link** is one with a short domain and your handle right after it, like `bitlink.click/yourname`: easy to say in a video, easy to type, and it fits cleanly in any bio. You can create one free on Bitlink.",
  takeaways: [
    "Link of links = one URL → a page with all your destinations.",
    "Shorter bio links are easier to remember, say out loud and type.",
    "Best format: short domain + your handle (bitlink.click/yourname).",
    "Add a short link per campaign to track where clicks come from.",
  ],
  cover: { src: "/landing/1517841905240-472988babdf9-360x440.webp", alt: "Smiling woman leaning against a blue wall" },
  body: [
    { type: "h2", text: "What is a “link of links”?" },
    {
      type: "p",
      text: "Most social apps give you **one** clickable link on your profile. A link of links solves that: you put a single URL in your bio, and it opens a mobile page with **every link you want to share**, in the order you choose. People also call it a link hub, a bio link, a link-in-bio page or a “linktree” (after one of the first tools to popularize it). For the full background, read [what is a link in bio](/blog/what-is-a-link-in-bio).",
    },
    {
      type: "table",
      head: ["Without a link of links", "With a link of links"],
      rows: [
        ["You swap the bio link every time you post something new", "One permanent link; you update the page behind it"],
        ["Followers only see your latest thing", "Followers see store, music, videos and contact at once"],
        ["No idea which link gets clicked", "Clicks per link, country, device and source"],
      ],
    },
    { type: "h2", text: "Why the shortest bio link wins" },
    {
      type: "ul",
      items: [
        "**You can say it out loud.** On TikTok and Reels you often tell people where to go; `bitlink.click/maya` survives being heard once.",
        "**It's easy to type** when someone sees it on a poster, a slide or a business card.",
        "**It looks clean** in bios with tight character limits and in email signatures.",
        "**It builds recognition**: the same handle everywhere makes you easy to find.",
      ],
    },
    {
      type: "callout",
      tone: "tip",
      title: "What makes a bio link short",
      text: "Two things: a **short domain** and **nothing extra after your name** — no `/u/`, `/p/` or random IDs. `bitlink.click/yourname` is short; `example.com/profile/u/38211/yourname` is not. For the shortest possible link, put a [custom domain](/blog/connect-custom-domain-link-in-bio) like `you.com` on your page.",
    },
    { type: "h2", text: "How to create your link of links (free)" },
    {
      type: "steps",
      name: "How to create a link of links with Bitlink",
      items: [
        { title: "Claim your name", text: "Sign up at [bitlink.click](/register) and pick the handle you use everywhere — your link becomes `bitlink.click/yourname`." },
        { title: "Add your links", text: "Add as many as you want; Bitlink has no caps. Group them into sections and put your main goal first." },
        { title: "Make it yours", text: "Photo, colors, fonts and embeds for YouTube and Spotify." },
        { title: "Paste it in every bio", text: "Instagram, TikTok, YouTube, X, Threads, LinkedIn and your email signature." },
        { title: "Measure", text: "Check which links get clicked and reorder every week." },
      ],
    },
    { type: "h2", text: "Short links inside your link of links" },
    {
      type: "p",
      text: "Your bio link is the front door. For individual campaigns, create a **short link** per post or video (like `bitlink.click/drop-friday`) with UTM fields, so you know exactly which piece of content drove the click. See [how to track clicks on a short link](/blog/how-to-track-clicks-on-a-short-link).",
    },
    { type: "h2", text: "Where to put it" },
    {
      type: "p",
      text: "Paste it into the website field on each profile. On TikTok the option can depend on your account — here's [how to add a link to your TikTok bio](/blog/how-to-add-a-link-in-tiktok-bio). On Instagram you can add up to five profile links, but only the first shows in your bio — see [how to add multiple links on Instagram](/blog/how-to-add-multiple-links-on-instagram).",
    },
    { type: "cta", title: "Get your short bio link", text: "bitlink.click/yourname — unlimited links, analytics and QR codes, free." },
  ],
  faqs: [
    { q: "What is a link of links?", a: "A single URL that opens a page with all your links. You put it in your social media bio so followers can reach every destination from one place." },
    { q: "What is the shortest bio link I can get?", a: "A short domain followed directly by your handle, such as bitlink.click/yourname. For an even shorter one, connect your own short domain to your Bitlink page." },
    { q: "Is a link of links free?", a: "On Bitlink, yes: unlimited links, sections, analytics and QR codes with no paid plans." },
    { q: "Is a link of links the same as a Linktree?", a: "Same idea. Linktree is one brand of link-in-bio tool; Bitlink is a free alternative with short links and analytics included." },
    { q: "Does a link in bio hurt reach on Instagram or TikTok?", a: "There's no evidence that using a link-in-bio page reduces reach; it's standard practice for creators and brands." },
  ],
  related: ["what-is-a-link-in-bio", "how-to-add-a-link-in-tiktok-bio", "free-linktree-alternatives"],
};

export default article;
