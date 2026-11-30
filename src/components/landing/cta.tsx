"use client";

import { ArrowRight, Pickaxe } from "lucide-react";
import { useT } from "@/lib/use-t";

export function Cta() {
  const t = useT();
  return (
    <section id="cta" className="relative overflow-hidden py-24 md:py-32">
      <div className="ganimed-hero-bg" aria-hidden />
      <div
        aria-hidden
        className="absolute inset-0 z-[1] bg-gradient-to-b from-[rgba(29,29,29,0.82)] via-[rgba(29,29,29,0.7)] to-[rgba(29,29,29,0.96)]"
      />
      <div className="relative z-[2] mx-auto max-w-4xl px-4 text-center sm:px-6">
        <h2 className="fade-up text-3xl font-extrabold leading-tight tracking-tight md:text-5xl">
          <span className="gradient-text">{t.cta.title}</span>
        </h2>
        <p className="fade-up fade-up-d1 mx-auto mt-4 max-w-2xl text-base leading-relaxed text-foreground/75 md:text-lg">
          {t.cta.subtitle}
        </p>
        <div className="fade-up fade-up-d2 mt-8 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#mining"
            className="inline-flex items-center gap-2 rounded-full bg-[#c5ff41] px-7 py-3.5 text-base font-bold text-[#0a0a0b] transition-all hover:bg-[#d4ff6b] hover:shadow-[0_0_32px_rgba(197,255,65,0.5)]"
          >
            <Pickaxe className="h-5 w-5" aria-hidden />
            {t.cta.primary}
            <span className="rounded-full border border-[#0a0a0b]/30 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#0a0a0b]/75">
              {t.plannedBadge}
            </span>
          </a>
          <a
            href="#tokens"
            className="glass inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-base font-semibold text-foreground transition-colors hover:border-[rgba(197,255,65,0.45)] hover:text-[#c5ff41]"
          >
            {t.cta.secondary}
            <ArrowRight className="h-5 w-5" aria-hidden />
          </a>
        </div>
      </div>
    </section>
  );
}
