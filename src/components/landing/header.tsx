"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { useLangStore } from "@/lib/lang-store";
import { useT } from "@/lib/use-t";
import { GndLogo } from "./shared";

export function LanguageToggle() {
  const lang = useLangStore((s) => s.lang);
  const toggle = useLangStore((s) => s.toggle);
  const t = useT();
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={t.langSwitch}
      className="glass inline-flex h-10 items-center rounded-full px-4 text-sm font-bold text-foreground transition-colors hover:border-[rgba(197,255,65,0.45)] hover:text-[#c5ff41]"
    >
      <span className="tnum font-mono">{lang.toUpperCase()}</span>
    </button>
  );
}

export function Header() {
  const t = useT();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Все разделы — в мобильном меню
  const links: { href: string; label: string }[] = [
    { href: "#pillars", label: t.nav.pillars },
    { href: "#specs", label: t.nav.specs },
    { href: "#tokens", label: t.nav.tokens },
    { href: "#mining", label: t.nav.mining },
    { href: "#ai", label: t.nav.ai },
    { href: "#sharding", label: t.nav.sharding },
    { href: "#bridges", label: t.nav.bridges },
    { href: "#architecture", label: t.nav.architecture },
    { href: "#roadmap", label: t.nav.roadmap },
    { href: "#ecosystem", label: t.nav.ecosystem },
  ];

  // В десктоп-навигации только ключевые разделы —
  // иначе меню не помещается и наезжает на логотип
  const desktopLinks = [
    links[0], // Опоры
    links[1], // Характеристики
    links[2], // Токены
    links[3], // Майнинг mGND
    links[8], // Roadmap
    links[9], // Экосистема
  ];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "glass-strong border-b border-[rgba(197,255,65,0.14)] shadow-[0_8px_30px_-12px_rgba(0,0,0,0.6)]"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-2 px-4 sm:px-6 lg:gap-4 lg:px-8">
        <a
          href="#hero"
          className="flex shrink-0 items-center gap-3"
          aria-label={t.brand}
        >
          <GndLogo className="h-9 w-9" priority />
          <span className="flex flex-col leading-none">
            <span className="text-lg font-extrabold tracking-tight text-foreground">
              {t.brand}
            </span>
            {/* Подзаголовок лого только на очень широких экранах (2xl+),
                чтобы шапка не переполнялась и меню не наезжало на лого */}
            <span className="mt-0.5 hidden font-mono text-[10px] uppercase tracking-[0.18em] text-[#c5ff41] 2xl:block">
              {t.brandSub}
            </span>
          </span>
        </a>

        <nav
          className="hidden min-w-0 items-center gap-0.5 xl:flex xl:gap-1"
          aria-label="Main"
        >
          {desktopLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="whitespace-nowrap rounded-full px-2 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-[rgba(197,255,65,0.08)] hover:text-[#c5ff41] xl:px-2.5"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <a
            href="#mining"
            className="hidden h-10 items-center gap-2 whitespace-nowrap rounded-full bg-[#c5ff41] pl-4 pr-2 text-sm font-bold text-[#0a0a0b] transition-all hover:bg-[#d4ff6b] hover:shadow-[0_0_24px_rgba(197,255,65,0.45)] sm:inline-flex"
          >
            {t.headerCta}
            <span className="rounded-full border border-[#0a0a0b]/30 px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-[#0a0a0b]/75">
              {t.plannedBadge}
            </span>
          </a>
          <LanguageToggle />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            className="glass inline-flex h-10 w-10 items-center justify-center rounded-full text-foreground xl:hidden"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <div className="glass-strong border-t border-[rgba(197,255,65,0.14)] xl:hidden">
          <nav
            className="mx-auto grid max-h-[calc(100dvh-4rem)] max-w-7xl gap-1 overflow-y-auto px-4 py-4 sm:px-6"
            aria-label="Mobile"
          >
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-4 py-3 text-base font-medium text-foreground transition-colors hover:bg-[rgba(197,255,65,0.08)] hover:text-[#c5ff41]"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#mining"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-[#c5ff41] px-4 py-3 text-base font-bold text-[#0a0a0b]"
            >
              {t.headerCta}
              <span className="rounded-full border border-[#0a0a0b]/30 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#0a0a0b]/75">
                {t.plannedBadge}
              </span>
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
