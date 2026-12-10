import type { CSSProperties } from "react";
import type { ButtonVariant, SocialIconStyle, Theme } from "./types";

type ThemePreset = Theme & {
  /** Shown in the theme picker. */
  label: string;
  vibe: string;
};

function preset(key: string, t: Omit<ThemePreset, "preset" | "background_image">): ThemePreset {
  return { preset: key, background_image: null, ...t };
}

/** Order = order in the picker: varied neighbours so swiping shows contrast. */
export const THEME_CATALOG: ThemePreset[] = [
  preset("midnight", {
    label: "Midnight",
    vibe: "Classic dark",
    background_color: "#0f172a",
    button_color: "#ffffff",
    button_text_color: "#0f172a",
    button_style: "rounded",
    button_variant: "solid",
    font_family: "DM Sans",
    text_color: "#f8fafc",
    social_icon_style: "mono",
    social_icon_color: "#f8fafc",
  }),
  preset("aurora", {
    label: "Aurora",
    vibe: "Gradient + glass",
    background_color: "#4c1d95",
    background_gradient_to: "#0d9488",
    button_color: "#ffffff",
    button_text_color: "#ffffff",
    button_style: "pill",
    button_variant: "glass",
    font_family: "Outfit",
    text_color: "#ffffff",
    social_icon_style: "mono",
    social_icon_color: "#ffffff",
  }),
  preset("paper", {
    label: "Paper",
    vibe: "Editorial, serif",
    background_color: "#f5efe6",
    button_color: "#292524",
    button_text_color: "#f5efe6",
    button_style: "square",
    button_variant: "outline",
    font_family: "Fraunces",
    text_color: "#292524",
    social_icon_style: "mono",
    social_icon_color: "#292524",
  }),
  preset("neon", {
    label: "Neon",
    vibe: "Club night",
    background_color: "#050505",
    button_color: "#39ff14",
    button_text_color: "#050505",
    button_style: "pill",
    button_variant: "outline",
    font_family: "Space Mono",
    text_color: "#e5e5e5",
    social_icon_style: "mono",
    social_icon_color: "#39ff14",
  }),
  preset("candy", {
    label: "Candy",
    vibe: "Soft & playful",
    background_color: "#ffd1e8",
    background_gradient_to: "#c4b5fd",
    button_color: "#ffffff",
    button_text_color: "#be185d",
    button_style: "pill",
    button_variant: "solid",
    font_family: "Outfit",
    text_color: "#831843",
    social_icon_style: "mono",
    social_icon_color: "#be185d",
  }),
  preset("brutal", {
    label: "Brutal",
    vibe: "Bold, hard shadows",
    background_color: "#ffe600",
    button_color: "#ffffff",
    button_text_color: "#000000",
    button_style: "square",
    button_variant: "hard",
    font_family: "Space Grotesk",
    text_color: "#000000",
    social_icon_style: "mono",
    social_icon_color: "#000000",
  }),
  preset("noir", {
    label: "Noir",
    vibe: "Black & gold",
    background_color: "#0b0b0b",
    button_color: "#d4af37",
    button_text_color: "#0b0b0b",
    button_style: "square",
    button_variant: "outline",
    font_family: "Playfair Display",
    text_color: "#f5f0e1",
    social_icon_style: "mono",
    social_icon_color: "#d4af37",
  }),
  preset("synthwave", {
    label: "Synthwave",
    vibe: "Retro sunset",
    background_color: "#2b1055",
    background_gradient_to: "#d53369",
    button_color: "#ffffff",
    button_text_color: "#ffffff",
    button_style: "rounded",
    button_variant: "glass",
    font_family: "Syne",
    text_color: "#fdf4ff",
    social_icon_style: "mono",
    social_icon_color: "#fdf4ff",
  }),
  preset("glacier", {
    label: "Glacier",
    vibe: "Light & clean",
    background_color: "#e0f2fe",
    background_gradient_to: "#f8fafc",
    button_color: "#ffffff",
    button_text_color: "#0f172a",
    button_style: "rounded",
    button_variant: "solid",
    font_family: "IBM Plex Sans",
    text_color: "#0f172a",
    social_icon_style: "brand",
    social_icon_color: "#0f172a",
  }),
  preset("matcha", {
    label: "Matcha",
    vibe: "Calm & natural",
    background_color: "#e8efe1",
    button_color: "#3f5e3a",
    button_text_color: "#f4f7f0",
    button_style: "pill",
    button_variant: "solid",
    font_family: "DM Sans",
    text_color: "#2d4229",
    social_icon_style: "mono",
    social_icon_color: "#3f5e3a",
  }),
  preset("terracotta", {
    label: "Terracotta",
    vibe: "Warm, earthy",
    background_color: "#c2552d",
    button_color: "#fbe9dc",
    button_text_color: "#7a2e14",
    button_style: "rounded",
    button_variant: "solid",
    font_family: "Fraunces",
    text_color: "#fff7ed",
    social_icon_style: "mono",
    social_icon_color: "#fff7ed",
  }),
  preset("ocean", {
    label: "Ocean",
    vibe: "Deep blue",
    background_color: "#0c4a6e",
    background_gradient_to: "#075985",
    button_color: "#e0f2fe",
    button_text_color: "#0c4a6e",
    button_style: "pill",
    button_variant: "solid",
    font_family: "DM Sans",
    text_color: "#f0f9ff",
    social_icon_style: "mono",
    social_icon_color: "#f0f9ff",
  }),
  preset("forest", {
    label: "Forest",
    vibe: "Dark green",
    background_color: "#14532d",
    button_color: "#dcfce7",
    button_text_color: "#14532d",
    button_style: "rounded",
    button_variant: "solid",
    font_family: "DM Sans",
    text_color: "#f0fdf4",
    social_icon_style: "mono",
    social_icon_color: "#f0fdf4",
  }),
  preset("sunset", {
    label: "Sunset",
    vibe: "Rust & cream",
    background_color: "#7c2d12",
    button_color: "#ffedd5",
    button_text_color: "#7c2d12",
    button_style: "square",
    button_variant: "solid",
    font_family: "Syne",
    text_color: "#fff7ed",
    social_icon_style: "mono",
    social_icon_color: "#fff7ed",
  }),
  preset("mono", {
    label: "Mono",
    vibe: "Minimal light",
    background_color: "#fafafa",
    button_color: "#171717",
    button_text_color: "#fafafa",
    button_style: "rounded",
    button_variant: "solid",
    font_family: "DM Sans",
    text_color: "#171717",
    social_icon_style: "brand",
    social_icon_color: "#171717",
  }),
];

/** Theme values only (no picker labels), keyed by preset id. */
export const THEME_PRESETS: Record<string, Theme> = Object.fromEntries(
  THEME_CATALOG.map(({ label: _l, vibe: _v, ...t }) => [t.preset, t]),
);

/** Resolve fill color for a social logo given theme settings. */
export function resolveSocialIconColor(
  theme: Pick<Theme, "social_icon_style" | "social_icon_color" | "text_color">,
  brandHex: string,
): string {
  const style: SocialIconStyle = theme.social_icon_style === "brand" ? "brand" : "mono";
  if (style === "brand") return brandHex;
  return theme.social_icon_color || theme.text_color || "#ffffff";
}

export function buttonRadius(style: string): string {
  if (style === "pill") return "9999px";
  if (style === "square") return "4px";
  return "14px";
}

function withAlpha(hex: string, alpha: number): string {
  const m = /^#?([0-9a-f]{6})$/i.exec(hex.trim());
  if (!m) return hex;
  const n = parseInt(m[1], 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${alpha})`;
}

type ButtonTheme = Pick<Theme, "button_color" | "button_text_color" | "button_style" | "text_color"> & {
  button_variant?: ButtonVariant;
};

/** Inline style for link / product / tip buttons, per the theme's button variant. */
export function buttonCss(theme: ButtonTheme): CSSProperties {
  const borderRadius = buttonRadius(theme.button_style);
  switch (theme.button_variant) {
    case "outline":
      return {
        borderRadius,
        background: "transparent",
        color: theme.button_color,
        border: `2px solid ${theme.button_color}`,
        boxShadow: "none",
      };
    case "glass":
      return {
        borderRadius,
        background: withAlpha(theme.button_color, 0.16),
        color: theme.button_text_color,
        border: `1px solid ${withAlpha(theme.button_color, 0.35)}`,
        backdropFilter: "blur(12px)",
        WebkitBackdropFilter: "blur(12px)",
      };
    case "hard":
      return {
        borderRadius,
        background: theme.button_color,
        color: theme.button_text_color,
        border: `2px solid ${theme.text_color}`,
        boxShadow: `4px 4px 0 ${theme.text_color}`,
      };
    default:
      return { borderRadius, background: theme.button_color, color: theme.button_text_color };
  }
}

/** Page background: uploaded image > two-color gradient > flat color. */
export function pageBackground(
  theme: Pick<Theme, "background_color" | "background_image" | "background_gradient_to">,
): CSSProperties {
  if (theme.background_image) {
    return {
      backgroundColor: theme.background_color,
      backgroundImage: `url(${theme.background_image})`,
      backgroundSize: "cover",
      backgroundPosition: "center",
    };
  }
  if (theme.background_gradient_to) {
    return {
      backgroundColor: theme.background_color,
      backgroundImage: `linear-gradient(160deg, ${theme.background_color}, ${theme.background_gradient_to})`,
    };
  }
  return { backgroundColor: theme.background_color };
}
