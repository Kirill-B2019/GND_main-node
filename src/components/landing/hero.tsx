"use client";

import { ArrowRight, Coins } from "lucide-react";
import { useT } from "@/lib/use-t";

export function Hero() {
  const t = useT();
  return (
    <section
      id="hero"
      className="ganimed-hero relative flex min-h-[92vh] items-center overflow-hidden pt-28 pb-20"
    >
      {/* Фоновая картинка с анимацией zoom (18s, как на nexus-invest.fund) */}
      <div className="ganimed-hero-bg" aria-hidden />
      {/* Затемнение для читаемости текста */}
      <div
        aria-hidden
        className="absolute inset-0 z-[1] bg-gradient-to-b from-[rgba(29,29,29,0.72)] via-[rgba(29,29,29,0.62)] to-[rgba(29,29,29,0.94)]"
      />
      <div
        aria-hidden
        className="absolute inset-0 z-[1] bg-gradient-to-r from-[rgba(29,29,29,0.55)] to-transparent"
      />

      <div className="relative z-[2] mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="fade-up glass mb-6 inline-flex items-center gap-2 rounded-full px-4 py-2">
            <span className="pulse-dot h-2 w-2 rounded-full bg-[#c5ff41]" aria-hidden />
            <span className="text-sm font-semibold text-foreground">{t.hero.badge}</span>
          </div>

          <h1 className="fade-up fade-up-d1 text-5xl font-extrabold tracking-tight md:text-7xl lg:text-8xl">
            <span className="gradient-text">{t.hero.title}</span>
          </h1>
          <p className="fade-up fade-up-d2 mt-3 text-xl font-semibold text-foreground/85 md:text-2xl">
            {t.hero.subtitle}
          </p>
          <p className="fade-up fade-up-d3 mt-5 max-w-2xl text-base leading-relaxed text-foreground/75 md:text-lg">
            {t.hero.tagline}
          </p>

          <div className="fade-up fade-up-d4 mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#mining"
              className="inline-flex items-center gap-2 rounded-full bg-[#c5ff41] px-7 py-3.5 text-base font-bold text-[#0a0a0b] transition-all hover:bg-[#d4ff6b] hover:shadow-[0_0_32px_rgba(197,255,65,0.5)]"
            >
              <Coins className="h-5 w-5" aria-hidden />
              {t.hero.ctaPrimary}
              <span className="rounded-full border border-[#0a0a0b]/30 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#0a0a0b]/75">
                {t.plannedBadge}
              </span>
            </a>
            <a
              href="#tokens"
              className="glass inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-base font-semibold text-foreground transition-colors hover:border-[rgba(197,255,65,0.45)] hover:text-[#c5ff41]"
            >
              {t.hero.ctaSecondary}
              <ArrowRight className="h-5 w-5" aria-hidden />
            </a>
          </div>

          <div className="fade-up fade-up-d5 mt-10 grid grid-cols-2 gap-3 md:grid-cols-4">
            {t.hero.status.map((s) => (
              <div key={s.label} className="glass rounded-2xl px-4 py-3">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                  {s.label}
                </p>
                <p className="tnum mt-1 font-mono text-sm font-semibold text-[#c5ff41]">
                  {s.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
