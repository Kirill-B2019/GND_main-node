"use client";

import {
  BadgeCheck,
  FileText,
  Network,
  Pickaxe,
  Scale,
  Stamp,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { useT } from "@/lib/use-t";
import { MeshBlobs, SectionHeading } from "./shared";

const STEP_ICONS: LucideIcon[] = [Network, Wallet, Pickaxe, Stamp, BadgeCheck];

export function Mining() {
  const t = useT();
  return (
    <section id="mining" className="relative scroll-mt-24 py-20 md:py-28">
      <MeshBlobs variant="mixed" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t.mining.eyebrow}
          title={t.mining.title}
          subtitle={t.mining.subtitle}
        />

        {/* Шаги майнинга */}
        <h3 className="fade-up mb-6 text-center text-xl font-bold text-foreground md:text-2xl">
          {t.mining.stepsTitle}
        </h3>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {t.mining.steps.map((step, i) => {
            const Icon = STEP_ICONS[i % STEP_ICONS.length];
            return (
              <article
                key={step.title}
                className={`glass lift fade-up fade-up-d${(i % 5) + 1} relative rounded-2xl p-5`}
              >
                <span className="tnum absolute right-4 top-4 font-mono text-3xl font-extrabold text-[rgba(197,255,65,0.18)]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="mb-3 inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[rgba(45,212,191,0.14)]">
                  <Icon className="h-5 w-5 text-[#2dd4bf]" aria-hidden />
                </div>
                <h4 className="text-base font-bold leading-snug text-foreground">
                  {step.title}
                </h4>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {step.desc}
                </p>
              </article>
            );
          })}
        </div>

        {/* Характеристики майнинга */}
        <div className="glass fade-up mt-8 grid gap-3 rounded-3xl p-6 sm:grid-cols-2 md:grid-cols-3 md:p-8">
          {t.mining.stats.map((s) => (
            <div
              key={s.k}
              className="rounded-2xl border border-[rgba(45,212,191,0.16)] bg-[rgba(10,10,11,0.4)] p-4"
            >
              <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-muted-foreground">
                {s.k}
              </p>
              <p className="tnum mt-1 font-mono text-lg font-bold text-[#2dd4bf]">{s.v}</p>
            </div>
          ))}
        </div>

        {/* Правовой контур */}
        <div className="fade-up mt-8 rounded-3xl border border-[rgba(197,255,65,0.25)] bg-[rgba(197,255,65,0.06)] p-6 md:p-8">
          <div className="flex flex-wrap items-start gap-4">
            <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[rgba(197,255,65,0.14)]">
              <Scale className="h-6 w-6 text-[#c5ff41]" aria-hidden />
            </div>
            <div className="min-w-0 flex-1">
              <h4 className="flex items-center gap-2 text-lg font-bold text-foreground">
                <FileText className="h-5 w-5 text-[#c5ff41]" aria-hidden />
                {t.mining.legalTitle}
              </h4>
              <p className="mt-2 max-w-4xl text-[15px] leading-relaxed text-foreground/80">
                {t.mining.legal}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {t.mining.badges.map((b) => (
                  <span
                    key={b}
                    className="rounded-full border border-[rgba(197,255,65,0.35)] px-3 py-1 font-mono text-xs font-semibold text-[#c5ff41]"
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
