import type { Article } from "../../types";

const article: Article = {
  lang: "en",
  key: "smart-link-musica",
  slug: "free-music-smart-link",
  category: "guias",
  title: "Free music smart link: one link to your song on every platform, with a preview",
  seoTitle: "Free music smart link for every streaming platform",
  description:
    "Create a free smart link for your song or album: Spotify, Apple Music, YouTube Music and Deezer on one card, with a 30-second preview and clicks per platform.",
  published: "2026-12-07",
  keywords: [
    "music smart link",
    "free smart link",
    "song link for all platforms",
    "hyperfollow alternative",
    "music release link",
    "free linkfire alternative",
    "spotify apple music link",
    "music player in link in bio",
  ],
  tldr:
    "A **music smart link** is one link that opens your song or album in whatever app each fan uses: Spotify, Apple Music, YouTube Music, Deezer and more. On Bitlink you make one **for free** by pasting your Spotify (or any store) link into your link in bio: you get a card with the artwork, a **30-second preview** fans can play without leaving the page, and a button for each platform. You also see **how many clicks each platform gets**.",
  takeaways: [
    "Paste a Spotify, Apple Music, YouTube Music, Deezer, TIDAL or SoundCloud link.",
    "Bitlink finds the same song on the other platforms and builds the card.",
    "30-second preview with play/pause right on your page.",
    "Clicks per platform: know where your audience listens.",
    "Free, with no limit on releases.",
  ],
  cover: { src: "/landing/1516280440614-37939bbacd81-600x300.webp", alt: "Microphone on a stand with warm stage light behind it" },
  body: [
    { type: "h2", text: "What is a music smart link?" },
    {
      type: "p",
      text: "When you release a song, your audience is split: some use Spotify, others Apple Music, YouTube Music or Deezer. Share only the Spotify link and everyone else has to search for the track by hand, and many won't. A **smart link** (also called a *release link*, *fanlink* or *pre-save link*) fixes that with **one URL** that lists every platform.",
    },
    {
      type: "p",
      text: "Distributors and artist tools offer pages like this for each release. On Bitlink the card lives **inside your link in bio**, next to your shows, merch and socials, so fans find everything in one place.",
    },
    { type: "h2", text: "How to create your smart link on Bitlink" },
    {
      type: "steps",
      name: "How to create a free music smart link",
      items: [
        { title: "Copy your song or album link", text: "In Spotify: *Share → Copy song link*. An Apple Music, YouTube Music, Deezer, TIDAL or SoundCloud link works too." },
        { title: "Paste it in Links", text: "In your [Bitlink](/register) dashboard, paste the link. Bitlink detects it's music and turns it into a **Music release** block." },
        { title: "Check the card", text: "You'll see the artwork, track name, artist and the platforms found. Change the title if you like." },
        { title: "Save it and pin it on top", text: "Drag it to the top of your page for release week." },
        { title: "Share your link in bio", text: "Put `bitlink.click/yourname` in your Instagram, TikTok and YouTube bios. For each campaign, create a [short link](/blog/short-links-utm-device-country-routing) with UTMs." },
      ],
    },
    { type: "h2", text: "What the release card includes" },
    {
      type: "table",
      head: ["Feature", "What it does"],
      rows: [
        ["Artwork and details", "Shows the cover art, title and artist read from the store."],
        ["Every platform", "Spotify, Apple Music, YouTube Music and Deezer, plus the store you pasted (TIDAL, SoundCloud…)."],
        ["30-second preview", "A play button on the artwork: fans listen without leaving, and background music pauses."],
        ["Clicks per platform", "Analytics shows how many went to Spotify, Apple Music and so on."],
        ["Real links", "Each button is a real link that can open the platform's app."],
      ],
    },
    {
      type: "callout",
      tone: "tip",
      title: "What about pre-saves?",
      text: "Before release day, create the release as a **scheduled link** that starts on release day, and keep the **newsletter** form on top to notify fans. On release day the card shows up by itself.",
    },
    { type: "h2", text: "Smart link vs. an embedded Spotify player" },
    {
      type: "table",
      head: ["", "Smart link (Music release)", "Spotify player"],
      rows: [
        ["Platforms", "Every one we find", "Spotify only"],
        ["Preview without an account", "Yes, 30 seconds", "Depends on the Spotify session"],
        ["Page weight", "Light (one image, audio on play)", "Loads a full iframe"],
        ["Clicks per platform", "Yes", "No"],
      ],
    },
    {
      type: "p",
      text: "If nearly all your fans are on Spotify, the embedded player is still a good choice. For a release, a smart link converts better because nobody has to switch apps.",
    },
    { type: "h2", text: "Tips for influencers and creators" },
    {
      type: "ul",
      items: [
        "**A song from a viral video**: if your sound is used on TikTok or Reels, pin the smart link so people searching for it find it in their app.",
        "**Podcasts**: paste the Spotify link of an episode or show and use the block as a player.",
        "**Brand deals**: keep the release on top and brands in their own section; clicks per platform make a strong media-kit stat.",
        "**One link per campaign**: `bitlink.click/new-song-ig` and `bitlink.click/new-song-tt` tell you which network brought more listeners.",
      ],
    },
    { type: "p", text: "More ideas in [link in bio for musicians](/blog/link-in-bio-for-musicians)." },
    { type: "cta", title: "Your music smart link, free", text: "Paste your Spotify link and get a card with every platform and a preview.", href: "/solutions/musicians", label: "Bitlink for musicians" },
  ],
  faqs: [
    { q: "What is a music smart link?", a: "A single link that opens a song or album in each fan's platform (Spotify, Apple Music, YouTube Music, Deezer…). On Bitlink you create one for free by pasting the song link into your link in bio." },
    { q: "Is Bitlink's smart link free?", a: "Yes. Bitlink has no paid plans: create as many releases as you want, with previews and clicks per platform." },
    { q: "Which links can I paste?", a: "Songs or albums from Spotify, Apple Music, YouTube Music, Deezer, TIDAL, SoundCloud and Amazon Music, and song.link links." },
    { q: "Where does the 30-second preview come from?", a: "From the public clips Apple Music, Spotify or Deezer provide for that track. If no store has one, the card shows without a play button." },
    { q: "Can I see which platform my fans use?", a: "Yes. In Analytics, each release shows clicks per platform: Spotify, Apple Music, YouTube Music, Deezer and the rest." },
    { q: "Does Bitlink replace my distributor?", a: "No. Your distributor delivers the music to stores; Bitlink builds the page to share it. It works with any distributor." },
  ],
  related: ["link-in-bio-for-musicians", "how-to-add-a-link-in-tiktok-bio", "link-in-bio-analytics"],
};

export default article;
