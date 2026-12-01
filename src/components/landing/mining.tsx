"use client";

import { FileText, Scale } from "lucide-react";
import { useT } from "@/lib/use-t";
import { SectionHeading } from "./shared";

export function Mining() {
  const t = useT();
  return (
    <section id="mining" className="relative scroll-mt-24 py-20 md:py-28">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t.mining.eyebrow}
          title={t.mining.title}
          subtitle={t.mining.subtitle}
        />

        {/* Как получать mGND */}
        <div className="fade-up mb-6 flex items-center gap-2.5">
          <span aria-hidden className="h-2 w-2 bg-[#c5ff41]" />
          <h3 className="font-mono text-sm font-semibold uppercase tracking-[0.18em] text-foreground">
            {t.mining.stepsTitle}
          </h3>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {t.mining.steps.map((step, i) => (
            <article
              key={step.title}
              className={`glass lift fade-up fade-up-d${(i % 5) + 1} flex flex-col rounded-lg p-5`}
            >
              <div className="flex items-start justify-between gap-2">
                <span className="tnum font-mono text-3xl font-extrabold leading-none text-[#c5ff41]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                {step.tag && (
                  <span className="rounded-md border border-[rgba(248,113,113,0.35)] bg-[rgba(248,113,113,0.1)] px-2 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#f87171]">
                    {step.tag}
                  </span>
                )}
              </div>
              <h4 className="mt-4 text-base font-bold uppercase leading-snug tracking-tight text-foreground">
                {step.title}
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-[#b1b2b8]">{step.desc}</p>
            </article>
          ))}
        </div>

        {/* Параметры */}
        <div className="glass fade-up mt-10 rounded-lg p-6 md:p-8">
          <div className="mb-6 flex items-center gap-2.5">
            <span aria-hidden className="h-2 w-2 bg-[#c5ff41]" />
            <h3 className="font-mono text-sm font-semibold uppercase tracking-[0.18em] text-foreground">
              {t.mining.paramsTitle}
            </h3>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 md:grid-cols-3">
            {t.mining.stats.map((s) => (
              <div key={s.k} className="rounded-lg border border-white/8 bg-[#0e0e0e] p-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#898a8a]">
                  {s.k}
                </p>
                <p className="tnum mt-1 font-mono text-lg font-bold text-[#22d1ee]">{s.v}</p>
              </div>
            ))}
          </div>
          <p className="mt-5 text-xs leading-relaxed text-[#898a8a]">{t.mining.disclaimer}</p>
        </div>

        {/* Правовой контур */}
        <div className="fade-up mt-8 rounded-lg border border-white/8 bg-[#0e0e0e] p-6 md:p-8">
          <div className="flex flex-wrap items-start gap-4">
            <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[#3b4725]">
              <Scale className="h-6 w-6 text-[#c5ff41]" aria-hidden />
            </div>
            <div className="min-w-0 flex-1">
              <h4 className="flex items-center gap-2 text-lg font-bold text-foreground">
                <FileText className="h-5 w-5 text-[#c5ff41]" aria-hidden />
                {t.mining.legalTitle}
              </h4>
              <p className="mt-2 max-w-4xl text-[15px] leading-relaxed text-[#b1b2b8]">
                {t.mining.legal}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {t.mining.badges.map((b) => (
                  <span
                    key={b}
                    className="rounded-full border border-[rgba(197,255,65,0.4)] px-3 py-1 font-mono text-xs font-semibold text-[#c5ff41]"
                  >
                    {b}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
