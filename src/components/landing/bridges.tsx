"use client";

import { ArrowLeftRight, CheckCircle2, Clock } from "lucide-react";
import { useT } from "@/lib/use-t";
import { MeshBlobs, SectionHeading } from "./shared";

export function Bridges() {
  const t = useT();
  return (
    <section id="bridges" className="relative scroll-mt-24 py-20 md:py-28">
      <MeshBlobs variant="violet" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t.bridges.eyebrow}
          title={t.bridges.title}
          subtitle={t.bridges.subtitle}
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {t.bridges.items.map((b, i) => {
            const planned = b.status.toLowerCase().includes("заплан") || b.status.toLowerCase().includes("plan");
            return (
              <article
                key={b.name}
                className={`glass lift fade-up fade-up-d${(i % 4) + 1} flex flex-col rounded-2xl p-6`}
              >
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[rgba(197,255,65,0.12)]">
                  <ArrowLeftRight className="h-6 w-6 text-[#c5ff41]" aria-hidden />
                </div>
                <h3 className="font-mono text-lg font-extrabold text-foreground">{b.name}</h3>
                <span
                  className={`mt-2 inline-flex w-fit items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold ${
                    planned
                      ? "bg-[rgba(251,191,36,0.12)] text-[#fbbf24]"
                      : "bg-[rgba(74,222,128,0.12)] text-[#4ade80]"
                  }`}
                >
                  {planned ? (
                    <Clock className="h-3.5 w-3.5" aria-hidden />
                  ) : (
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden />
                  )}
                  {b.status}
                </span>
                <p className="mt-3 flex-1 text-[15px] leading-relaxed text-muted-foreground">
                  {b.desc}
                </p>
              </article>
            );
          })}
        </div>

        <div className="glass fade-up mt-8 grid grid-cols-2 gap-4 rounded-3xl p-6 md:grid-cols-4 md:p-8">
          {t.bridges.stats.map((s) => (
            <div key={s.k} className="text-center">
              <p className="tnum font-mono text-2xl font-extrabold text-[#c5ff41] md:text-3xl">
                {s.v}
              </p>
              <p className="mt-1 text-sm font-medium text-muted-foreground">{s.k}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
