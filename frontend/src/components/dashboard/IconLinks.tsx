"use client";

import { useState } from "react";
import { SocialBrandIcon, detectSocialBrand } from "@/lib/socialBrands";
import { MiniBtn, VisibleSwitch } from "@/components/dashboard/RowControls";
import type { LinkItem } from "@/lib/types";

/** The icon row at the top of the public page: same links as everywhere else, shown as icons. */
export function IconLinks({
  icons,
  onSave,
  onToggleActive,
  onMove,
  onRemove,
}: {
  icons: LinkItem[];
  onSave: (link: LinkItem, patch: Partial<LinkItem>) => void;
  onToggleActive: (link: LinkItem) => void;
  onMove: (index: number, delta: -1 | 1) => void;
  onRemove: (id: string) => void;
}) {
  if (icons.length === 0) return null;
  return (
    <section className="mu-dash-block" aria-label="Social icons">
      <div>
        <h2 className="mu-dash-h2">Social icons</h2>
        <p className="mu-dash-lead">
          Shown as a row of icons at the top of your page. Switch any link between icon and button.
        </p>
      </div>
      <ul className="mu-list border-y border-meetup-border">
        {icons.map((link, i) => (
          <IconRow
            key={link.id}
            link={link}
            first={i === 0}
            last={i === icons.length - 1}
            onSave={onSave}
            onToggleActive={onToggleActive}
            onMove={(d) => onMove(i, d)}
            onRemove={onRemove}
          />
        ))}
      </ul>
    </section>
  );
}

function IconRow({
  link,
  first,
  last,
  onSave,
  onToggleActive,
  onMove,
  onRemove,
}: {
  link: LinkItem;
  first: boolean;
  last: boolean;
  onSave: (link: LinkItem, patch: Partial<LinkItem>) => void;
  onToggleActive: (link: LinkItem) => void;
  onMove: (delta: -1 | 1) => void;
  onRemove: (id: string) => void;
}) {
  const [url, setUrl] = useState(link.url);
  const [showMore, setShowMore] = useState(false);
  const brand = detectSocialBrand(link.url);
  return (
    <li className="py-3">
      <div className="flex items-center gap-3">
        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-mist text-lg">
          {brand ? <SocialBrandIcon brandId={brand.id} className="text-lg" /> : "🔗"}
        </span>
        <div className="min-w-0 flex-1">
          <p className={`truncate text-sm font-semibold ${link.is_active ? "text-ink" : "text-meetup-muted line-through"}`}>
            {link.title}
          </p>
          <input
            aria-label={`${link.title} URL`}
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            onBlur={() => url.trim() && url.trim() !== link.url && onSave(link, { url: url.trim() })}
            className="mt-0.5 w-full truncate bg-transparent text-xs text-meetup-muted outline-none focus:text-ink"
          />
        </div>
        <div className="hidden shrink-0 items-center gap-1 sm:flex">
          <MoveButtons first={first} last={last} onMove={onMove} />
        </div>
      </div>
      <div className="mt-2.5 flex flex-wrap items-center gap-2 pl-[52px]">
        <VisibleSwitch checked={link.is_active} onChange={() => onToggleActive(link)} label={link.title} />
        <MiniBtn onClick={() => setShowMore((v) => !v)} ariaExpanded={showMore} ariaLabel="More actions">
          <span aria-hidden className="text-base leading-none tracking-widest">
            ⋯
          </span>
        </MiniBtn>
        <span className="ml-auto flex gap-1 sm:hidden">
          <MoveButtons first={first} last={last} onMove={onMove} />
        </span>
        {showMore && (
          <div className="flex w-full flex-wrap gap-2">
            <MiniBtn onClick={() => onSave(link, { display: "button" })}>Show as a button</MiniBtn>
            <MiniBtn onClick={() => onRemove(link.id)} danger>
              Delete
            </MiniBtn>
          </div>
        )}
      </div>
    </li>
  );
}

function MoveButtons({ first, last, onMove }: { first: boolean; last: boolean; onMove: (d: -1 | 1) => void }) {
  const cls =
    "inline-flex h-9 w-9 items-center justify-center rounded-full bg-mist text-ink hover:bg-meetup-lavender hover:text-meetup-purple disabled:opacity-30";
  return (
    <>
      <button type="button" className={cls} disabled={first} onClick={() => onMove(-1)} aria-label="Move earlier">
        ←
      </button>
      <button type="button" className={cls} disabled={last} onClick={() => onMove(1)} aria-label="Move later">
        →
      </button>
    </>
  );
}

/** "Show as" switch used by the quick-add forms. */
export function DisplayToggle({
  value,
  onChange,
}: {
  value: "button" | "icon";
  onChange: (v: "button" | "icon") => void;
}) {
  return (
    <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-meetup-muted">
      <span>Show as</span>
      <div role="group" aria-label="Show as" className="inline-flex gap-1 normal-case">
        {(["button", "icon"] as const).map((v) => (
          <button
            key={v}
            type="button"
            aria-pressed={value === v}
            onClick={() => onChange(v)}
            className={`mu-chip ${value === v ? "mu-chip-active" : ""}`}
          >
            {v === "button" ? "Button" : "Icon"}
          </button>
        ))}
      </div>
    </div>
  );
}
