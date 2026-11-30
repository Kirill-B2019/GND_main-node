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

export function OctopusLogo({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-hidden>
      <circle cx="32" cy="26" r="12" fill="#C5FF41" />
      <circle cx="32" cy="26" r="12" stroke="#D4FF6B" strokeWidth="1.5" opacity="0.7" />
      <circle cx="28" cy="25" r="2" fill="#0A0A0B" />
      <circle cx="36" cy="25" r="2" fill="#0A0A0B" />
      <path d="M22 34 C 14 42, 10 48, 6 56" stroke="#C5FF41" strokeWidth="2.5" strokeLinecap="round" opacity="0.85" />
      <path d="M27 37 C 24 45, 23 50, 21 58" stroke="#2DD4BF" strokeWidth="2.5" strokeLinecap="round" opacity="0.85" />
      <path d="M37 37 C 40 45, 41 50, 43 58" stroke="#A78BFA" strokeWidth="2.5" strokeLinecap="round" opacity="0.85" />
      <path d="M42 34 C 50 42, 54 48, 58 56" stroke="#C5FF41" strokeWidth="2.5" strokeLinecap="round" opacity="0.85" />
      <circle cx="6" cy="56" r="3" fill="#C5FF41" />
      <circle cx="21" cy="58" r="3" fill="#2DD4BF" />
      <circle cx="43" cy="58" r="3" fill="#A78BFA" />
      <circle cx="58" cy="56" r="3" fill="#C5FF41" />
    </svg>
  );
}
