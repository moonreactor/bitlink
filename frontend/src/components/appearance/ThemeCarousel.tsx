"use client";

import { useEffect, useRef } from "react";
import { PhonePreview } from "@/components/appearance/PhonePreview";
import { fontStack } from "@/lib/fonts";
import { buttonCss, pageBackground } from "@/lib/themes";
import type { PublicProfile, Theme } from "@/lib/types";

export type ThemeSlide = Theme & { label: string; vibe: string };

const PHONE = "h-[min(640px,calc(100vh-6rem))] min-h-[460px] w-[300px] sm:w-[320px]";

/**
 * Swipe / arrow through themes; the centre slide is the owner's real page in that theme,
 * the neighbours peek in on wide screens.
 */
export function ThemeCarousel({
  page,
  slides,
  index,
  onIndexChange,
  currentPreset,
  applying,
  onApply,
  onCustomize,
}: {
  page: PublicProfile | null;
  slides: ThemeSlide[];
  index: number;
  onIndexChange: (i: number) => void;
  currentPreset: string;
  applying: boolean;
  onApply: (slide: ThemeSlide) => void;
  onCustomize: (slide: ThemeSlide) => void;
}) {
  const n = slides.length;
  const wrap = (i: number) => ((i % n) + n) % n;
  const active = slides[wrap(index)];
  const isCurrent = active.preset === currentPreset;
  const go = (delta: number) => onIndexChange(wrap(index + delta));

  // Keep latest `go` for the key handler without re-binding it each render.
  const goRef = useRef(go);
  goRef.current = go;
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      const el = e.target as HTMLElement | null;
      if (el && (el.isContentEditable || ["INPUT", "SELECT", "TEXTAREA"].includes(el.tagName))) return;
      if (e.key === "ArrowLeft") goRef.current(-1);
      if (e.key === "ArrowRight") goRef.current(1);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const start = useRef<{ x: number; y: number } | null>(null);
  function onPointerDown(e: React.PointerEvent) {
    start.current = { x: e.clientX, y: e.clientY };
  }
  function onPointerUp(e: React.PointerEvent) {
    const s = start.current;
    start.current = null;
    if (!s) return;
    const dx = e.clientX - s.x;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(e.clientY - s.y) * 1.5) go(dx < 0 ? 1 : -1);
  }

  const thumbs = useRef<(HTMLButtonElement | null)[]>([]);
  useEffect(() => {
    thumbs.current[wrap(index)]?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index]);

  return (
    <div className="space-y-5">
      <div className="-mx-1 overflow-x-auto px-1 pb-2 [scrollbar-width:thin]">
        <div className="flex gap-3">
          {slides.map((s, i) => (
            <button
              key={s.preset}
              ref={(el) => {
                thumbs.current[i] = el;
              }}
              type="button"
              onClick={() => onIndexChange(i)}
              aria-label={`${s.label} theme`}
              aria-current={i === wrap(index) ? "true" : undefined}
              className="group shrink-0 text-center"
            >
              <ThemeThumb
                theme={s}
                selected={i === wrap(index)}
                current={s.preset === currentPreset}
              />
              <span
                className={`mt-1.5 block text-xs font-medium ${
                  i === wrap(index) ? "text-ink" : "text-meetup-muted group-hover:text-ink"
                }`}
              >
                {s.label}
              </span>
            </button>
          ))}
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-display text-xl font-bold tracking-tight text-ink">
            {active.label}
            {isCurrent && (
              <span className="ml-2 inline-flex translate-y-[-2px] items-center rounded-full bg-meetup-lavender px-2.5 py-0.5 align-middle text-xs font-semibold text-meetup-purple">
                Current
              </span>
            )}
          </p>
          <p className="text-sm text-meetup-muted">
            {active.vibe} · {wrap(index) + 1} of {n}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {isCurrent ? (
            <button type="button" onClick={() => onCustomize(active)} className="mu-btn-primary">
              Customize
            </button>
          ) : (
            <>
              <button
                type="button"
                disabled={applying}
                onClick={() => onApply(active)}
                className="mu-btn-primary min-w-[10rem]"
              >
                {applying ? "Applying…" : `Use ${active.label}`}
              </button>
              <button type="button" onClick={() => onCustomize(active)} className="mu-btn-ghost">
                Customize from here
              </button>
            </>
          )}
        </div>
      </div>

      <div
        className="relative flex touch-pan-y select-none items-center justify-center gap-6"
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => (start.current = null)}
        aria-roledescription="carousel"
        aria-label="Themes"
      >
        <SideSlide page={page} slide={slides[wrap(index - 1)]} onClick={() => go(-1)} side="left" />

        <div className="relative" aria-live="polite">
          <PhonePreview page={page} theme={active} className={PHONE} />
        </div>

        <SideSlide page={page} slide={slides[wrap(index + 1)]} onClick={() => go(1)} side="right" />

        <ArrowButton dir="prev" onClick={() => go(-1)} />
        <ArrowButton dir="next" onClick={() => go(1)} />
      </div>

    </div>
  );
}

function SideSlide({
  page,
  slide,
  onClick,
  side,
}: {
  page: PublicProfile | null;
  slide: ThemeSlide;
  onClick: () => void;
  side: "left" | "right";
}) {
  return (
    // Not a <button>: the page inside has its own buttons. Keyboard users have the arrows.
    <div
      onClick={onClick}
      aria-hidden
      className={`relative hidden shrink-0 cursor-pointer opacity-45 transition hover:opacity-80 xl:block ${
        side === "left" ? "origin-right" : "origin-left"
      } scale-[0.86]`}
    >
      <PhonePreview page={page} theme={slide} className={PHONE} interactive={false} />
    </div>
  );
}

function ArrowButton({ dir, onClick }: { dir: "prev" | "next"; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={dir === "prev" ? "Previous theme" : "Next theme"}
      className={`absolute top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-meetup-border bg-white text-ink shadow-meetup transition hover:border-meetup-purple/40 hover:text-meetup-purple ${
        dir === "prev" ? "left-0 sm:left-2" : "right-0 sm:right-2"
      }`}
    >
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden>
        <path
          d={dir === "prev" ? "m15 18-6-6 6-6" : "m9 18 6-6-6-6"}
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  );
}

/** Tiny static sketch of a theme (background, avatar, three buttons). */
export function ThemeThumb({
  theme,
  selected,
  current,
}: {
  theme: Theme;
  selected?: boolean;
  current?: boolean;
}) {
  const btn = buttonCss(theme);
  return (
    <span
      className={`relative flex h-[118px] w-[84px] flex-col items-center gap-1.5 overflow-hidden rounded-2xl px-2.5 pt-3 ring-offset-2 transition ${
        selected ? "ring-2 ring-meetup-purple" : "ring-1 ring-black/10 group-hover:ring-meetup-purple/40"
      }`}
      style={{ ...pageBackground(theme), color: theme.text_color, fontFamily: fontStack(theme.font_family) }}
    >
      <span className="h-5 w-5 rounded-full" style={{ background: theme.text_color, opacity: 0.25 }} />
      <span className="text-[9px] font-bold leading-none">Aa</span>
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="block h-[11px] w-full shrink-0"
          style={{
            ...btn,
            boxShadow: theme.button_variant === "hard" ? `2px 2px 0 ${theme.text_color}` : btn.boxShadow,
            borderWidth: btn.border ? 1.5 : undefined,
          }}
        />
      ))}
      {current && (
        <span className="absolute right-1 top-1 flex h-4 w-4 items-center justify-center rounded-full bg-meetup-purple text-[9px] text-white">
          ✓
        </span>
      )}
    </span>
  );
}
