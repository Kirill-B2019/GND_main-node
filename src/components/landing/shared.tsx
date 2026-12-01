import {
  LOGO_GANIMED_SRC,
  LOGO_GANIMED_WIDTH,
  LOGO_GANIMED_HEIGHT,
} from "@/lib/logo-ganimed";

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
}) {
  return (
    <div className="fade-up mx-auto mb-12 max-w-3xl text-center md:mb-16">
      <p className="mb-4 inline-flex items-center gap-2.5 font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#c5ff41]">
        <span aria-hidden className="h-2 w-2 bg-[#c5ff41]" />
        {eyebrow}
      </p>
      <h2 className="text-3xl font-extrabold uppercase leading-tight tracking-tight text-foreground md:text-5xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#b1b2b8] md:text-lg">
          {subtitle}
        </p>
      )}
    </div>
  );
}

/**
 * Логотип блокчейна ГАНИМЕД (планета с сетью узлов).
 * Официальный PNG (upload/logoGanimed.png), встроен data-URI — см. src/lib/logo-ganimed.ts.
 * Прозрачный фон, единый с фоном страницы #191919.
 */
export function GndLogo({
  className = "h-9 w-9",
  priority = false,
}: {
  className?: string;
  priority?: boolean;
}) {
  return (
    <img
      src={LOGO_GANIMED_SRC}
      alt=""
      aria-hidden
      width={LOGO_GANIMED_WIDTH}
      height={LOGO_GANIMED_HEIGHT}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      className={`${className} object-contain`}
    />
  );
}
