"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { BitlinkLogo } from "@/components/BitlinkLogo";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { LANDING } from "@/lib/i18n/landing-copy";
import { aboutPath, hasBlog, homePath, LANG_LABEL, rememberLang, resourcesPath, shortenerPath, type SiteLang } from "@/lib/i18n/site";

export function LandingNav({
  lang = "en",
  alternates,
}: {
  lang?: SiteLang;
  /** Equivalent of the current page in each language (for the switcher). */
  alternates?: Partial<Record<SiteLang, string>>;
}) {
  const t = LANDING[lang].nav;
  const LINKS = [
    { href: shortenerPath(lang), label: t.shorten },
    { href: aboutPath(lang), label: t.about },
    { href: resourcesPath(lang), label: t.resources },
    ...(hasBlog(lang) ? [{ href: lang === "en" ? "/blog" : `/${lang}/blog`, label: t.blog }] : []),
  ];
  const [scrolled, setScrolled] = useState(false);

  // The root layout is shared by every language, so <html lang> starts as "en";
  // align it with the page language for screen readers, translators and crawlers that render JS.
  useEffect(() => {
    const root = document.documentElement;
    root.lang = LANG_LABEL[lang].html;
    return () => {
      root.lang = "en";
    };
  }, [lang]);
  const [open, setOpen] = useState(false);

  // Remember the language of the page the visitor is on, so auto-detection and auth pages follow it.
  useEffect(() => {
    rememberLang(lang);
    document.documentElement.lang = LANG_LABEL[lang].html;
  }, [lang]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 border-b bg-white/95 backdrop-blur-md transition-shadow ${
        scrolled ? "border-meetup-border shadow-meetup" : "border-meetup-border/60"
      }`}
    >
      <nav
        className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 md:px-8"
        aria-label={LANDING[lang].common.mainNav}
      >
        <BitlinkLogo height={30} priority href={homePath(lang)} />

        <div className="hidden items-center gap-1 lg:flex">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="rounded-full px-3 py-2 text-sm font-semibold text-meetup-muted transition hover:bg-mist hover:text-ink"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-2 lg:flex">
          <Link
            href="/login"
            className="rounded-full px-4 py-2 text-sm font-semibold text-ink transition hover:bg-mist"
          >
            {t.login}
          </Link>
          <LanguageSwitcher lang={lang} label={t.language} alternates={alternates} />
          <Link href="/register" className="mu-btn-primary whitespace-nowrap">
            {t.cta}
          </Link>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <Link href="/register" className="mu-btn-primary px-4 py-2 text-xs">
            {t.ctaShort}
          </Link>
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-full bg-mist"
            aria-label={open ? t.closeMenu : t.openMenu}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">{t.menu}</span>
            <span className="relative block h-3.5 w-4">
              <span
                className={`absolute left-0 top-0 h-0.5 w-full bg-ink transition ${
                  open ? "translate-y-1.5 rotate-45" : ""
                }`}
              />
              <span
                className={`absolute left-0 top-1.5 h-0.5 w-full bg-ink transition ${
                  open ? "opacity-0" : ""
                }`}
              />
              <span
                className={`absolute left-0 top-3 h-0.5 w-full bg-ink transition ${
                  open ? "-translate-y-1.5 -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </nav>

      {open && (
        <div className="fixed inset-0 z-40 bg-ink/30 lg:hidden" onClick={() => setOpen(false)}>
          <div
            className="absolute inset-x-3 top-[4.5rem] rounded-meetup-lg bg-white p-5 shadow-meetup-lg"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-col gap-1">
              {LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-2xl px-4 py-3 text-base font-semibold text-ink hover:bg-mist"
                >
                  {link.label}
                </a>
              ))}
            </div>
            <div className="mt-4 flex flex-col gap-2 border-t border-meetup-border pt-4">
              <Link href="/login" className="rounded-full px-4 py-3 text-center text-sm font-semibold">
                {t.login}
              </Link>
              <Link href="/register" className="mu-btn-primary w-full">
                {t.cta}
              </Link>
              <div className="flex justify-center pt-1">
                <LanguageSwitcher lang={lang} label={t.language} alternates={alternates} />
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
