"use client";

import {
  BrainCircuit,
  ChevronRight,
  Database,
  Gauge,
  Network,
  Route,
  ScanSearch,
  ShieldCheck,
  SlidersHorizontal,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { useT } from "@/lib/use-t";
import { SectionHeading } from "./shared";

const ICONS: LucideIcon[] = [
  Network,
  ScanSearch,
  Route,
  Gauge,
  BrainCircuit,
  ShieldCheck,
];

/* Иконки шагов схемы «Как AI управляет сетью» */
const FLOW_ICONS: LucideIcon[] = [
  Database,
  BrainCircuit,
  SlidersHorizontal,
  Zap,
];

export function Ai() {
  const t = useT();
  return (
    <section id="ai" className="relative scroll-mt-24 py-20 md:py-28">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t.ai.eyebrow}
          title={t.ai.title}
          subtitle={t.ai.subtitle}
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {t.ai.items.map((item, i) => {
            const Icon = ICONS[i % ICONS.length];
            return (
              <article
                key={item.title}
                className={`glass lift fade-up fade-up-d${(i % 6) + 1} rounded-lg p-6`}
              >
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-[rgba(34,209,238,0.12)]">
                  <Icon className="h-6 w-6 text-[#22d1ee]" aria-hidden />
                </div>
                <h3 className="text-lg font-bold leading-snug text-foreground">
                  {item.title}
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">
                  {item.desc}
                </p>
              </article>
            );
          })}
        </div>

        {/* Схема: как AI управляет сетью — плоский пайплайн 01 → 04 */}
        <div className="glass fade-up mt-10 rounded-lg p-6 md:p-8">
          <h3 className="mb-8 text-center text-xl font-bold text-foreground md:mb-10 md:text-2xl">
            {t.ai.flowTitle}
          </h3>

          {/* Десктоп: горизонтальный пайплайн с бегущим сигналом */}
          <div className="relative hidden md:block">
            {/* трасса между чипами + три бегущих сигнала */}
            <div
              aria-hidden
              className="absolute left-[12.5%] right-[12.5%] top-7 h-px -translate-y-1/2 bg-[rgba(34,209,238,0.28)]"
            >
              <span className="flow-signal" />
              <span className="flow-signal flow-signal-2" />
              <span className="flow-signal flow-signal-3" />
            </div>
            {/* шевроны направления на границах колонок */}
            {[25, 50, 75].map((p) => (
              <span
                key={p}
                aria-hidden
                className="absolute top-7 -translate-x-1/2 -translate-y-1/2 bg-[#1e1e1e] px-1"
                style={{ left: `${p}%` }}
              >
                <ChevronRight className="h-4 w-4 text-[rgba(34,209,238,0.65)]" />
              </span>
            ))}
            <ol className="relative grid grid-cols-4 gap-4">
              {t.ai.flow.map((f, i) => {
                const Icon = FLOW_ICONS[i % FLOW_ICONS.length];
                return (
                  <li
                    key={f.title}
                    className="flex flex-col items-center text-center"
                  >
                    <div className="relative flex h-14 w-14 items-center justify-center rounded-lg border border-[rgba(34,209,238,0.35)] bg-[#0e0e0e]">
                      <Icon className="h-6 w-6 text-[#22d1ee]" aria-hidden />
                      <span className="tnum absolute -right-2.5 -top-2.5 rounded-md border border-white/12 bg-[#2b2c2d] px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[#22d1ee]">
                        0{i + 1}
                      </span>
                    </div>
                    <p className="mt-4 text-base font-bold text-foreground">
                      {f.title}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {f.desc}
                    </p>
                  </li>
                );
              })}
            </ol>
          </div>

          {/* Мобайл: вертикальный таймлайн */}
          <ol className="space-y-6 md:hidden">
            {t.ai.flow.map((f, i) => {
              const Icon = FLOW_ICONS[i % FLOW_ICONS.length];
              return (
                <li key={f.title} className="relative flex items-start gap-4">
                  {i < t.ai.flow.length - 1 && (
                    <span
                      aria-hidden
                      className="absolute -bottom-6 left-[27px] top-14 w-px bg-[rgba(34,209,238,0.28)]"
                    />
                  )}
                  <div className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-lg border border-[rgba(34,209,238,0.35)] bg-[#0e0e0e]">
                    <Icon className="h-6 w-6 text-[#22d1ee]" aria-hidden />
                    <span className="tnum absolute -right-2.5 -top-2.5 rounded-md border border-white/12 bg-[#2b2c2d] px-1.5 py-0.5 font-mono text-[10px] font-semibold text-[#22d1ee]">
                      0{i + 1}
                    </span>
                  </div>
                  <div className="pt-1">
                    <p className="text-base font-bold text-foreground">
                      {f.title}
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                      {f.desc}
                    </p>
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
