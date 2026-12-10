import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { Project } from "../data/portfolio";

const positionClass = {
  top: "object-top",
  center: "object-center",
  "left-top": "object-left-top",
} as const;

function CardShell({ project, children }: { project: Project; children: ReactNode }) {
  const cls =
    "group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] transition duration-300 hover:border-sky-400/30 hover:bg-white/[0.04] md:hover:-translate-y-1 md:hover:shadow-[0_30px_80px_-30px_rgba(56,189,248,0.35)]";

  if (project.to)
    return (
      <Link to={project.to} className={cls}>
        {children}
      </Link>
    );
  if (project.href)
    return (
      <a href={project.href} target="_blank" rel="noreferrer" className={cls}>
        {children}
      </a>
    );
  return <div className={cls}>{children}</div>;
}

/** Cornice browser comune a tutte le copertine, così le card hanno la stessa altezza. */
function BrowserFrame({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="overflow-hidden rounded-xl border border-white/10 bg-[#0a1020]">
      <div className="flex items-center gap-1.5 border-b border-white/10 bg-white/[0.03] px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-red-400/70" />
        <span className="h-2 w-2 rounded-full bg-amber-400/70" />
        <span className="h-2 w-2 rounded-full bg-emerald-400/70" />
        <span className="ml-2 truncate rounded-md bg-black/30 px-2 py-0.5 text-[10px] text-slate-500">{label}</span>
      </div>
      <div className="relative aspect-[16/10] overflow-hidden">{children}</div>
    </div>
  );
}

/** Logo centrato su sfondo sfumato (per progetti senza uno screenshot adatto). */
function LogoCover({ project }: { project: Project }) {
  return (
    <div className="flex h-full w-full items-center justify-center bg-linear-to-br from-sky-500/25 via-[#0a1020] to-indigo-500/20">
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />
      <div className="absolute h-32 w-32 rounded-full bg-sky-400/30 blur-3xl" />
      <img
        src={project.image}
        alt={`Logo ${project.title}`}
        loading="lazy"
        decoding="async"
        className="relative h-1/2 w-auto rounded-2xl shadow-2xl shadow-sky-500/30 transition duration-500 group-hover:scale-105"
      />
    </div>
  );
}

function ScreenshotCover({ project }: { project: Project }) {
  return (
    <img
      src={project.image}
      alt={`Anteprima di ${project.title}`}
      loading="lazy"
      decoding="async"
      className={`h-full w-full object-cover ${positionClass[project.imagePosition ?? "top"]} transition duration-700 group-hover:scale-105`}
    />
  );
}

export default function ProjectCard({ project }: { project: Project }) {
  const cta = project.to ? "Scopri il progetto" : project.href ? "Visita il sito" : null;
  const CtaIcon = project.to ? ArrowRight : ArrowUpRight;
  const visibleLogos = project.logos.slice(0, 5);
  const hiddenLogos = project.logos.length - visibleLogos.length;

  return (
    <CardShell project={project}>
      <div className="p-2">
        <BrowserFrame label={project.url ?? project.title}>
          {project.cover === "logo" ? <LogoCover project={project} /> : <ScreenshotCover project={project} />}
        </BrowserFrame>
      </div>

      <div className="flex flex-1 flex-col px-5 pb-5 pt-3">
        <h3 className="text-xl font-semibold text-white">{project.title}</h3>

        <ul className="mt-3 flex flex-wrap gap-1.5">
          {project.tags.map((t) => (
            <li
              key={t}
              className="rounded-full border border-sky-400/20 bg-sky-400/10 px-2.5 py-0.5 text-[11px] font-medium text-sky-200"
            >
              {t}
            </li>
          ))}
        </ul>

        <p className="mt-4 flex-1 text-sm leading-relaxed text-slate-400">{project.description}</p>

        <div className="mt-5 flex flex-col gap-4 border-t border-white/5 pt-5">
          <div className="flex items-center gap-3">
            <div className="flex -space-x-2">
              {visibleLogos.map((logo, i) => (
                <span
                  key={i}
                  className="flex h-8 w-8 items-center justify-center overflow-hidden rounded-full border-2 border-[#0b0e16] bg-white p-1"
                >
                  <img src={logo} alt="" loading="lazy" className="h-full w-full object-contain" />
                </span>
              ))}
            </div>
            {hiddenLogos > 0 && <span className="text-xs text-slate-500">+{hiddenLogos} tecnologie</span>}
          </div>

          {cta && (
            <span className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-white transition group-hover:border-sky-400/30 group-hover:bg-sky-400/10">
              {cta}
              <CtaIcon size={15} className="transition group-hover:translate-x-0.5" />
            </span>
          )}
        </div>
      </div>
    </CardShell>
  );
}
