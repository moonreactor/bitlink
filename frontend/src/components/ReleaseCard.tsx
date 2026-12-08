"use client";

import { useEffect, useRef, useState } from "react";

import { SocialBrandIcon } from "@/lib/socialBrands";
import type { Release } from "@/lib/types";

const PLATFORM_COLORS: Record<string, string> = {
  spotify: "#1DB954",
  appleMusic: "#FA243C",
  youtubeMusic: "#FF0000",
  youtube: "#FF0000",
  deezer: "#A238FF",
  tidal: "#000000",
  amazonMusic: "#25D1DA",
  soundcloud: "#FF5500",
  pandora: "#3668FF",
  audiomack: "#FFA200",
  link: "#6B7280",
};

/** Only one preview plays at a time across the page (and the background music yields). */
const PLAY_EVENT = "bitlink:preview-play";

function PlatformMark({ platform }: { platform: string }) {
  const color = PLATFORM_COLORS[platform] ?? "#6B7280";
  if (platform === "spotify" || platform === "youtube" || platform === "youtubeMusic") {
    return (
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-white" style={{ background: color }}>
        <SocialBrandIcon brandId={platform === "spotify" ? "spotify" : "youtube"} className="text-sm" />
      </span>
    );
  }
  return (
    <span
      aria-hidden
      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white"
      style={{ background: color }}
    >
      {platform === "appleMusic" ? "♫" : platform.charAt(0).toUpperCase()}
    </span>
  );
}

export type ReleaseCardCopy = {
  listenOn: string;
  playPreview: string;
  pausePreview: string;
  previewLabel: string;
};

export function ReleaseCard({
  release,
  fallbackTitle,
  theme,
  copy,
  getPreviewUrl,
  onPlatformClick,
  static: isStatic = false,
}: {
  release: Release;
  fallbackTitle: string;
  theme: { button_color: string; button_text_color: string };
  copy: ReleaseCardCopy;
  /** Resolves the 30-second audio URL; omitted = no play button. */
  getPreviewUrl?: () => Promise<string>;
  onPlatformClick?: (platform: string) => void;
  /** Editor preview: no audio, links don't navigate. */
  static?: boolean;
}) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const idRef = useRef(Math.random().toString(36).slice(2));
  const [playing, setPlaying] = useState(false);
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onOtherPlay = (e: Event) => {
      if ((e as CustomEvent<string>).detail !== idRef.current) audioRef.current?.pause();
    };
    window.addEventListener(PLAY_EVENT, onOtherPlay);
    return () => {
      window.removeEventListener(PLAY_EVENT, onOtherPlay);
      audioRef.current?.pause();
    };
  }, []);

  async function togglePreview() {
    if (!getPreviewUrl || loading) return;
    if (playing) {
      audioRef.current?.pause();
      return;
    }
    try {
      if (!audioRef.current) {
        setLoading(true);
        const url = await getPreviewUrl();
        const audio = new Audio(url);
        audio.addEventListener("play", () => setPlaying(true));
        audio.addEventListener("pause", () => setPlaying(false));
        audio.addEventListener("ended", () => {
          setPlaying(false);
          setProgress(0);
        });
        audio.addEventListener("timeupdate", () => {
          if (audio.duration) setProgress(audio.currentTime / audio.duration);
        });
        audioRef.current = audio;
      }
      window.dispatchEvent(new CustomEvent(PLAY_EVENT, { detail: idRef.current }));
      await audioRef.current.play();
    } catch {
      audioRef.current = null;
      setPlaying(false);
    } finally {
      setLoading(false);
    }
  }

  const title = release.title || fallbackTitle;
  const canPreview = release.has_preview && !!getPreviewUrl && !isStatic;

  return (
    <div
      className="overflow-hidden rounded-2xl shadow-lg shadow-black/10"
      style={{ background: theme.button_color, color: theme.button_text_color }}
    >
      <div className="flex items-center gap-3 p-3">
        <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-black/20">
          {release.artwork_url ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={release.artwork_url}
              alt={release.artist ? `${title} — ${release.artist}` : title}
              className="h-full w-full object-cover"
              loading="lazy"
            />
          ) : (
            <span className="flex h-full w-full items-center justify-center text-3xl" aria-hidden>
              ♫
            </span>
          )}
          {canPreview && (
            <button
              type="button"
              onClick={togglePreview}
              aria-label={playing ? copy.pausePreview : copy.playPreview}
              title={copy.previewLabel}
              className="absolute inset-0 flex items-center justify-center bg-black/25 text-white transition hover:bg-black/40"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-black shadow">
                {loading ? (
                  <span className="h-4 w-4 animate-spin rounded-full border-2 border-black/30 border-t-black" />
                ) : playing ? (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                    <rect x="6" y="5" width="4" height="14" rx="1" />
                    <rect x="14" y="5" width="4" height="14" rx="1" />
                  </svg>
                ) : (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                    <path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z" />
                  </svg>
                )}
              </span>
            </button>
          )}
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-base font-bold">
            {title}
          </p>
          {release.artist && (
            <p className="truncate text-sm opacity-80">
              {release.artist}
            </p>
          )}
          {canPreview && (
            <div className="relative mt-2 h-1 w-full overflow-hidden rounded-full">
              <div className="absolute inset-0" style={{ background: "currentColor", opacity: 0.2 }} />
              <div
                className="relative h-full rounded-full transition-[width]"
                style={{ background: "currentColor", width: `${progress * 100}%` }}
              />
            </div>
          )}
        </div>
      </div>
      <ul className="divide-y divide-black/10 bg-white text-ink">
        {release.platforms.map((p) => (
          <li key={p.key}>
            <a
              href={isStatic ? undefined : p.url}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => onPlatformClick?.(p.key)}
              onAuxClick={() => onPlatformClick?.(p.key)}
              className="flex items-center gap-3 px-3 py-2.5 text-sm transition hover:bg-black/5"
            >
              <PlatformMark platform={p.key} />
              <span className="flex-1 font-semibold">{p.label}</span>
              <span className="rounded-full border border-black/15 px-3 py-1 text-xs font-semibold">{copy.listenOn}</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
