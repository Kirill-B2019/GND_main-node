"use client";

import { Gauge, Lock } from "lucide-react";
import { useT } from "@/lib/use-t";
import { MeshBlobs, SectionHeading } from "./shared";

export function Specs() {
  const t = useT();
  return (
    <section id="specs" className="relative scroll-mt-24 py-20 md:py-28">
      <MeshBlobs variant="teal" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t.specs.eyebrow}
          title={t.specs.title}
          subtitle={t.specs.subtitle}
        />

        <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-6">
          {t.specs.kpis.map((kpi, i) => (
            <div
              key={kpi.label}
              className={`glass lift fade-up fade-up-d${(i % 6) + 1} rounded-2xl p-5 text-center`}
            >
              <p className="tnum font-mono text-2xl font-extrabold text-[#c5ff41] md:text-3xl">
                {kpi.value}
              </p>
              <p className="mt-1 text-sm font-bold text-foreground">{kpi.label}</p>
              <p className="mt-0.5 text-xs text-muted-foreground">{kpi.desc}</p>
            </div>
          ))}
        </div>

        <div className="glass fade-up mt-10 rounded-3xl p-6 md:p-8">
          <div className="mb-6 flex items-center gap-3">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[rgba(197,255,65,0.12)]">
              <Lock className="h-5 w-5 text-[#c5ff41]" aria-hidden />
            </div>
            <div>
              <h3 className="text-lg font-bold text-foreground md:text-xl">
                {t.specs.gost.title}
              </h3>
              <p className="text-sm text-muted-foreground">{t.specs.gost.subtitle}</p>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {t.specs.gost.items.map((g) => (
              <div
                key={g.name}
                className="rounded-2xl border border-[rgba(197,255,65,0.12)] bg-[rgba(17,17,18,0.5)] p-4"
              >
                <p className="font-mono text-sm font-bold text-[#c5ff41]">{g.name}</p>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {g.desc}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-6 flex items-center gap-2 text-sm text-muted-foreground">
            <Gauge className="h-4 w-4 text-[#c5ff41]" aria-hidden />
            <span>ГОСТ Р 34.10 · 34.11 · 34.12 — сквозная криптография протокола</span>
          </div>
        </div>
      </div>
    </section>
  );
}
