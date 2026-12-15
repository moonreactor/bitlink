import type { VerificationType } from "@/lib/verification";
import { EXAMPLES_TEXT, LANDING } from "@/lib/i18n/landing-copy";
import type { SiteLang } from "@/lib/i18n/site";
import type { SocialBrandId } from "@/lib/socialBrands";

/**
 * Self-hosted Unsplash crops in /public/landing, named `{unsplashId}-{w}x{h}.webp`.
 * Adding a new size? Download it with the same name, e.g.
 * images.unsplash.com/photo-{id}?fm=webp&q=70&w={w}&h={h}&fit=crop&crop=faces,center&dpr=2
 */
export function photo(id: string, w: number, h: number) {
  return `/landing/${id}-${w}x${h}.webp`;
}

/**
 * Per-language photo swaps (shared Unsplash id → one that fits that market), so a
 * localized page shows local people, food and places. Every size used for the shared
 * id must also exist in /public/landing for its replacement.
 */
const PHOTO_SWAP: Partial<Record<SiteLang, Record<string, string>>> = {
  id: {
    "1529626455594-4ff0802cfb7e": "1773899337957-098246c21026", // singer avatar
    "1493225457124-a3eb161ffa5f": "1748597603496-a0d58f4d7932", // singer on stage
    "1556157382-97eda2d62296": "1546567850-8a49d669d37a", // chef avatar
    "1504674900247-0877df9cc836": "1680674774705-90b4904b3a7f", // nasi goreng
    "1546069901-ba9599a7e63c": "1696385793103-71f51f6fd3b7", // sate
    "1565958011703-44f9829ba187": "1758250967379-e041e6207190", // es cendol
    "1534528741775-53994a69daeb": "1780396700817-2ec700591808", // photographer avatar
    "1554080353-a576cf803bda": "1537996194471-e657df975ab4", // Pura Ulun Danu Bratan
    "1542038784456-1ea8e935640e": "1518548419970-58e3b4079ab2", // Tanah Lot
    "1525134479668-1bee5c7c6845": "1787154604226-30963004641f", // coach avatar
    "1571019613454-1cb2f99b2d8b": "1787154604266-e29f25f07056", // runner, Jakarta
    "1441986300917-64674bd600d8": "1642473194881-c7425b3789f1", // traditional market
    "1517841905240-472988babdf9": "1562904403-a5106bef8319", // creator
  },
  fr: {
    "1504674900247-0877df9cc836": "1414235077428-338989a2e8c0", // bistro dish
    "1546069901-ba9599a7e63c": "1642112177610-c1ff271857dd", // table of plates
    "1554080353-a576cf803bda": "1614918616986-d88642582e9b", // Paris, Eiffel Tower at sunset
    "1542038784456-1ea8e935640e": "1600759487717-62bbb608106e", // Provence lavender
    "1441986300917-64674bd600d8": "1554486855-60050042cd53", // French market
  },
  tr: {
    "1504674900247-0877df9cc836": "1580069491658-8220b0e8722d", // Turkish breakfast spread
    "1546069901-ba9599a7e63c": "1617806501553-d3a6a3a7b227", // baklava
    "1554080353-a576cf803bda": "1589561454226-796a8aa89b05", // Istanbul, ferry on the Bosphorus
    "1542038784456-1ea8e935640e": "1627933577672-d191b77baa9c", // Cappadocia balloons
    "1441986300917-64674bd600d8": "1589900586776-53db57559c73", // Turkish delight stall
  },
};

/** The `/landing/…webp` path to use in `lang`, swapped for a local photo when there is one. */
export function localPhoto(src: string, lang: SiteLang): string {
  const map = PHOTO_SWAP[lang];
  const id = map && src.match(/^\/landing\/(.+)-\d+x\d+\.webp$/)?.[1];
  return id && map[id] ? src.replace(id, map[id]) : src;
}

/** Applies `localPhoto` to every landing photo path inside plain data. */
export function localizePhotos<T>(data: T, lang: SiteLang): T {
  if (!PHOTO_SWAP[lang]) return data;
  return JSON.parse(JSON.stringify(data).replace(/\/landing\/[^"]+?\.webp/g, (src) => localPhoto(src, lang))) as T;
}

/** Blocks mirror real link types a Bitlink profile can render. */
export type ExampleBlock =
  | { kind: "link"; title: string; thumb?: string; animation?: string }
  | { kind: "header"; title: string }
  | { kind: "youtube"; title: string; thumb: string; duration: string }
  | { kind: "spotify"; title: string; artist: string; cover: string }
  | { kind: "grid"; title: string; items: { title: string; thumb: string }[] }
  | { kind: "product"; title: string; description: string; price: string; thumb: string }
  | { kind: "tip"; label: string }
  | { kind: "email"; prompt: string; cta?: string; placeholder?: string };

export type ExampleProfile = {
  id: string;
  name: string;
  handle: string;
  role: string;
  /** Short label for tabs */
  tag: string;
  bio: string;
  verified?: boolean;
  /** Kind of verified account: sets the badge color, as on real profiles. */
  verificationType?: VerificationType;
  /** Accessible label for the verified badge (localised). */
  verifiedLabel?: string;
  avatar: string;
  cover: string;
  /** Optional custom domain to show off that feature */
  domain?: string;
  socials: SocialBrandId[];
  theme: {
    bg: string;
    bgImage?: string;
    text: string;
    button: string;
    buttonText: string;
    style: "pill" | "rounded" | "square";
  };
  stat: string;
  blocks: ExampleBlock[];
};

export const EXAMPLES: ExampleProfile[] = [
  {
    id: "music",
    name: "Lucía Ríos",
    handle: "luciarios",
    tag: "Music",
    role: "Singer-songwriter",
    bio: "New single “Marea” out now 🌊 Tour 2026",
    verified: true,
    verificationType: "public_figure",
    avatar: photo("1529626455594-4ff0802cfb7e", 160, 160),
    cover: photo("1493225457124-a3eb161ffa5f", 900, 1100),
    socials: ["instagram", "tiktok", "spotify", "youtube"],
    theme: {
      bg: "#1b1030",
      bgImage: photo("1459749411175-04bf5292ceea", 500, 900),
      text: "#ffffff",
      button: "rgba(255,255,255,0.14)",
      buttonText: "#ffffff",
      style: "pill",
    },
    stat: "+2.4k plays this week",
    blocks: [
      { kind: "spotify", title: "Marea", artist: "Lucía Ríos", cover: photo("1511379938547-c1f69419868d", 120, 120) },
      { kind: "link", title: "Tour tickets — Buenos Aires", thumb: photo("1459749411175-04bf5292ceea", 80, 80), animation: "glow" },
      { kind: "product", title: "Acoustic sessions EP", description: "Digital download · 5 tracks", price: "$8", thumb: photo("1511671782779-c97d3d27a1d4", 120, 120) },
      { kind: "tip", label: "Buy me a coffee ☕" },
    ],
  },
  {
    id: "chef",
    name: "Tomás Herrera",
    handle: "cocinacontomas",
    tag: "Food",
    role: "Chef & recipe creator",
    bio: "Easy weeknight recipes · Private dinners in CDMX",
    avatar: photo("1556157382-97eda2d62296", 160, 160),
    cover: photo("1504674900247-0877df9cc836", 900, 1100),
    socials: ["instagram", "youtube", "tiktok", "whatsapp"],
    theme: {
      bg: "#fff4e6",
      text: "#3b1d0a",
      button: "#3b1d0a",
      buttonText: "#fff4e6",
      style: "rounded",
    },
    stat: "38 dinner bookings",
    blocks: [
      { kind: "youtube", title: "15-min chicken tinga", thumb: photo("1504674900247-0877df9cc836", 400, 225), duration: "12:48" },
      {
        kind: "grid",
        title: "Recipes",
        items: [
          { title: "Poke bowl", thumb: photo("1546069901-ba9599a7e63c", 200, 200) },
          { title: "Berry cake", thumb: photo("1565958011703-44f9829ba187", 200, 200) },
        ],
      },
      { kind: "product", title: "Weeknight cookbook", description: "PDF · 60 recipes", price: "$12", thumb: photo("1546069901-ba9599a7e63c", 120, 120) },
      { kind: "link", title: "Book a private dinner", animation: "pulse" },
    ],
  },
  {
    id: "photo",
    name: "Sofía Vidal",
    handle: "sofiavidal",
    tag: "Photography",
    role: "Travel photographer",
    bio: "Shooting light in faraway places 📷",
    verified: true,
    verificationType: "creator",
    avatar: photo("1534528741775-53994a69daeb", 160, 160),
    cover: photo("1554080353-a576cf803bda", 900, 1100),
    domain: "links.sofiavidal.com",
    socials: ["instagram", "behance", "pinterest", "mail"],
    theme: {
      bg: "#f3f1ec",
      text: "#1f1f1f",
      button: "#ffffff",
      buttonText: "#1f1f1f",
      style: "square",
    },
    stat: "312 new subscribers",
    blocks: [
      {
        kind: "grid",
        title: "Portfolio",
        items: [
          { title: "Forest", thumb: photo("1542038784456-1ea8e935640e", 200, 200) },
          { title: "Gear", thumb: photo("1502920917128-1aa500764cbd", 200, 200) },
        ],
      },
      { kind: "product", title: "Lightroom presets", description: "12 film looks · instant download", price: "$15", thumb: photo("1542038784456-1ea8e935640e", 120, 120) },
      { kind: "link", title: "Book a session", thumb: photo("1502920917128-1aa500764cbd", 80, 80) },
      { kind: "email", prompt: "Monthly photo letter" },
    ],
  },
  {
    id: "fitness",
    name: "Valentina Cruz",
    handle: "valefit",
    tag: "Fitness",
    role: "Strength coach",
    bio: "Stronger in 20 min a day. Online coaching 🇨🇱",
    avatar: photo("1525134479668-1bee5c7c6845", 160, 160),
    cover: photo("1571019613454-1cb2f99b2d8b", 900, 1100),
    socials: ["instagram", "tiktok", "youtube", "whatsapp"],
    theme: {
      bg: "#0d2b1d",
      text: "#eafff3",
      button: "#c6f432",
      buttonText: "#0d2b1d",
      style: "pill",
    },
    stat: "$1,240 in sales",
    blocks: [
      { kind: "product", title: "12-week program", description: "Workouts + meal guide", price: "$39", thumb: photo("1517836357463-d25dfeac3438", 120, 120) },
      { kind: "link", title: "1:1 coaching — apply", animation: "bounce" },
      { kind: "youtube", title: "Full-body 20 min", thumb: photo("1517836357463-d25dfeac3438", 400, 225), duration: "21:05" },
      { kind: "link", title: "WhatsApp me", thumb: photo("1571019613454-1cb2f99b2d8b", 80, 80) },
    ],
  },
];

const CACHE = new Map<SiteLang, ExampleProfile[]>();

/** Example profiles with their copy translated and, where a market has them, local photos. */
export function getExamples(lang: SiteLang): ExampleProfile[] {
  const hit = CACHE.get(lang);
  if (hit) return hit;
  const verifiedLabel = LANDING[lang].common.verified;
  const overlay = lang === "en" ? undefined : EXAMPLES_TEXT[lang];
  const out = EXAMPLES.map((ex) => {
    const o = overlay?.[ex.id];
    if (!o) return { ...ex, verifiedLabel };
    return {
      ...ex,
      verifiedLabel,
      name: o.name ?? ex.name,
      handle: o.handle ?? ex.handle,
      domain: o.domain ?? ex.domain,
      tag: o.tag,
      role: o.role,
      bio: o.bio,
      stat: o.stat,
      blocks: ex.blocks.map((block, i) => {
        const { itemTitles, ...text } = o.blocks[i] ?? {};
        const merged = { ...block, ...text } as ExampleBlock;
        if (merged.kind === "grid" && itemTitles) {
          merged.items = merged.items.map((item, j) => ({ ...item, title: itemTitles[j] ?? item.title }));
        }
        return merged;
      }),
    } satisfies ExampleProfile;
  });
  const localized = localizePhotos(out, lang);
  CACHE.set(lang, localized);
  return localized;
}

/** Smaller tiles for the scrolling showcase strip. */
export const SHOWCASE = [
  { label: "Musicians", img: photo("1493225457124-a3eb161ffa5f", 360, 440), shape: "rounded-full" },
  { label: "Chefs", img: photo("1504674900247-0877df9cc836", 360, 440), shape: "rounded-[2rem]" },
  { label: "Photographers", img: photo("1554080353-a576cf803bda", 360, 440), shape: "rounded-t-full rounded-b-[2rem]" },
  { label: "Coaches", img: photo("1571019613454-1cb2f99b2d8b", 360, 440), shape: "rounded-[2rem]" },
  { label: "Shops", img: photo("1441986300917-64674bd600d8", 360, 440), shape: "rounded-full" },
  { label: "DJs", img: photo("1470225620780-dba8ba36b745", 360, 440), shape: "rounded-b-full rounded-t-[2rem]" },
  { label: "Podcasters", img: photo("1516280440614-37939bbacd81", 360, 440), shape: "rounded-[2rem]" },
  { label: "Fashion", img: photo("1490481651871-ab68de25d43d", 360, 440), shape: "rounded-full" },
  { label: "Creators", img: photo("1517841905240-472988babdf9", 360, 440), shape: "rounded-t-full rounded-b-[2rem]" },
  { label: "Startups", img: photo("1460925895917-afdab827c52f", 360, 440), shape: "rounded-[2rem]" },
];
