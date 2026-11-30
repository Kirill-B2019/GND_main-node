"use client";

import { useEffect, useState } from "react";
import { Languages, Menu, X } from "lucide-react";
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
      className="glass inline-flex h-10 items-center gap-2 rounded-full px-4 text-sm font-bold text-foreground transition-colors hover:border-[rgba(197,255,65,0.45)] hover:text-[#c5ff41]"
    >
      <Languages className="h-4 w-4" aria-hidden />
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

  const links: { href: string; label: string; compact?: boolean }[] = [
    { href: "#pillars", label: t.nav.pillars },
    { href: "#specs", label: t.nav.specs },
    { href: "#tokens", label: t.nav.tokens },
    { href: "#mining", label: t.nav.mining },
    { href: "#ai", label: t.nav.ai, compact: true },
    { href: "#sharding", label: t.nav.sharding, compact: true },
    { href: "#bridges", label: t.nav.bridges, compact: true },
    { href: "#architecture", label: t.nav.architecture, compact: true },
    { href: "#roadmap", label: t.nav.roadmap },
    { href: "#ecosystem", label: t.nav.ecosystem },
  ];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "glass-strong border-b border-[rgba(197,255,65,0.14)] shadow-[0_8px_30px_-12px_rgba(0,0,0,0.6)]"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <a href="#hero" className="flex items-center gap-3" aria-label={t.brand}>
          <GndLogo className="h-9 w-9" priority />
          <span className="flex flex-col leading-none">
            <span className="text-lg font-extrabold tracking-tight text-foreground">
              {t.brand}
            </span>
            <span className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#c5ff41]">
              {t.brandSub}
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-1 xl:flex" aria-label="Main">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className={`whitespace-nowrap rounded-full px-2.5 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-[rgba(197,255,65,0.08)] hover:text-[#c5ff41] ${
                l.compact ? "hidden 2xl:inline-block" : ""
              }`}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <a
            href="#mining"
            className="hidden h-10 items-center whitespace-nowrap rounded-full bg-[#c5ff41] px-5 text-sm font-bold text-[#0a0a0b] transition-all hover:bg-[#d4ff6b] hover:shadow-[0_0_24px_rgba(197,255,65,0.45)] sm:inline-flex"
          >
            {t.headerCta}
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
          <nav className="mx-auto grid max-w-7xl gap-1 px-4 py-4 sm:px-6" aria-label="Mobile">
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
              className="mt-2 inline-flex items-center justify-center rounded-xl bg-[#c5ff41] px-4 py-3 text-base font-bold text-[#0a0a0b]"
            >
              {t.headerCta}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
