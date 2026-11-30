"use client";

import {
  Atom,
  Building2,
  ChartCandlestick,
  Landmark,
  FlaskConical,
  Store,
  type LucideIcon,
} from "lucide-react";
import { useT } from "@/lib/use-t";
import { MeshBlobs, SectionHeading } from "./shared";

const ICONS: LucideIcon[] = [
  Atom,
  Building2,
  ChartCandlestick,
  Landmark,
  Store,
  FlaskConical,
];

export function Ecosystem() {
  const t = useT();
  return (
    <section id="ecosystem" className="relative scroll-mt-24 py-20 md:py-28">
      <MeshBlobs variant="violet" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t.ecosystem.eyebrow}
          title={t.ecosystem.title}
          subtitle={t.ecosystem.subtitle}
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {t.ecosystem.items.map((item, i) => {
            const Icon = ICONS[i % ICONS.length];
            return (
              <article
                key={item.name}
                className={`glass lift fade-up fade-up-d${(i % 6) + 1} rounded-2xl p-6`}
              >
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[rgba(197,255,65,0.12)]">
                  <Icon className="h-6 w-6 text-[#c5ff41]" aria-hidden />
                </div>
                <h3 className="text-xl font-extrabold text-foreground">{item.name}</h3>
                <p className="mt-0.5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#c5ff41]">
                  {item.role}
                </p>
                <p className="mt-2 text-[15px] leading-relaxed text-muted-foreground">
                  {item.desc}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
