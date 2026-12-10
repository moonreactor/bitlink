"use client";

import { useEffect, useRef, useState } from "react";
import { ApiError, mediaApi } from "@/lib/api";
import { getAccessToken } from "@/lib/auth";

type Props = {
  label: string;
  value: string | null;
  onChange: (url: string | null) => void;
  hint?: string;
  allowUrl?: boolean;
};

/** Uploaded files are served under /media/… — those should not fill the paste-URL input. */
function isUploadedMediaUrl(url: string): boolean {
  try {
    return new URL(url).pathname.startsWith("/media/");
  } catch {
    return url.startsWith("/media/");
  }
}

function manualUrlFromValue(value: string | null): string {
  if (!value || isUploadedMediaUrl(value)) return "";
  return value;
}

export function MediaUploadField({
  label,
  value,
  onChange,
  hint,
  allowUrl = true,
}: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [manualUrl, setManualUrl] = useState(() => manualUrlFromValue(value));

  useEffect(() => {
    setManualUrl(manualUrlFromValue(value));
  }, [value]);

  async function onFile(file: File | undefined) {
    if (!file) return;
    const token = getAccessToken();
    if (!token) {
      setError("Not authenticated");
      return;
    }
    setError("");
    setUploading(true);
    try {
      const res = await mediaApi.upload(token, file);
      setManualUrl("");
      onChange(res.url);
    } catch (err) {
      setError(err instanceof ApiError || err instanceof Error ? err.message : "Upload failed");
    } finally {
      setUploading(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  function clear() {
    setManualUrl("");
    onChange(null);
  }

  return (
    <div className="space-y-2">
      <span className="block text-sm font-medium">{label}</span>
      <div className="flex items-start gap-3">
        {value ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={value} alt="" className="h-14 w-14 rounded-xl object-cover ring-1 ring-ink/10" />
        ) : (
          <button
            type="button"
            disabled={uploading}
            onClick={() => inputRef.current?.click()}
            aria-label={`Upload ${label.toLowerCase()}`}
            title="Upload image"
            className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-dashed border-meetup-border text-meetup-muted transition hover:border-meetup-purple/50 hover:text-meetup-purple disabled:opacity-60"
          >
            {uploading ? (
              <span className="h-5 w-5 animate-spin rounded-full border-2 border-current border-t-transparent" aria-hidden />
            ) : (
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden>
                <path
                  d="M21 14v4a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3h7"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
                <path
                  d="m3 16 4.6-4.6a1.5 1.5 0 0 1 2.1 0L16 17.7M14 15.7l1.6-1.6a1.5 1.5 0 0 1 2.1 0L21 17.4"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M18 2v7m0-7-2.5 2.5M18 2l2.5 2.5"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            )}
          </button>
        )}
        <div className="min-w-0 flex-1 space-y-2">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              disabled={uploading}
              onClick={() => inputRef.current?.click()}
              className="rounded-xl border border-meetup-border bg-white px-3 py-2 text-sm font-semibold hover:border-meetup-purple/40 disabled:opacity-60"
            >
              {uploading ? "Uploading…" : "Upload image"}
            </button>
            {value && (
              <button
                type="button"
                onClick={clear}
                className="rounded-xl px-3 py-2 text-sm font-medium text-meetup-muted hover:text-ink"
              >
                Remove
              </button>
            )}
          </div>
          <input
            ref={inputRef}
            type="file"
            accept="image/jpeg,image/png,image/webp,image/gif"
            className="hidden"
            onChange={(e) => onFile(e.target.files?.[0])}
          />
          {allowUrl && (
            <input
              className="w-full rounded-xl border border-meetup-border px-3 py-2 text-sm"
              placeholder="or paste https://…/image.jpg"
              value={manualUrl}
              onChange={(e) => {
                const next = e.target.value;
                setManualUrl(next);
                onChange(next.trim() || null);
              }}
            />
          )}
          {hint && <p className="text-[11px] text-ink/40">{hint}</p>}
          {error && <p className="text-xs text-red-600">{error}</p>}
        </div>
      </div>
    </div>
  );
}
