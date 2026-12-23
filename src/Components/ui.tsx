import type { ReactNode } from "react";
import type { ProjectLabel } from "../data/projects";
import { useEntranceOnScroll } from "../hooks/useEntranceOnScroll";

const REVEAL_HIDDEN = { opacity: "0", transform: "translateY(32px)" };

/** Elemento che appare con un fade-in verso l'alto quando entra nello schermo. */
export function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useEntranceOnScroll<HTMLDivElement>({
    hidden: REVEAL_HIDDEN,
    duration: 0.7,
    delay,
    easing: "cubic-bezier(0.21, 0.47, 0.32, 0.98)",
    margin: 80,
  });
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  center = true,
}: {
  eyebrow: string;
  title: ReactNode;
  subtitle?: string;
  center?: boolean;
}) {
  return (
    <Reveal className={center ? "text-center mx-auto max-w-3xl" : "max-w-xl"}>
      <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-sky-400">
        <span className="h-px w-6 bg-sky-400/60" />
        {eyebrow}
      </span>
      <h2 className="mt-4 text-3xl md:text-5xl font-semibold tracking-tight text-white leading-[1.1]">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-5 text-base md:text-lg text-slate-400 leading-relaxed">
          {subtitle}
        </p>
      )}
    </Reveal>
  );
}

export function GlassCard({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`relative rounded-2xl border border-white/10 bg-white/[0.03] backdrop-blur-xl shadow-[0_0_0_1px_rgba(255,255,255,0.02),0_20px_60px_-20px_rgba(0,0,0,0.6)] ${className}`}
    >
      {children}
    </div>
  );
}

/** Griglia di sfondo sfumata verso il basso, usata nelle sezioni hero. */
export function GridBackground({ size = 56 }: { size?: number }) {
  return (
    <div
      className="pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]"
      style={{
        backgroundImage:
          "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)",
        backgroundSize: `${size}px ${size}px`,
      }}
    />
  );
}

/** Intestazione standard delle pagine interne. `children` compare sotto il sottotitolo, es. i pulsanti. */
export function PageHero({
  eyebrow,
  title,
  subtitle,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  subtitle?: string;
  children?: ReactNode;
}) {
  return (
    <section className="relative">
      <GridBackground />
      <div className="pointer-events-none absolute left-1/2 top-[-260px] h-[520px] w-[860px] -translate-x-1/2 rounded-full bg-sky-500/15 blur-[140px]" />
      <div className="relative mx-auto max-w-6xl px-6 pt-10 md:pt-28 pb-12 text-center">
        <span className="enter-up [--enter-distance:16px] [animation-duration:0.6s] inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 text-sm text-slate-300 backdrop-blur">
          <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
          {eyebrow}
        </span>
        <h1 className="enter-up [animation-delay:0.1s] mx-auto mt-8 max-w-4xl text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-white leading-[1.05]">
          {title}
        </h1>
        {subtitle && (
          <p className="enter-up [animation-delay:0.2s] mx-auto mt-6 max-w-2xl text-lg text-slate-400 leading-relaxed">
            {subtitle}
          </p>
        )}
        {children && (
          <div className="enter-up [animation-delay:0.3s]">
            {children}
          </div>
        )}
      </div>
    </section>
  );
}

export function GradientText({ children }: { children: ReactNode }) {
  return (
    <span className="bg-linear-to-r from-sky-300 via-sky-400 to-indigo-400 bg-clip-text text-transparent">
      {children}
    </span>
  );
}

/** Etichetta che dice per chi è nato un progetto: prodotto proprio, progetto personale, concept o cliente. */
export function ProjectLabelBadge({ label }: { label: ProjectLabel }) {
  return (
    <span className="rounded-full border border-white/15 bg-white/[0.05] px-2.5 py-0.5 text-[11px] font-medium text-slate-200">
      {label}
    </span>
  );
}
