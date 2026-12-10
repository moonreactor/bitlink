"use client";

import { useState, type ReactNode } from "react";
import { MediaUploadField } from "@/components/MediaUploadField";
import { PROFILE_FONTS } from "@/lib/fonts";
import { buttonCss, buttonRadius, pageBackground } from "@/lib/themes";
import type { ButtonVariant, SocialIconStyle, Theme } from "@/lib/types";

const SOCIAL_COLOR_SWATCHES = ["#ffffff", "#f8fafc", "#000000", "#171717", "#a3a3a3", "#fbbf24"];

const VARIANTS: { id: ButtonVariant; label: string }[] = [
  { id: "solid", label: "Solid" },
  { id: "outline", label: "Outline" },
  { id: "glass", label: "Glass" },
  { id: "hard", label: "Hard shadow" },
];

const SHAPES = [
  { id: "square", label: "Square" },
  { id: "rounded", label: "Rounded" },
  { id: "pill", label: "Pill" },
];

type BgMode = "solid" | "gradient" | "image";

/** Detailed theme editor, grouped by what it changes on the page. */
export function CustomizePanel({
  theme,
  onChange,
}: {
  theme: Theme;
  onChange: (partial: Partial<Theme>) => void;
}) {
  const [bgMode, setBgMode] = useState<BgMode>(
    theme.background_image ? "image" : theme.background_gradient_to ? "gradient" : "solid",
  );

  function pickBgMode(mode: BgMode) {
    setBgMode(mode);
    if (mode === "solid") onChange({ background_gradient_to: null, background_image: null });
    if (mode === "gradient")
      onChange({
        background_image: null,
        background_gradient_to: theme.background_gradient_to || theme.button_color,
      });
  }

  function setSocialStyle(style: SocialIconStyle) {
    onChange({
      social_icon_style: style,
      social_icon_color: theme.social_icon_color || theme.text_color,
    });
  }

  const variant = theme.button_variant || "solid";

  return (
    <div className="space-y-4">
      <Section title="Background" lead="Flat color, a two-color gradient or your own image.">
        <Segmented
          value={bgMode}
          onChange={pickBgMode}
          options={[
            ["solid", "Color"],
            ["gradient", "Gradient"],
            ["image", "Image"],
          ]}
        />
        {bgMode === "gradient" ? (
          <div className="grid gap-2 sm:grid-cols-2">
            <ColorField label="Top" value={theme.background_color} onChange={(v) => onChange({ background_color: v })} />
            <ColorField
              label="Bottom"
              value={theme.background_gradient_to || theme.background_color}
              onChange={(v) => onChange({ background_gradient_to: v })}
            />
          </div>
        ) : (
          <ColorField
            label={bgMode === "image" ? "Color while the image loads" : "Background"}
            value={theme.background_color}
            onChange={(v) => onChange({ background_color: v })}
          />
        )}
        {bgMode === "image" && (
          <MediaUploadField
            label="Background image"
            value={theme.background_image}
            onChange={(url) => onChange({ background_image: url })}
            hint="Tall images work best (at least 1080×1920)."
          />
        )}
      </Section>

      <Section title="Buttons" lead="Style and shape of your links.">
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {VARIANTS.map((v) => (
            <OptionCard
              key={v.id}
              selected={variant === v.id}
              onClick={() => onChange({ button_variant: v.id })}
              label={v.label}
            >
              <span className="flex h-14 w-full items-center rounded-lg px-3" style={pageBackground(theme)}>
                <span
                  className="block h-6 w-full"
                  style={{ ...buttonCss({ ...theme, button_variant: v.id }), boxShadow: v.id === "hard" ? `3px 3px 0 ${theme.text_color}` : undefined }}
                />
              </span>
            </OptionCard>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-2">
          {SHAPES.map((s) => (
            <OptionCard
              key={s.id}
              selected={theme.button_style === s.id}
              onClick={() => onChange({ button_style: s.id })}
              label={s.label}
            >
              <span className="flex h-10 w-full items-center justify-center">
                <span
                  className="block h-6 w-4/5 border-2 border-ink/70"
                  style={{ borderRadius: buttonRadius(s.id) }}
                />
              </span>
            </OptionCard>
          ))}
        </div>

        <div className="grid gap-2 sm:grid-cols-2">
          <ColorField
            label={variant === "outline" ? "Line & text" : "Button"}
            value={theme.button_color}
            onChange={(v) => onChange({ button_color: v })}
          />
          <ColorField
            label={variant === "outline" ? "Cards text" : "Button text"}
            value={theme.button_text_color}
            onChange={(v) => onChange({ button_text_color: v })}
          />
        </div>
      </Section>

      <Section title="Text" lead="Font and color for your name, bio and headings.">
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {PROFILE_FONTS.map((f) => (
            <OptionCard
              key={f.id}
              selected={(theme.font_family || "DM Sans") === f.id}
              onClick={() => onChange({ font_family: f.id })}
              label={f.id}
            >
              <span className="block py-1 text-2xl leading-none text-ink" style={{ fontFamily: f.stack }}>
                Aa
              </span>
            </OptionCard>
          ))}
        </div>
        <ColorField label="Text color" value={theme.text_color} onChange={(v) => onChange({ text_color: v })} />
      </Section>

      <Section
        title="Social icons"
        lead="Brand colors can disappear on dark backgrounds. Pick a single color when needed."
      >
        <Segmented
          value={theme.social_icon_style === "brand" ? "brand" : "mono"}
          onChange={setSocialStyle}
          options={[
            ["brand", "Brand colors"],
            ["mono", "One color"],
          ]}
        />
        {theme.social_icon_style !== "brand" && (
          <div className="space-y-2">
            <ColorField
              label="Icon color"
              value={theme.social_icon_color || theme.text_color}
              onChange={(v) => onChange({ social_icon_color: v })}
            />
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                className="rounded-full px-3 py-1 text-xs font-medium ring-1 ring-meetup-border hover:ring-meetup-purple/40"
                onClick={() => onChange({ social_icon_color: theme.text_color })}
              >
                Match text
              </button>
              {SOCIAL_COLOR_SWATCHES.map((hex) => (
                <button
                  key={hex}
                  type="button"
                  title={hex}
                  aria-label={`Use ${hex}`}
                  onClick={() => onChange({ social_icon_color: hex })}
                  className={`h-7 w-7 rounded-full ring-1 ${
                    theme.social_icon_color?.toLowerCase() === hex
                      ? "ring-2 ring-meetup-purple ring-offset-1"
                      : "ring-meetup-border"
                  }`}
                  style={{ background: hex }}
                />
              ))}
            </div>
          </div>
        )}
      </Section>
    </div>
  );
}

function Section({ title, lead, children }: { title: string; lead: string; children: ReactNode }) {
  return (
    <section className="mu-panel space-y-4 p-5">
      <div>
        <h2 className="mu-dash-h2">{title}</h2>
        <p className="mu-dash-lead">{lead}</p>
      </div>
      {children}
    </section>
  );
}

function Segmented<T extends string>({
  value,
  onChange,
  options,
}: {
  value: T;
  onChange: (v: T) => void;
  options: [T, string][];
}) {
  return (
    <div className="inline-flex rounded-full bg-mist p-1" role="radiogroup">
      {options.map(([v, label]) => (
        <button
          key={v}
          type="button"
          role="radio"
          aria-checked={value === v}
          onClick={() => onChange(v)}
          className={`rounded-full px-4 py-1.5 text-sm font-semibold transition ${
            value === v ? "bg-white text-ink shadow-meetup" : "text-meetup-muted hover:text-ink"
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

function OptionCard({
  selected,
  onClick,
  label,
  children,
}: {
  selected: boolean;
  onClick: () => void;
  label: string;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={`flex flex-col items-center gap-2 rounded-xl border p-2 text-xs font-medium transition ${
        selected
          ? "border-meetup-purple bg-meetup-lavender text-meetup-purple"
          : "border-meetup-border bg-white text-ink hover:border-meetup-purple/40"
      }`}
    >
      {children}
      <span className="truncate">{label}</span>
    </button>
  );
}

function ColorField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-3 rounded-xl border border-meetup-border bg-white px-3 py-2 transition hover:border-meetup-purple/40">
      <span className="text-sm font-medium text-ink">{label}</span>
      <span className="flex items-center gap-2">
        <span className="font-mono text-xs uppercase text-meetup-muted">{value}</span>
        <span className="relative h-8 w-8 overflow-hidden rounded-full ring-1 ring-black/10" style={{ background: value }}>
          <input
            type="color"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            className="absolute inset-0 h-full w-full cursor-pointer opacity-0"
          />
        </span>
      </span>
    </label>
  );
}
