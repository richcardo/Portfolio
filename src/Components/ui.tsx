import type { ReactNode } from "react";
import { motion } from "framer-motion";
import type { ProjectLabel } from "../data/projects";

/** Elemento che appare con un fade-in verso l'alto quando entra nel viewport. */
export function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.7, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
      className={className}
    >
      {children}
    </motion.div>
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
      <div className="relative mx-auto max-w-6xl px-6 pt-20 md:pt-28 pb-12 text-center">
        <motion.span
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 text-sm text-slate-300 backdrop-blur"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
          {eyebrow}
        </motion.span>
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="mx-auto mt-8 max-w-4xl text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-white leading-[1.05]"
        >
          {title}
        </motion.h1>
        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mx-auto mt-6 max-w-2xl text-lg text-slate-400 leading-relaxed"
          >
            {subtitle}
          </motion.p>
        )}
        {children && (
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            {children}
          </motion.div>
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
