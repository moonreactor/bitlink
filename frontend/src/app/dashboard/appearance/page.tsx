"use client";

import { useEffect, useMemo, useState } from "react";
import { CustomizePanel } from "@/components/appearance/CustomizePanel";
import { PhonePreview } from "@/components/appearance/PhonePreview";
import { ThemeCarousel, type ThemeSlide } from "@/components/appearance/ThemeCarousel";
import { useToast } from "@/components/Toast";
import { profileApi } from "@/lib/api";
import { getAccessToken } from "@/lib/auth";
import { PROFILE_FONTS, googleFontsHref } from "@/lib/fonts";
import { THEME_CATALOG, THEME_PRESETS } from "@/lib/themes";
import type { Profile, PublicProfile, Theme } from "@/lib/types";

type Mode = "themes" | "customize";

const BASE = THEME_PRESETS.midnight;

function withDefaults(t: Partial<Theme> | null | undefined): Theme {
  return { ...BASE, background_gradient_to: null, button_variant: "solid", ...t };
}

function sameTheme(a: Theme, b: Theme): boolean {
  const keys = new Set([...Object.keys(a), ...Object.keys(b)] as (keyof Theme)[]);
  return [...keys].every((k) => (a[k] ?? null) === (b[k] ?? null));
}

/** The picker shows each font in its own face, so load them all once. */
function useAllProfileFonts() {
  useEffect(() => {
    for (const f of PROFILE_FONTS) {
      const href = googleFontsHref(f.id);
      const id = `bitlink-font-${f.id}`;
      if (!href || document.getElementById(id)) continue;
      const link = document.createElement("link");
      link.id = id;
      link.rel = "stylesheet";
      link.href = href;
      document.head.appendChild(link);
    }
  }, []);
}

export default function AppearancePage() {
  const { success, error: toastError } = useToast();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [page, setPage] = useState<PublicProfile | null>(null);
  /** What visitors see now. */
  const [saved, setSaved] = useState<Theme>(BASE);
  /** Work in progress in Customize. */
  const [draft, setDraft] = useState<Theme>(BASE);
  const [mode, setMode] = useState<Mode>("themes");
  const [index, setIndex] = useState(0);
  const [saving, setSaving] = useState(false);
  const [mobilePreview, setMobilePreview] = useState(false);
  useAllProfileFonts();

  /** A saved custom design stays reachable as the first slide. */
  const slides = useMemo<ThemeSlide[]>(() => {
    const isCatalog = THEME_CATALOG.some((t) => t.preset === saved.preset);
    return isCatalog ? THEME_CATALOG : [{ ...saved, label: "Your design", vibe: "Custom" }, ...THEME_CATALOG];
  }, [saved]);

  useEffect(() => {
    const token = getAccessToken();
    if (!token) return;
    profileApi.get(token).then((p) => {
      const t = withDefaults(p.theme_json);
      setProfile(p);
      setSaved(t);
      setDraft(t);
      const i = THEME_CATALOG.findIndex((s) => s.preset === t.preset);
      setIndex(i >= 0 ? i : 0);
    });
    profileApi.preview(token).then(setPage).catch(() => {});
  }, []);

  const dirty = !sameTheme(draft, saved);

  async function save(next: Theme, message = "Appearance saved") {
    const token = getAccessToken();
    if (!token) return;
    setSaving(true);
    try {
      const updated = await profileApi.update(token, { theme_json: next });
      const t = withDefaults(updated.theme_json);
      setProfile(updated);
      setSaved(t);
      setDraft(t);
      success(message);
    } catch (err) {
      toastError(err instanceof Error ? err.message : "Failed to save appearance");
    } finally {
      setSaving(false);
    }
  }

  async function applySlide(slide: ThemeSlide) {
    const { label: _l, vibe: _v, ...t } = slide;
    await save(withDefaults(t), `${slide.label} applied`);
  }

  function customize(slide?: ThemeSlide) {
    if (slide) {
      const { label: _l, vibe: _v, ...t } = slide;
      setDraft(withDefaults(t));
    }
    setMode("customize");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function backToThemes() {
    setMode("themes");
    const i = slides.findIndex((s) => s.preset === saved.preset);
    if (i >= 0) setIndex(i);
  }

  if (!profile) return <p className="text-sm text-meetup-muted">Loading…</p>;

  const basedOn = THEME_CATALOG.find((t) => t.preset === draft.preset)?.label;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold tracking-tight text-ink">Appearance</h1>
          <p className="mt-1 text-sm text-meetup-muted">
            {mode === "themes"
              ? "Swipe through themes. Each one is shown on your real page."
              : "Fine-tune colors, buttons and fonts. Changes show live in the preview."}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <a
            href={`/${profile.username}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-meetup-purple hover:underline"
          >
            Open my page ↗
          </a>
          <div className="inline-flex rounded-full bg-mist p-1" role="tablist" aria-label="Appearance mode">
            {(
              [
                ["themes", "Themes"],
                ["customize", "Customize"],
              ] as const
            ).map(([m, label]) => (
              <button
                key={m}
                type="button"
                role="tab"
                aria-selected={mode === m}
                onClick={() => (m === "themes" ? backToThemes() : customize())}
                className={`relative rounded-full px-4 py-1.5 text-sm font-semibold transition ${
                  mode === m ? "bg-white text-ink shadow-meetup" : "text-meetup-muted hover:text-ink"
                }`}
              >
                {label}
                {m === "customize" && dirty && (
                  <span
                    className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-meetup-pink"
                    aria-label="unsaved changes"
                  />
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      {mode === "themes" ? (
        <ThemeCarousel
          page={page}
          slides={slides}
          index={index}
          onIndexChange={setIndex}
          currentPreset={saved.preset}
          applying={saving}
          onApply={applySlide}
          onCustomize={customize}
        />
      ) : (
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto]">
          <div className="min-w-0 space-y-4">
            <button
              type="button"
              onClick={backToThemes}
              className="text-sm font-medium text-meetup-muted transition hover:text-ink"
            >
              ← All themes
              {basedOn && <span className="ml-2 text-ink/40">· based on {basedOn}</span>}
            </button>

            <CustomizePanel
              theme={draft}
              onChange={(partial) => setDraft((d) => ({ ...d, ...partial, preset: "custom" }))}
            />

            <div className="sticky bottom-[calc(5rem+env(safe-area-inset-bottom))] z-20 flex items-center justify-between gap-2 rounded-full border border-meetup-border bg-white/95 py-2 pl-2 pr-2 shadow-meetup-lg backdrop-blur md:bottom-4 lg:pl-5">
              <button
                type="button"
                onClick={() => setMobilePreview(true)}
                className="mu-btn-ghost shrink-0 !px-3.5 lg:hidden"
              >
                Preview
              </button>
              <span className="hidden truncate text-sm text-meetup-muted sm:inline">
                {dirty ? "Unsaved changes" : "All changes saved"}
              </span>
              <div className="flex gap-2">
                {dirty && (
                  <button type="button" onClick={() => setDraft(saved)} className="mu-btn-ghost">
                    Discard
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => save(draft)}
                  disabled={saving || !dirty}
                  className="mu-btn-primary"
                >
                  {saving ? "Saving…" : "Save"}
                </button>
              </div>
            </div>
          </div>

          <div className="hidden lg:sticky lg:top-20 lg:block lg:self-start">
            <PhonePreview
              page={page}
              theme={draft}
              className="mx-auto h-[min(700px,calc(100vh-7rem))] min-h-[480px] w-full max-w-[360px] lg:w-[340px]"
            />
          </div>
        </div>
      )}

      {mobilePreview && (
        <div
          className="fixed inset-0 z-[60] flex flex-col items-center justify-center gap-4 bg-ink/80 p-4 backdrop-blur-sm lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Preview"
          onClick={(e) => e.target === e.currentTarget && setMobilePreview(false)}
        >
          <PhonePreview page={page} theme={draft} className="h-[min(720px,calc(100dvh-7rem))] w-full max-w-[360px]" />
          <button type="button" onClick={() => setMobilePreview(false)} className="mu-btn-ghost">
            Close preview
          </button>
        </div>
      )}
    </div>
  );
}
