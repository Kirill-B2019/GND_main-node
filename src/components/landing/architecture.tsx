"use client";

import { Layers3 } from "lucide-react";
import { useT } from "@/lib/use-t";
import { MeshBlobs, SectionHeading } from "./shared";

const LAYER_STYLES: Record<string, { border: string; bg: string; text: string }> = {
  violet: { border: "rgba(167,139,250,0.4)", bg: "rgba(167,139,250,0.1)", text: "#a78bfa" },
  teal: { border: "rgba(45,212,191,0.4)", bg: "rgba(45,212,191,0.1)", text: "#2dd4bf" },
  lime: { border: "rgba(197,255,65,0.4)", bg: "rgba(197,255,65,0.1)", text: "#c5ff41" },
  amber: { border: "rgba(251,191,36,0.4)", bg: "rgba(251,191,36,0.1)", text: "#fbbf24" },
  rose: { border: "rgba(251,113,133,0.4)", bg: "rgba(251,113,133,0.1)", text: "#fb7185" },
};

export function Architecture() {
  const t = useT();
  return (
    <section id="architecture" className="relative scroll-mt-24 py-20 md:py-28">
      <MeshBlobs variant="mixed" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t.architecture.eyebrow}
          title={t.architecture.title}
          subtitle={t.architecture.subtitle}
        />

        <div className="mx-auto flex max-w-3xl flex-col gap-3">
          {t.architecture.layers.map((layer, i) => {
            const style = LAYER_STYLES[layer.color] ?? LAYER_STYLES.lime;
            return (
              <div
                key={layer.name}
                className={`glass lift fade-up fade-up-d${(i % 5) + 1} flex items-center gap-4 rounded-2xl border p-5 md:p-6`}
                style={{ borderColor: style.border, background: style.bg }}
              >
                <div
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl"
                  style={{ background: "rgba(17,17,18,0.5)" }}
                >
                  <Layers3 className="h-5 w-5" style={{ color: style.text }} aria-hidden />
                </div>
                <div className="min-w-0">
                  <h3
                    className="font-mono text-base font-extrabold md:text-lg"
                    style={{ color: style.text }}
                  >
                    {layer.name}
                  </h3>
                  <p className="mt-0.5 text-sm leading-relaxed text-foreground/75 md:text-[15px]">
                    {layer.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
