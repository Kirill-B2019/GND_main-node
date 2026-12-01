"use client";

import { CheckCircle2, Clock, CircleDashed } from "lucide-react";
import { useT } from "@/lib/use-t";
import { SectionHeading } from "./shared";

/** Статус фазы по индексу: 0–3 готово, 4 в работе, 5–6 запланировано */
function phaseStatus(index: number): "done" | "progress" | "planned" {
  if (index <= 3) return "done";
  if (index === 4) return "progress";
  return "planned";
}

export function Roadmap() {
  const t = useT();
  return (
    <section id="roadmap" className="relative scroll-mt-24 py-20 md:py-28">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t.roadmap.eyebrow}
          title={t.roadmap.title}
          subtitle={t.roadmap.subtitle}
        />

        <div className="relative mx-auto max-w-4xl">
          {/* Вертикальная линия */}
          <div
            aria-hidden
            className="absolute left-[19px] top-2 bottom-2 w-px bg-white/12 md:left-1/2"
          />
          <div className="flex flex-col gap-6">
            {t.roadmap.phases.map((phase, i) => {
              const status = phaseStatus(i);
              const left = i % 2 === 0;
              return (
                <div
                  key={phase.title}
                  className={`fade-up fade-up-d${(i % 6) + 1} relative flex ${left ? "md:flex-row" : "md:flex-row-reverse"} items-start gap-4`}
                >
                  {/* Иконка статуса на линии */}
                  <div className="relative z-10 shrink-0 md:absolute md:left-1/2 md:-translate-x-1/2">
                    <div
                      className={`flex h-10 w-10 items-center justify-center rounded-full border ${
                        status === "done"
                          ? "border-[rgba(197,255,65,0.5)] bg-[rgba(197,255,65,0.12)] text-[#c5ff41]"
                          : status === "progress"
                            ? "border-[rgba(34,209,238,0.5)] bg-[rgba(34,209,238,0.12)] text-[#22d1ee]"
                            : "border-[rgba(177,178,184,0.35)] bg-[rgba(177,178,184,0.08)] text-[#b1b2b8]"
                      }`}
                    >
                      {status === "done" ? (
                        <CheckCircle2 className="h-5 w-5" aria-hidden />
                      ) : status === "progress" ? (
                        <Clock className="h-5 w-5" aria-hidden />
                      ) : (
                        <CircleDashed className="h-5 w-5" aria-hidden />
                      )}
                    </div>
                  </div>
                  {/* Карточка */}
                  <article
                    className={`glass lift w-full rounded-lg p-5 md:w-[calc(50%-3rem)] ${left ? "md:mr-auto" : "md:ml-auto"}`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="tnum font-mono text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                        {phase.period}
                      </span>
                      <span
                        className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                          status === "done"
                            ? "bg-[rgba(197,255,65,0.12)] text-[#c5ff41]"
                            : status === "progress"
                              ? "bg-[rgba(34,209,238,0.12)] text-[#22d1ee]"
                              : "bg-[rgba(177,178,184,0.1)] text-[#b1b2b8]"
                        }`}
                      >
                        {t.roadmap.statuses[status]}
                      </span>
                    </div>
                    <h3 className="mt-2 text-lg font-bold leading-snug text-foreground">
                      {phase.title}
                    </h3>
                    <p className="mt-1.5 text-[15px] leading-relaxed text-muted-foreground">
                      {phase.desc}
                    </p>
                  </article>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
