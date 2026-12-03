import type { Article } from "../../types";

const article: Article = {
  lang: "en",
  key: "dos-links-en-historia",
  slug: "how-to-add-two-links-to-an-instagram-story",
  category: "guias",
  title: "How to add 2 links to an Instagram story (or more than one link) in 2026",
  seoTitle: "How to add 2 links to an Instagram story (2026)",
  description:
    "Can you put two links in one Instagram story? What the app allows, 3 ways to share multiple links in stories, and the step-by-step for each.",
  published: "2026-12-03",
  updated: "2026-12-03",
  keywords: [
    "how to add 2 links to instagram story",
    "multiple links in instagram story",
    "two link stickers instagram story",
    "more than one link instagram story",
    "instagram link sticker",
  ],
  tldr:
    "On most accounts Instagram **only lets you add one link sticker per story**. To share **2 or more links**, you have three options: **post one story per link** (back to back), **use a single link that opens a page with all your links** (like `bitlink.click/yourname`), or **save the stories to a Highlight** so the links stay pinned on your profile.",
  takeaways: [
    "One link sticker per story is Instagram's default.",
    "Two links? Post two stories in a row, one link each.",
    "More than two? Use a link in bio that holds every destination.",
    "Save them to Highlights so the links don't vanish after 24 h.",
  ],
  cover: { src: "/landing/1554080353-a576cf803bda-900x1100.webp", alt: "Photographer taking a picture with her camera on a city street at night" },
  body: [
    { type: "h2", text: "Can you add 2 links to the same story?" },
    {
      type: "p",
      text: "Usually not. Once you add a **Link** sticker and try to add another, the option disappears from the sticker tray: Instagram limits you to **one link sticker per story**. That can change with updates or vary by account, so try it in your app — but plan for one link per story.",
    },
    {
      type: "table",
      head: ["Method", "How many links", "Best for"],
      rows: [
        ["One story per link", "1 per story, as many stories as you like", "2–3 links in a sequence"],
        ["Link in bio on the sticker", "Unlimited on one page", "Many destinations: shop, WhatsApp, music, booking"],
        ["Highlights", "The links in saved stories", "Keeping links pinned to your profile"],
      ],
    },
    { type: "h2", text: "Method 1: one story per link" },
    {
      type: "steps",
      name: "How to add two links to Instagram stories",
      items: [
        { title: "Create the first story", text: "Take a photo or pick an image, then tap the sticker icon." },
        { title: "Add the Link sticker", text: "Tap **Link**, paste the first URL and optionally customize the sticker text (e.g. “Shop now”)." },
        { title: "Post it", text: "Tap **Your story**." },
        { title: "Repeat for the second link", text: "Create another story with the second URL. Use the same background and add “1/2” and “2/2” so viewers follow the sequence." },
      ],
    },
    { type: "h2", text: "Method 2: one link that opens all your links" },
    {
      type: "p",
      text: "With more than two destinations, put **a link in bio** on the sticker — one page with all your links. Viewers pick where to go and you see clicks per button. On Bitlink it's free with no link limit: `bitlink.click/yourname`. See [how to add multiple links on Instagram](/blog/how-to-add-multiple-links-on-instagram).",
    },
    {
      type: "callout",
      tone: "tip",
      text: "Want to know which story drove the most clicks? Create a [short link](/blog/short-links-utm-device-country-routing) per story with `utm_source=instagram` and `utm_content=story-1`, `story-2`.",
    },
    { type: "h2", text: "Method 3: save them to Highlights" },
    {
      type: "p",
      text: "Stories disappear after 24 hours, and the link sticker goes with them. Save each story to a profile **Highlight** (e.g. “Links” or “Shop”) so both links stay one tap away.",
    },
    { type: "cta", title: "All your links in one", text: "Put bitlink.click/yourname on your sticker and profile. Free, with analytics." },
  ],
  faqs: [
    { q: "Can you put 2 links in one Instagram story?", a: "On most accounts Instagram allows only one link sticker per story. For two links, post two stories in a row or use a link in bio that holds both." },
    { q: "How do I add multiple links to my Instagram story?", a: "Put a link on the sticker that opens a page with all your links, like bitlink.click/yourname, or post one story per link." },
    { q: "Can every account use the link sticker?", a: "Yes. The Link sticker is available to personal and professional accounts with no follower minimum." },
    { q: "How many links can I add to my Instagram bio?", a: "Up to 5 links on your profile, but only the first shows in your bio — so make the first one a link in bio page." },
  ],
  related: ["how-to-add-multiple-links-on-instagram", "what-is-a-link-in-bio", "link-of-links-shortest-bio-link"],
};

export default article;
