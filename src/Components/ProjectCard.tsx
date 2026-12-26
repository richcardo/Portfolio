import type { ReactNode } from "react";
import { ArrowRight, ArrowUpRight, Code2 } from "lucide-react";
import { skills } from "../data/portfolio";
import type { Project } from "../data/projects";
import { useLanguage } from "../i18n/useLanguage";
import BrowserFrame from "./BrowserFrame";
import PageLink from "./PageLink";
import ProjectPicture from "./ProjectPicture";
import { ProjectLabelBadge } from "./ui";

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
      <ProjectPicture
        image={project.image}
        className="relative h-1/2 w-auto rounded-2xl shadow-2xl shadow-sky-500/30 transition duration-500 group-hover:scale-105"
      />
    </div>
  );
}

/** Pulsante della card. `after:inset-0` estende l'area cliccabile a tutta la card. */
function CardLink({ project }: { project: Project }) {
  const { t } = useLanguage();
  const { link, title } = project;
  if (!link)
    return (
      <p className="rounded-xl border border-dashed border-white/10 px-4 py-2.5 text-center text-sm text-slate-400">
        {t("Demo non disponibile online", "No online demo available")}
      </p>
    );

  const className =
    "inline-flex w-full items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-white transition after:absolute after:inset-0 after:rounded-2xl group-hover:border-sky-400/30 group-hover:bg-sky-400/10 focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-sky-400";

  if (link.type === "page")
    return (
      <PageLink to={link.to} className={className}>
        {link.text ?? t(`Scopri ${title}`, `Discover ${title}`)}
        <ArrowRight size={15} className="transition group-hover:translate-x-0.5" />
      </PageLink>
    );

  const external = (icon: ReactNode, text: string) => (
    <a href={link.href} target="_blank" rel="noreferrer" className={className}>
      {icon}
      {text}
      <ArrowUpRight size={15} className="transition group-hover:translate-x-0.5" />
    </a>
  );
  return link.type === "code"
    ? external(<Code2 size={15} />, t("Guarda il codice su GitHub", "See the code on GitHub"))
    : external(null, t(`Visita il sito di ${title}`, `Visit the ${title} website`));
}

export default function ProjectCard({ project }: { project: Project }) {
  const { t } = useLanguage();
  const visibleLogos = project.logos.slice(0, 5);
  const hiddenLogos = project.logos.length - visibleLogos.length;
  const hoverStyle = project.link
    ? "group hover:border-sky-400/30 hover:bg-white/[0.04] md:hover:-translate-y-1 md:hover:shadow-[0_30px_80px_-30px_rgba(56,189,248,0.35)]"
    : "";

  return (
    <article
      className={`relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] transition duration-300 ${hoverStyle}`}
    >
      <div className="p-2">
        <BrowserFrame label={project.title}>
          {project.cover === "logo" ? (
            <LogoCover project={project} />
          ) : (
            <ProjectPicture
              image={project.image}
              sizes="(min-width: 1024px) 360px, (min-width: 768px) 50vw, 100vw"
              className="h-full w-full object-cover object-left-top transition duration-700 group-hover:scale-105"
            />
          )}
        </BrowserFrame>
      </div>

      <div className="flex flex-1 flex-col px-5 pb-5 pt-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-xl font-semibold text-white">{project.title}</h3>
          <ProjectLabelBadge label={project.label} />
        </div>

        <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-400">{project.description}</p>

        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label={t("Tecnologie principali", "Main technologies")}>
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="rounded-full border border-sky-400/20 bg-sky-400/10 px-2.5 py-0.5 text-[11px] font-medium text-sky-200"
            >
              {tag}
            </li>
          ))}
        </ul>

        <div className="mt-5 flex flex-col gap-4 border-t border-white/5 pt-5">
          <div className="flex items-center gap-3">
            <div className="flex -space-x-2">
              {visibleLogos.map((name) => (
                <span
                  key={name}
                  className="flex h-8 w-8 items-center justify-center overflow-hidden rounded-full border-2 border-[#0b0e16] bg-white p-1"
                >
                  <img
                    src={skills.find((s) => s.name === name)?.logo}
                    alt={t(`Logo ${name}`, `${name} logo`)}
                    width={24}
                    height={24}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-contain"
                  />
                </span>
              ))}
            </div>
            {hiddenLogos > 0 && (
              <span className="text-xs text-slate-400">
                +{hiddenLogos} {t("tecnologie", "technologies")}
              </span>
            )}
          </div>
          <CardLink project={project} />
        </div>
      </div>
    </article>
  );
}
