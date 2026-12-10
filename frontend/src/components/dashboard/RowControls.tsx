"use client";

import type { ReactNode } from "react";

export function MiniBtn({
  children,
  onClick,
  danger,
  ariaExpanded,
  ariaLabel,
}: {
  children: ReactNode;
  onClick: () => void;
  danger?: boolean;
  ariaExpanded?: boolean;
  ariaLabel?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-expanded={ariaExpanded}
      aria-label={ariaLabel}
      className={`inline-flex min-h-[36px] items-center rounded-full px-3.5 text-[13px] font-semibold ${
        danger
          ? "bg-red-50 text-red-600 active:bg-red-100"
          : "bg-mist text-ink hover:bg-meetup-lavender hover:text-meetup-purple"
      }`}
    >
      {children}
    </button>
  );
}

export function VisibleSwitch({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={`Show “${label}” on my page`}
      onClick={onChange}
      className="inline-flex min-h-[36px] items-center gap-2 rounded-full pr-1 text-[13px] font-semibold text-meetup-muted"
    >
      <span
        className={`relative inline-block h-6 w-10 rounded-full transition ${
          checked ? "bg-emerald-500" : "bg-meetup-border"
        }`}
      >
        <span
          className={`absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-all ${
            checked ? "left-[18px]" : "left-0.5"
          }`}
        />
      </span>
      {checked ? "Visible" : "Hidden"}
    </button>
  );
}
