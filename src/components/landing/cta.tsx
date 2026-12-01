"use client";

import { ArrowRight, Pickaxe } from "lucide-react";
import { useT } from "@/lib/use-t";

export function Cta() {
  const t = useT();
  return (
    <section id="cta" className="py-24 md:py-32">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="fade-up rounded-lg border border-white/8 bg-[#0e0e0e] p-8 text-center md:p-14">
          <h2 className="text-3xl font-extrabold uppercase leading-tight tracking-tight text-foreground md:text-5xl">
            <span className="gradient-text">{t.cta.title}</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#b1b2b8] md:text-lg">
            {t.cta.subtitle}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#mining"
              className="inline-flex items-center gap-2 rounded-md bg-[#c5ff41] px-7 py-3.5 text-base font-bold text-[#0e0e0e] transition-colors hover:bg-[#d4ff6b]"
            >
              <Pickaxe className="h-5 w-5" aria-hidden />
              {t.cta.primary}
              <span className="rounded-full border border-[#0e0e0e]/30 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#0e0e0e]/75">
                {t.plannedBadge}
              </span>
            </a>
            <a
              href="#tokens"
              className="inline-flex items-center gap-2 rounded-md border border-white/12 px-7 py-3.5 text-base font-semibold text-foreground transition-colors hover:border-white/30 hover:text-[#c5ff41]"
            >
              {t.cta.secondary}
              <ArrowRight className="h-5 w-5" aria-hidden />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
