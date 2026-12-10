import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "../data/portfolio";

function CardShell({ project, children }: { project: Project; children: ReactNode }) {
  const cls =
    "group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] transition duration-300 hover:-translate-y-1 hover:border-sky-400/30 hover:bg-white/[0.04] hover:shadow-[0_30px_80px_-30px_rgba(56,189,248,0.35)]";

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

export default function ProjectCard({ project }: { project: Project }) {
  const cta = project.to ? "Scopri il progetto" : project.href ? "Visita il sito" : null;

  return (
    <CardShell project={project}>
      <div className="relative m-2 aspect-[16/10] overflow-hidden rounded-xl border border-white/5 bg-[#0a1020]">
        <img
          src={project.image}
          alt={`Anteprima di ${project.title}`}
          className="h-full w-full object-cover object-top transition duration-700 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-linear-to-t from-[#05070d]/70 via-transparent to-transparent" />
        <div className="absolute left-3 top-3 flex gap-1.5">
          {project.tags.map((t) => (
            <span
              key={t}
              className="rounded-full border border-white/15 bg-black/50 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur"
            >
              {t}
            </span>
          ))}
        </div>
      </div>

      <div className="flex flex-1 flex-col px-5 pb-5 pt-3">
        <h3 className="text-xl font-semibold text-white">{project.title}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-400">{project.description}</p>

        <div className="mt-5 flex items-center justify-between gap-4">
          <div className="flex -space-x-2">
            {project.logos.slice(0, 6).map((logo, i) => (
              <span
                key={i}
                className="flex h-8 w-8 items-center justify-center overflow-hidden rounded-full border-2 border-[#0b0e16] bg-white p-1"
              >
                <img src={logo} alt="" className="h-full w-full object-contain" />
              </span>
            ))}
            {project.logos.length > 6 && (
              <span className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#0b0e16] bg-slate-800 text-[10px] font-semibold text-slate-300">
                +{project.logos.length - 6}
              </span>
            )}
          </div>
          {cta && (
            <span className="inline-flex shrink-0 items-center gap-1 text-sm font-medium text-sky-300 transition group-hover:text-sky-200">
              {cta}
              <ArrowUpRight size={15} className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </span>
          )}
        </div>
      </div>
    </CardShell>
  );
}
