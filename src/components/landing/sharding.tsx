"use client";

import { Hexagon } from "lucide-react";
import { useT } from "@/lib/use-t";
import { MeshBlobs, SectionHeading } from "./shared";

export function Sharding() {
  const t = useT();
  const shards = ["S1", "S2", "S3", "S4", "S5", "S6"];
  return (
    <section id="sharding" className="relative scroll-mt-24 py-20 md:py-28">
      <MeshBlobs variant="lime" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t.sharding.eyebrow}
          title={t.sharding.title}
          subtitle={t.sharding.subtitle}
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {t.sharding.specs.map((s, i) => (
            <div
              key={s.k}
              className={`glass lift fade-up fade-up-d${(i % 6) + 1} flex items-center justify-between gap-3 rounded-2xl p-5`}
            >
              <span className="text-sm font-medium text-muted-foreground">{s.k}</span>
              <span className="tnum font-mono text-sm font-bold text-[#c5ff41]">{s.v}</span>
            </div>
          ))}
        </div>

        {/* Схема Beacon */}
        <div className="glass fade-up mt-10 rounded-3xl p-6 md:p-10">
          <h3 className="mb-8 text-center text-xl font-bold text-foreground md:text-2xl">
            {t.sharding.beaconTitle}
          </h3>
          <div className="flex flex-col items-center justify-center gap-6 md:flex-row md:gap-4">
            <div className="grid grid-cols-3 gap-3">
              {shards.map((s, i) => (
                <div
                  key={s}
                  className={`fade-up fade-up-d${(i % 6) + 1} flex h-14 w-14 flex-col items-center justify-center rounded-xl border border-[rgba(197,255,65,0.3)] bg-[rgba(197,255,65,0.08)] font-mono text-sm font-bold text-[#c5ff41]`}
                >
                  <Hexagon className="mb-0.5 h-3.5 w-3.5" aria-hidden />
                  {s}
                </div>
              ))}
            </div>
            <div
              aria-hidden
              className="hidden h-px w-10 bg-gradient-to-r from-[rgba(197,255,65,0.6)] to-[rgba(167,139,250,0.6)] md:block"
            />
            <div className="flex flex-col items-center gap-2 rounded-2xl border border-[rgba(167,139,250,0.4)] bg-[rgba(167,139,250,0.1)] px-8 py-5 text-center">
              <span className="font-mono text-lg font-extrabold text-[#a78bfa]">Beacon</span>
              <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">
                {t.sharding.beaconDesc}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
