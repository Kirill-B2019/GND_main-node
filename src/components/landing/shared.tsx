import Image from "next/image";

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
 * Логотип блокчейна GANYMEDE (планета с сетью узлов).
 * PNG с прозрачным фоном — единый фон страницы #191919
 * (источник: aml.gnd-net.com/images/logo-gnd.png).
 */
export function GndLogo({
  className = "h-9 w-9",
  priority = false,
}: {
  className?: string;
  priority?: boolean;
}) {
  return (
    <Image
      src="/logo-gnd-mark.png"
      alt=""
      aria-hidden
      width={104}
      height={104}
      priority={priority}
      className={`${className} object-contain`}
    />
  );
}
