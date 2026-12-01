"use client";

import { ArrowRight, Radar } from "lucide-react";
import { useT } from "@/lib/use-t";
import { GndLogo } from "./shared";
import {
  HERO_ART_SRC,
  HERO_ART_WIDTH,
  HERO_ART_HEIGHT,
} from "@/lib/hero-art";

export function Hero() {
  const t = useT();
  return (
    <section
      id="hero"
      className="relative flex min-h-[92vh] items-center overflow-hidden pt-28 pb-20"
    >
      <div className="relative z-[2] mx-auto grid w-full max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:px-8">
        {/* Текстовая колонка */}
        <div>
          {/* Логотип блокчейна ГАНИМЕД — планета с сетью узлов */}
          <GndLogo className="fade-up mb-6 h-16 w-16 md:h-24 md:w-24" priority />

          <div className="fade-up mb-6 inline-flex items-center gap-2.5 rounded-full border border-white/10 px-4 py-2">
            <span className="pulse-dot h-2 w-2 rounded-full bg-[#c5ff41]" aria-hidden />
            <span className="text-sm font-semibold text-foreground">{t.hero.badge}</span>
          </div>

          <h1 className="fade-up fade-up-d1 text-5xl font-extrabold uppercase tracking-tight text-foreground md:text-7xl">
            {t.hero.title}
          </h1>
          <p className="fade-up fade-up-d2 mt-3 text-xl font-semibold text-[#c5ff41] md:text-2xl">
            {t.hero.subtitle}
          </p>
          <p className="fade-up fade-up-d3 mt-5 max-w-2xl text-base leading-relaxed text-[#b1b2b8] md:text-lg">
            {t.hero.tagline}
          </p>

          <div className="fade-up fade-up-d4 mt-8 flex flex-wrap items-center gap-4">
            <a
              href="https://scan.gnd-net.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md bg-[#c5ff41] px-7 py-3.5 text-base font-bold text-[#0e0e0e] transition-colors hover:bg-[#d4ff6b]"
            >
              <Radar className="h-5 w-5" aria-hidden />
              {t.hero.ctaPrimary}
            </a>
            <a
              href="#tokens"
              className="inline-flex items-center gap-2 rounded-md border border-white/12 px-7 py-3.5 text-base font-semibold text-foreground transition-colors hover:border-white/30 hover:text-[#c5ff41]"
            >
              {t.hero.ctaSecondary}
              <ArrowRight className="h-5 w-5" aria-hidden />
            </a>
          </div>

          <div className="fade-up fade-up-d5 mt-10 grid grid-cols-2 gap-3 md:grid-cols-4">
            {t.hero.status.map((s) => (
              <div key={s.label} className="rounded-lg border border-white/8 bg-[#1e1e1e] px-4 py-3">
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#898a8a]">
                  {s.label}
                </p>
                <p className="tnum mt-1 font-mono text-sm font-semibold text-[#c5ff41]">
                  {s.value}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Арт: токены GND и GANI (как на nexus-invest.fund/ganimed).
            Встроен data-URI — см. src/lib/hero-art.ts. */}
        <div className="fade-up fade-up-d2 hidden lg:block">
          <img
            src={HERO_ART_SRC}
            alt="Токены GND и GANI"
            width={HERO_ART_WIDTH}
            height={HERO_ART_HEIGHT}
            fetchPriority="high"
            decoding="async"
            className="mx-auto h-auto w-full max-w-[560px] object-contain"
          />
        </div>
      </div>
    </section>
  );
}