"use client";

import { OctopusLogo } from "./shared";
import { useT } from "@/lib/use-t";

export function Footer() {
  const t = useT();
  const productLinks = [
    { label: t.brand, href: "#hero" },
    { label: t.nav.tokens, href: "#tokens" },
    { label: t.nav.mining, href: "#mining" },
    { label: t.nav.ecosystem, href: "#ecosystem" },
  ];
  const networkLinks = [
    { label: t.nav.architecture, href: "#architecture" },
    { label: t.nav.ai, href: "#ai" },
    { label: t.nav.sharding, href: "#sharding" },
    { label: t.nav.bridges, href: "#bridges" },
    { label: t.nav.roadmap, href: "#roadmap" },
  ];

  return (
    <footer className="mt-auto border-t border-[rgba(197,255,65,0.14)] bg-[rgba(20,20,22,0.85)] pb-[env(safe-area-inset-bottom)]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          {/* Бренд */}
          <div>
            <div className="flex items-center gap-3">
              <OctopusLogo className="h-9 w-9" />
              <span className="flex flex-col leading-none">
                <span className="text-lg font-extrabold text-foreground">{t.brand}</span>
                <span className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#c5ff41]">
                  {t.brandSub}
                </span>
              </span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground">
              {t.footer.tagline}
            </p>
          </div>

          {/* Продукты */}
          <nav aria-label={t.footer.products}>
            <h3 className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#c5ff41]">
              {t.footer.products}
            </h3>
            <ul className="space-y-2">
              {productLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-[#c5ff41]"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Сеть */}
          <nav aria-label={t.footer.network}>
            <h3 className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#c5ff41]">
              {t.footer.network}
            </h3>
            <ul className="space-y-2">
              {networkLinks.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="text-sm text-muted-foreground transition-colors hover:text-[#c5ff41]"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Правовое поле */}
          <div>
            <h3 className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#c5ff41]">
              {t.footer.legal}
            </h3>
            <ul className="space-y-2">
              {t.footer.legalLinks.map((label) => (
                <li key={label} className="text-sm text-muted-foreground">
                  {label}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="divider-glow mt-10" aria-hidden />
        <div className="mt-6 flex flex-col items-center justify-between gap-3 sm:flex-row">
          <p className="text-sm text-muted-foreground">© {new Date().getFullYear()} {t.footer.copyright}</p>
          <p className="font-mono text-xs text-muted-foreground">{t.footer.signature}</p>
        </div>
      </div>
    </footer>
  );
}
