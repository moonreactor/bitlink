"use client";

import { PublicProfileView } from "@/components/PublicProfileView";
import { pageBackground } from "@/lib/themes";
import type { PublicProfile, Theme } from "@/lib/types";

/** The owner's real public page, rendered in a phone frame with the given theme. */
export function PhonePreview({
  page,
  theme,
  className = "",
  interactive = true,
}: {
  page: PublicProfile | null;
  theme: Theme;
  className?: string;
  /** false = decorative (side slides): no focus, no clicks, hidden from screen readers. */
  interactive?: boolean;
}) {
  return (
    // transform contains the page's fixed CTA and dialogs inside the frame
    <div
      className={`relative shrink-0 overflow-hidden rounded-[2.6rem] border-[9px] border-ink bg-ink shadow-meetup-lg [transform:translateZ(0)] ${className}`}
      aria-hidden={interactive ? undefined : true}
      inert={!interactive}
    >
      <div className="h-full overflow-y-auto overscroll-contain rounded-[2rem] [scrollbar-width:none]">
        {page ? (
          <PublicProfileView initial={page} username={page.username} preview themeOverride={theme} />
        ) : (
          <div className="h-full animate-pulse" style={pageBackground(theme)} aria-busy="true" />
        )}
      </div>
    </div>
  );
}
