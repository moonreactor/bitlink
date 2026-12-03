import type { Article } from "../../types";

const article: Article = {
  lang: "en",
  key: "bitly-gratis",
  slug: "is-bitly-free",
  category: "comparativas",
  title: "Is Bitly free? What the free plan includes in 2026, how to make a custom link, and a free alternative",
  seoTitle: "Is Bitly free? Free plan limits explained (2026)",
  description:
    "Bitly has a free plan, but it's capped: 5 short links, 2 QR codes and 3 custom back-halves a month. How to shorten and customize a Bitly link, plus a free alternative.",
  published: "2026-12-03",
  updated: "2026-12-03",
  keywords: [
    "is bitly free",
    "bitly free plan",
    "bitly free plan limits",
    "bitly pricing",
    "bitly pricing plans",
    "bitly plans",
    "custom link bitly",
    "bitly custom back-half",
    "bitlink shortener",
    "free bitly alternative",
    "free link shortener",
  ],
  tldr:
    "**Yes, Bitly has a free plan — but it's small.** Per Bitly's pricing page, **Bitly Free allows 5 short links, 2 QR codes and 3 custom back-halves per month**, with no click history and no UTM builder; paid plans start at **Core, $10/month billed annually**. If you need more, **Bitlink** (bitlink.click — an independent shortener, not Bitly) shortens links **for free with no monthly caps and no sign-up**, and gives you unlimited custom links with a free account.",
  takeaways: [
    "Bitly Free: 5 links, 2 QR codes and 3 custom back-halves per month.",
    "Bitly requires an account to shorten; the cheapest paid plan is $10/month (annual).",
    "A custom link (custom back-half) replaces the random code with a readable word.",
    "Bitlink is a free shortener with no quotas — and it is not affiliated with Bitly.",
  ],
  cover: { src: "/landing/1460925895917-afdab827c52f-360x440.webp", alt: "Laptop showing an analytics dashboard with click charts" },
  body: [
    {
      type: "callout",
      tone: "note",
      title: "Disclosure",
      text: "We're Bitlink, an independent URL shortener — **not Bitly**, and not affiliated with it. Bitly figures come from its pricing page (bitly.com/pages/pricing), checked on November 12, 2026. Plans change, so double-check before you pay.",
    },
    { type: "h2", text: "Is Bitly free? The short answer" },
    {
      type: "p",
      text: "Bitly offers a **free tier sized for trying the product**, not for running campaigns. Each month you get a fixed number of links and QR codes; once you hit the cap, you wait for next month or upgrade.",
    },
    {
      type: "table",
      caption: "Bitly's free plan per its pricing page (checked 2026-11-12)",
      head: ["What Bitly Free includes", "Limit"],
      rows: [
        ["Short links", "5 per month"],
        ["QR codes", "2 per month"],
        ["Custom back-halves", "3 per month"],
        ["Click data history", "Not included"],
        ["UTM builder", "Not included"],
        ["Custom domain / branded links", "Not included (from Growth)"],
        ["Next plan up", "Core: $10/month billed annually"],
      ],
    },
    { type: "h2", text: "How to shorten a link with Bitly" },
    {
      type: "steps",
      name: "How to shorten a link with Bitly",
      items: [
        { title: "Create an account", text: "Go to bitly.com and sign up. Bitly currently asks for an account to create short links." },
        { title: "Create new → Link", text: "In the dashboard, click **Create new** and pick **Link**." },
        { title: "Paste the long URL", text: "Paste the destination you want to shorten." },
        { title: "Customize the back-half (optional)", text: "Replace the random code with a word, e.g. `bit.ly/spring-sale`. On the free plan this uses one of your 3 monthly customizations." },
        { title: "Create and copy", text: "Click **Create** and copy your `bit.ly` link." },
      ],
    },
    { type: "h2", text: "Custom link on Bitly: what it is and the catch" },
    {
      type: "p",
      text: "A **custom link** is a short link with a readable ending — `bit.ly/free-course` instead of `bit.ly/3xK9pQa`. Bitly calls that ending the **custom back-half**. You can set it when you create the link or edit it later from the link's details. The catch is the quota: **3 per month on Free**, and short links on your own domain only come with higher paid tiers.",
    },
    {
      type: "p",
      text: "On Bitlink, custom back-halves have no quota: with a free account you pick any ending from 2 to 40 characters, like `bitlink.click/free-course`, and you can change the destination later.",
    },
    { type: "h2", text: "Bitly pricing 2026: every plan at a glance" },
    {
      type: "table",
      caption: "Source: bitly.com/pages/pricing, checked 2026-11-12 (prices are the annual-billing rates shown there)",
      head: ["", "Free", "Core", "Growth", "Premium"],
      rows: [
        ["Price", "$0", "$10/month", "$29/month", "$199/month"],
        ["Short links per month", "5", "100", "500", "3,000"],
        ["QR codes per month", "2", "5", "10", "200"],
        ["Custom back-halves per month", "3", "100", "500", "3,000"],
        ["Click data history", "None", "30 days", "4 months", "1 year"],
        ["Branded links / custom domain", "No", "No", "Yes", "Yes"],
      ],
    },
    {
      type: "p",
      text: "Bitlink, by comparison, has a single plan: free, with no monthly quotas.",
    },
    { type: "h2", text: "Bitly, “a bitlink” and Bitlink: the names explained" },
    {
      type: "ul",
      items: [
        "**Bitly** (bit.ly) is the link shortener from the company Bitly. “Bilty” is a common misspelling.",
        "**A bitlink** (lowercase) is what Bitly calls each short link created on bit.ly.",
        "**Bitlink** (bitlink.click) is a separate, independent product: a free URL shortener — the *Bitlink shortener* — plus a link-in-bio page. See [What is Bitlink?](/about).",
      ],
    },
    { type: "h2", text: "A free alternative with no monthly limits" },
    {
      type: "table",
      head: ["", "Bitly Free", "Bitlink (free)"],
      rows: [
        ["Shorten without an account", "No", "Yes"],
        ["Short links per month", "5", "Unlimited"],
        ["Custom back-halves", "3 / month", "Unlimited (free account)"],
        ["QR codes", "2 / month", "Unlimited, PNG and SVG"],
        ["Click analytics", "No history", "Clicks by day, country, device and source"],
        ["UTMs and country/device routing", "No", "Yes"],
        ["Price", "$0", "$0 — there are no paid plans"],
      ],
    },
    {
      type: "p",
      text: "For the full breakdown, read [Bitlink vs Bitly](/blog/bitlink-vs-bitly) and [free Bitly alternatives](/blog/bitly-free-alternatives).",
    },
    {
      type: "cta",
      title: "Shorten a link for free",
      text: "No sign-up and no quotas. Create a free account for custom links and click stats.",
      href: "/url-shortener",
      label: "Open the shortener",
    },
  ],
  faqs: [
    { q: "Is Bitly free?", a: "Bitly has a free plan with monthly caps: per its pricing page, 5 short links, 2 QR codes and 3 custom back-halves per month, with no click history. Paid plans start at $10/month billed annually." },
    { q: "How many links can I shorten for free on Bitly?", a: "Five short links per month on Bitly Free, according to Bitly's pricing page as checked in November 2026." },
    { q: "Can I use Bitly without an account?", a: "Bitly currently asks you to sign up to create short links. If you want to shorten a link with no account, Bitlink's free shortener at bitlink.click/url-shortener works without signing up." },
    { q: "How do I make a custom link on Bitly?", a: "When creating the link, edit the back-half (the part after bit.ly/) and type a word. The free plan allows 3 customizations per month." },
    { q: "What is the Bitlink shortener?", a: "The Bitlink shortener at bitlink.click/url-shortener is a free, independent URL shortener with unlimited short links, custom back-halves, QR codes and click analytics. It is not part of Bitly." },
    { q: "Is there a completely free alternative to Bitly?", a: "Yes. Bitlink is free with no paid plans and no monthly limits on short links, custom links or QR codes." },
  ],
  related: ["bitlink-vs-bitly", "bitly-free-alternatives", "free-url-shortener-no-limits"],
};

export default article;
