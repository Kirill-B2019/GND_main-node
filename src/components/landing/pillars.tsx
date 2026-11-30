"use client";

import {
  Boxes,
  Brain,
  Building2,
  Cpu,
  ShieldCheck,
  Vote,
  type LucideIcon,
} from "lucide-react";
import { useT } from "@/lib/use-t";
import { MeshBlobs, SectionHeading } from "./shared";

const ICONS: LucideIcon[] = [Building2, ShieldCheck, Vote, Brain, Boxes, Cpu];

export function Pillars() {
  const t = useT();
  return (
    <section id="pillars" className="relative scroll-mt-24 py-20 md:py-28">
      <MeshBlobs variant="lime" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t.pillars.eyebrow}
          title={t.pillars.title}
          subtitle={t.pillars.subtitle}
        />
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {t.pillars.items.map((item, i) => {
            const Icon = ICONS[i % ICONS.length];
            return (
              <article
                key={item.title}
                className={`glass lift fade-up fade-up-d${(i % 6) + 1} rounded-2xl p-6`}
              >
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[rgba(197,255,65,0.12)]">
                  <Icon className="h-6 w-6 text-[#c5ff41]" aria-hidden />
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
      </div>
    </section>
  );
}
