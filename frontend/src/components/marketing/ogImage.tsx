import { ImageResponse } from "next/og";
import type { SiteLang } from "@/lib/i18n/site";

export const OG_SIZE = { width: 1200, height: 630 };

const BADGE: Record<SiteLang, string> = {
  en: "bitlink.click",
  es: "bitlink.click/es",
  pt: "bitlink.click/pt",
  id: "bitlink.click/id",
  fr: "bitlink.click/fr",
  tr: "bitlink.click/tr",
};

/** Shared Open Graph card for solution, feature and tool landings. */
export function renderMarketingOg(opts: {
  lang: SiteLang;
  eyebrow: string;
  title: string;
}) {
  const { lang, eyebrow, title } = opts;
  const size = title.length > 70 ? 52 : title.length > 48 ? 58 : 68;
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "linear-gradient(135deg, #7050D1 0%, #4b2fa8 55%, #1f1248 100%)",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex" }}>
          <div
            style={{
              display: "flex",
              padding: "10px 22px",
              borderRadius: 999,
              background: "rgba(255,255,255,0.16)",
              fontSize: 26,
              fontWeight: 700,
            }}
          >
            {eyebrow}
          </div>
        </div>
        <div
          style={{
            display: "flex",
            fontSize: size,
            fontWeight: 800,
            lineHeight: 1.08,
            letterSpacing: -1.5,
            maxWidth: 1040,
          }}
        >
          {title}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", fontWeight: 800, fontSize: 40 }}>bitlink</div>
          <div style={{ display: "flex", color: "#c6f432", fontWeight: 700, fontSize: 28 }}>{BADGE[lang]}</div>
        </div>
      </div>
    ),
    OG_SIZE,
  );
}
