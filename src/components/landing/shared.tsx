import Image from "next/image";

export function MeshBlobs({
  variant = "lime",
}: {
  variant?: "lime" | "teal" | "violet" | "mixed";
}) {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {variant === "lime" && (
        <>
          <div className="mesh-blob mesh-blob-lime left-[-120px] top-[-80px] h-96 w-96" />
          <div className="mesh-blob mesh-blob-teal right-[-100px] bottom-[-60px] h-80 w-80 [animation-delay:-6s]" />
        </>
      )}
      {variant === "teal" && (
        <>
          <div className="mesh-blob mesh-blob-teal left-[-100px] top-[20%] h-80 w-80" />
          <div className="mesh-blob mesh-blob-violet right-[-120px] bottom-[10%] h-96 w-96 [animation-delay:-10s]" />
        </>
      )}
      {variant === "violet" && (
        <>
          <div className="mesh-blob mesh-blob-violet right-[-100px] top-[-60px] h-80 w-80" />
          <div className="mesh-blob mesh-blob-lime left-[-80px] bottom-[-80px] h-72 w-72 [animation-delay:-14s]" />
        </>
      )}
      {variant === "mixed" && (
        <>
          <div className="mesh-blob mesh-blob-lime left-[10%] top-[-100px] h-72 w-72" />
          <div className="mesh-blob mesh-blob-teal right-[5%] top-[30%] h-72 w-72 [animation-delay:-8s]" />
          <div className="mesh-blob mesh-blob-violet left-[35%] bottom-[-120px] h-80 w-80 [animation-delay:-16s]" />
        </>
      )}
    </div>
  );
}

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
      <p className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.22em] text-[#c5ff41]">
        {eyebrow}
      </p>
      <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-foreground md:text-5xl">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-base leading-relaxed text-foreground/70 md:text-lg">
          {subtitle}
        </p>
      )}
    </div>
  );
}

/**
 * Логотип блокчейна GANYMEDE (планета с сетью узлов).
 * PNG с прозрачным фоном — единый фон страницы #1d1d1d совпадает
 * с фоном оригинального лого (aml.gnd-net.com/images/logo-gnd.png).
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
