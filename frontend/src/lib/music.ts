/** Store links that can become a "release" card (one song/album on every platform). */
const RELEASE_PATTERNS: RegExp[] = [
  /^open\.spotify\.com\/(intl-[a-z-]+\/)?(track|album)\//,
  /^spotify\.link\//,
  /^(geo\.)?music\.apple\.com\/.+\/(album|song)\//,
  /^music\.youtube\.com\/(watch|playlist)/,
  /^(www\.)?deezer\.com\/([a-z]{2}\/)?(track|album)\//,
  /^(listen\.)?tidal\.com\/(browse\/)?(track|album)\//,
  /^(m\.|on\.)?soundcloud\.com\/[^/]+\/[^/]+/,
  /^music\.amazon\.[a-z.]+\/(albums|tracks)\//,
  /^(song|album)\.link\//,
];

export function isMusicReleaseUrl(raw: string | null | undefined): boolean {
  const v = (raw || "").trim().replace(/^https?:\/\//i, "").toLowerCase();
  return RELEASE_PATTERNS.some((re) => re.test(v));
}
