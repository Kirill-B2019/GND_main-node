"use client";

import { useMemo, useState } from "react";
import {
  Coins,
  Flame,
  Gavel,
  Leaf,
  Layers,
  HeartHandshake,
  Pickaxe,
  PieChart,
  type LucideIcon,
} from "lucide-react";
import { useT } from "@/lib/use-t";
import { MeshBlobs, SectionHeading } from "./shared";

type TokenId = "gnd" | "gani" | "mgnd" | "ignd" | "gnd-rwa" | "gnd-eco" | "gnd-hum";
type Filter = "all" | "utility" | "governance" | "mining" | "rwa" | "eco" | "humanitarian";

const TOKEN_ICONS: Record<TokenId, LucideIcon> = {
  gnd: Coins,
  gani: Gavel,
  mgnd: Pickaxe,
  ignd: PieChart,
  "gnd-rwa": Layers,
  "gnd-eco": Leaf,
  "gnd-hum": HeartHandshake,
};

const TOKEN_COLORS: Record<TokenId, { text: string; bg: string; border: string }> = {
  gnd: { text: "#C5FF41", bg: "rgba(197,255,65,0.12)", border: "rgba(197,255,65,0.35)" },
  gani: { text: "#A78BFA", bg: "rgba(167,139,250,0.12)", border: "rgba(167,139,250,0.35)" },
  mgnd: { text: "#2DD4BF", bg: "rgba(45,212,191,0.12)", border: "rgba(45,212,191,0.35)" },
  ignd: { text: "#FBBF24", bg: "rgba(251,191,36,0.12)", border: "rgba(251,191,36,0.35)" },
  "gnd-rwa": { text: "#FB7185", bg: "rgba(251,113,133,0.12)", border: "rgba(251,113,133,0.35)" },
  "gnd-eco": { text: "#4ADE80", bg: "rgba(74,222,128,0.12)", border: "rgba(74,222,128,0.35)" },
  "gnd-hum": { text: "#22D3EE", bg: "rgba(34,211,238,0.12)", border: "rgba(34,211,238,0.35)" },
};

const FILTER_MAP: Record<Filter, TokenId[]> = {
  all: ["gnd", "gani", "mgnd", "ignd", "gnd-rwa", "gnd-eco", "gnd-hum"],
  utility: ["gnd"],
  governance: ["gani"],
  mining: ["mgnd"],
  rwa: ["ignd", "gnd-rwa"],
  eco: ["gnd-eco"],
  humanitarian: ["gnd-hum"],
};

export function Tokenomics() {
  const t = useT();
  const [filter, setFilter] = useState<Filter>("all");

  const filterKeys = Object.keys(t.tokens.filters) as Filter[];
  const visible = useMemo(
    () =>
      t.tokens.items.filter((item) =>
        (FILTER_MAP[filter] as TokenId[]).includes(item.id as TokenId)
      ),
    [t.tokens.items, filter]
  );

  return (
    <section id="tokens" className="relative scroll-mt-24 py-20 md:py-28">
      <MeshBlobs variant="violet" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow={t.tokens.eyebrow}
          title={t.tokens.title}
          subtitle={t.tokens.subtitle}
        />

        {/* Фильтр категорий */}
        <div
          className="mb-10 flex flex-wrap justify-center gap-2"
          role="tablist"
          aria-label={t.tokens.eyebrow}
        >
          {filterKeys.map((key) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={filter === key}
              onClick={() => setFilter(key)}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition-all ${
                filter === key
                  ? "bg-[#c5ff41] text-[#0a0a0b] shadow-[0_0_20px_rgba(197,255,65,0.35)]"
                  : "glass text-muted-foreground hover:border-[rgba(197,255,65,0.4)] hover:text-[#c5ff41]"
              }`}
            >
              {t.tokens.filters[key]}
            </button>
          ))}
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {visible.map((token, i) => {
            const id = token.id as TokenId;
            const Icon = TOKEN_ICONS[id];
            const color = TOKEN_COLORS[id];
            return (
              <article
                key={token.id}
                className={`glass lift fade-up fade-up-d${(i % 6) + 1} flex flex-col rounded-2xl p-6`}
                style={{ borderColor: color.border }}
              >
                <div className="mb-4 flex items-center justify-between">
                  <div
                    className="inline-flex h-12 w-12 items-center justify-center rounded-xl"
                    style={{ background: color.bg }}
                  >
                    <Icon className="h-6 w-6" style={{ color: color.text }} aria-hidden />
                  </div>
                  <span
                    className="rounded-full px-3 py-1 text-xs font-bold"
                    style={{ background: color.bg, color: color.text }}
                  >
                    {token.role}
                  </span>
                </div>
                <h3 className="font-mono text-2xl font-extrabold" style={{ color: color.text }}>
                  {token.name}
                </h3>
                <p className="mt-2 flex-1 text-[15px] leading-relaxed text-muted-foreground">
                  {token.desc}
                </p>
                <dl className="mt-4 grid gap-2 border-t border-[rgba(197,255,65,0.1)] pt-4">
                  {token.props.map((p) => (
                    <div key={p.k} className="flex items-center justify-between gap-3 text-sm">
                      <dt className="text-muted-foreground">{p.k}</dt>
                      <dd className="tnum text-right font-mono font-semibold text-foreground">
                        {p.v}
                      </dd>
                    </div>
                  ))}
                </dl>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
