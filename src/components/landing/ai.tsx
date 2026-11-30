"use client";

import {
  ArrowRight,
  BrainCircuit,
  Gauge,
  Network,
  Route,
  ScanSearch,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import { useT } from "@/lib/use-t";
import { MeshBlobs, SectionHeading } from "./shared";

const ICONS: LucideIcon[] = [
  Network,
  ScanSearch,
  Route,
  Gauge,
  BrainCircuit,
  ShieldCheck,
];

export function Ai() {
  const t = useT();
  return (
    <section id="ai" className="relative scroll-mt-24 py-20 md:py-28">
      <MeshBlobs variant="teal" />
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
                className={`glass lift fade-up fade-up-d${(i % 6) + 1} rounded-2xl p-6`}
              >
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[rgba(167,139,250,0.14)]">
                  <Icon className="h-6 w-6 text-[#a78bfa]" aria-hidden />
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

        {/* Схема: как AI управляет сетью */}
        <div className="glass fade-up mt-10 rounded-3xl p-6 md:p-8">
          <h3 className="mb-6 text-center text-xl font-bold text-foreground md:text-2xl">
            {t.ai.flowTitle}
          </h3>
          <div className="grid items-center gap-3 md:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr]">
            {t.ai.flow.map((f, i) => (
              <div key={f.title} className="contents">
                <div className="rounded-2xl border border-[rgba(167,139,250,0.3)] bg-[rgba(167,139,250,0.08)] p-4 text-center">
                  <p className="text-sm font-bold text-[#a78bfa] md:text-base">{f.title}</p>
                  <p className="mt-1 text-xs text-muted-foreground md:text-sm">{f.desc}</p>
                </div>
                {i < t.ai.flow.length - 1 && (
                  <ArrowRight
                    className="mx-auto hidden h-5 w-5 rotate-90 text-[rgba(167,139,250,0.6)] md:mx-0 md:rotate-0"
                    aria-hidden
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
