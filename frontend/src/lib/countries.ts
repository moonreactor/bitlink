/** "AR" -> "🇦🇷 Argentina"; missing / unknown codes -> "Unknown". */
export function countryLabel(code: string | null | undefined): string {
  const cc = (code || "").trim().toUpperCase();
  if (!/^[A-Z]{2}$/.test(cc)) return "Unknown";
  let name = cc;
  try {
    name = new Intl.DisplayNames(["en"], { type: "region" }).of(cc) || cc;
  } catch {
    /* old browsers: keep the code */
  }
  const flag = String.fromCodePoint(...[...cc].map((c) => 0x1f1e6 + c.charCodeAt(0) - 65));
  return `${flag} ${name}`;
}

/** DB-IP Lite (CC BY 4.0) requires a visible credit wherever its country data is shown. */
export const GEO_CREDIT = { label: "IP geolocation by DB-IP", href: "https://db-ip.com" };
