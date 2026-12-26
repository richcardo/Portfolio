import { Award, CalendarDays, Clock, ExternalLink } from "lucide-react";
import ProjectCard from "../Components/ProjectCard";
import Slider from "../Components/Slider";
import { GradientText, PageHero, Reveal, SectionHeader } from "../Components/ui";
import { certifications } from "../data/portfolio";
import { projects } from "../data/projects";
import { useLanguage } from "../i18n/useLanguage";

export default function Projects() {
  const { language, t } = useLanguage();
  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title={
          <>
            {t("Progetti che", "Projects that")}{" "}
            <GradientText>{t("risolvono problemi reali.", "solve real problems.")}</GradientText>
          </>
        }
        subtitle={t(
          "Gestionali, e-commerce e siti realizzati con React, Laravel e Tailwind CSS: ogni progetto nasce da un'esigenza concreta.",
          "Business software, online stores and websites built with React, Laravel and Tailwind CSS: every project starts from a real need.",
        )}
      />

      {/* -------------------------------------------------------- PROGETTI */}
      <section className="relative pb-24 md:pb-32">
        <div className="mx-auto grid max-w-6xl gap-5 px-6 md:grid-cols-2 lg:grid-cols-3">
          {projects[language].map((p, i) => (
            <Reveal key={p.slug} delay={i * 0.08}>
              <ProjectCard project={p} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* ------------------------------------------------------ FORMAZIONE */}
      <section className="relative border-t border-white/5 py-24 md:py-32">
        <div className="pointer-events-none absolute left-[-200px] top-1/3 h-[400px] w-[400px] rounded-full bg-indigo-500/10 blur-[120px]" />
        <div className="relative mx-auto max-w-6xl px-6">
          <SectionHeader
            eyebrow={t("Formazione", "Education")}
            title={t("Certificazioni.", "Certifications.")}
            subtitle={t(
              "I percorsi di formazione che hanno costruito le basi del mio lavoro da sviluppatore.",
              "The training that laid the foundations of my work as a developer.",
            )}
          />

          <div className="mt-16 grid gap-6 md:grid-cols-2">
            {certifications[language].map((c, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] transition duration-300 hover:border-sky-400/30">
                  <a
                    href={c.image}
                    target="_blank"
                    rel="noreferrer"
                    className="relative m-2 block overflow-hidden rounded-xl border border-white/5"
                    aria-label={t(`Apri l'attestato ${c.title}`, `Open the ${c.title} certificate`)}
                  >
                    <img
                      src={c.image}
                      alt={t(`Attestato ${c.title}`, `${c.title} certificate`)}
                      loading="lazy"
                      decoding="async"
                      className="aspect-[1.414] w-full object-cover transition duration-700 group-hover:scale-[1.03]"
                    />
                    <span className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/60 px-3 py-1 text-[11px] font-medium text-white opacity-0 backdrop-blur transition group-hover:opacity-100">
                      <ExternalLink size={12} /> {t("Apri", "Open")}
                    </span>
                  </a>
                  <div className="flex flex-1 flex-col px-6 pb-6 pt-4">
                    <div className="flex items-center gap-2 text-sm text-sky-300">
                      <Award size={16} />
                      {c.issuer}
                    </div>
                    <h3 className="mt-2 text-xl font-semibold text-white">{c.title}</h3>
                    <div className="mt-3 flex flex-wrap gap-4 text-xs text-slate-500">
                      <span className="inline-flex items-center gap-1.5">
                        <Clock size={13} /> {c.detail}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <CalendarDays size={13} /> {c.date}
                      </span>
                    </div>
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {c.topics.map((topic) => (
                        <li
                          key={topic}
                          className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-slate-300"
                        >
                          {topic}
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Slider />
    </>
  );
}
