import { ArrowLeft, ArrowRight, CircleCheck, Info, MessageCircle } from "lucide-react";
import BrowserFrame from "../Components/BrowserFrame";
import PageLink from "../Components/PageLink";
import ProjectPicture from "../Components/ProjectPicture";
import { PageHero, Reveal, SectionHeader } from "../Components/ui";
import { contacts } from "../data/portfolio";
import { projects } from "../data/projects";
import { useLanguage } from "../i18n/useLanguage";
import NotFound from "./NotFound";

/** Pagina di dettaglio del progetto che ha questo `slug`. I testi arrivano da src/data/projects.ts. */
export default function ProjectDetail({ slug }: { slug: string }) {
  const { language, t } = useLanguage();
  const project = projects[language].find((p) => p.slug === slug);
  if (!project?.detail) return <NotFound />;
  const { title, label, image, detail } = project;

  return (
    <>
      <PageHero eyebrow={label} title={title} subtitle={detail.intro} />

      <section className="relative pb-24 md:pb-32">
        <div className="mx-auto max-w-5xl px-6">
          <PageLink
            to="/projects"
            className="mb-4 inline-flex items-center gap-2 py-2 text-sm text-slate-400 transition hover:text-white"
          >
            <ArrowLeft size={16} />
            {t("Tutti i progetti", "All projects")}
          </PageLink>
          <BrowserFrame label={title}>
            <ProjectPicture
              image={image}
              eager
              sizes="(min-width: 1024px) 976px, 100vw"
              className="h-full w-full object-cover object-top"
            />
          </BrowserFrame>
          {detail.note && (
            <p className="mt-5 flex items-start gap-3 rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3 text-sm leading-relaxed text-slate-400">
              <Info size={16} className="mt-1 flex-none text-sky-300" />
              {detail.note}
            </p>
          )}
        </div>
      </section>

      {/* --------------------------------------------- PROBLEMA E SOLUZIONE */}
      <section className="relative border-t border-white/5 py-24 md:py-32">
        <div className="mx-auto grid max-w-6xl gap-5 px-6 md:grid-cols-2">
          {[
            {
              heading: t("Il problema", "The problem"),
              paragraphs: detail.problem,
              style: "border-white/10 bg-white/[0.02]",
            },
            {
              heading: t("La soluzione", "The solution"),
              paragraphs: detail.solution,
              style: "border-sky-400/20 bg-linear-to-br from-sky-500/10 to-indigo-500/5",
            },
          ].map((block, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <div className={`h-full rounded-2xl border p-7 md:p-9 ${block.style}`}>
                <h2 className="text-2xl font-semibold tracking-tight text-white md:text-3xl">{block.heading}</h2>
                {block.paragraphs.map((paragraph) => (
                  <p key={paragraph} className="mt-4 leading-relaxed text-slate-300">
                    {paragraph}
                  </p>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* ------------------------------------------------------ FUNZIONALITÀ */}
      <section className="relative border-t border-white/5 py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeader
            eyebrow={t("Funzionalità", "Features")}
            title={t("Che cosa si può fare.", "What you can do with it.")}
          />
          <ul className="mt-16 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {detail.features.map((feature, i) => (
              <li key={i}>
                <Reveal delay={(i % 3) * 0.08} className="h-full">
                  <div className="h-full rounded-2xl border border-white/10 bg-white/[0.02] p-6">
                    <CircleCheck size={20} className="text-sky-300" />
                    <h3 className="mt-4 text-lg font-semibold text-white">{feature.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">{feature.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* -------------------------------------------------------- SCREENSHOT */}
      <section className="relative border-t border-white/5 py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeader
            eyebrow={t("Screenshot", "Screenshots")}
            title={t(`${title}, da vicino.`, `${title}, up close.`)}
            subtitle={t("Tocca un'immagine per aprirla a grandezza intera.", "Tap an image to open it full size.")}
          />
          <div className="mt-16 grid gap-x-5 gap-y-10 md:grid-cols-2">
            {detail.screenshots.map(({ image: shot, caption }, i) => {
              // Con un numero dispari di immagini la prima occupa tutta la riga, così la griglia resta piena
              const isWide = i === 0 && detail.screenshots.length % 2 === 1;
              return (
                <Reveal key={shot.src} className={isWide ? "md:col-span-2" : ""}>
                  <figure>
                    <a href={shot.src} target="_blank" rel="noreferrer" className="block transition hover:opacity-90">
                      <BrowserFrame label={title}>
                        <ProjectPicture
                          image={shot}
                          sizes={isWide ? "(min-width: 1152px) 1104px, 100vw" : "(min-width: 768px) 50vw, 100vw"}
                          className="h-full w-full object-cover object-top"
                        />
                      </BrowserFrame>
                    </a>
                    <figcaption className="mt-3 text-sm text-slate-400">{caption}</figcaption>
                  </figure>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* -------------------------------------------------------- TECNOLOGIE */}
      <section className="relative border-t border-white/5 py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeader
            eyebrow={t("Tecnologie", "Technologies")}
            title={t("Con che cosa è fatto.", "What it is built with.")}
          />
          <Reveal className="mt-16">
            <dl className="grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
              {detail.technologies.map((tech) => (
                <div key={tech.name} className="bg-[#080b13] p-6">
                  <dt className="font-semibold text-white">{tech.name}</dt>
                  <dd className="mt-1 text-sm leading-relaxed text-slate-400">
                    {t("Per", "For")} {tech.purpose}.
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      {/* --------------------------------------------------------------- CTA */}
      <section className="relative border-t border-white/5 py-24 md:py-32">
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[400px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky-500/10 blur-[140px]" />
        <div className="relative mx-auto max-w-3xl px-6 text-center">
          <SectionHeader
            eyebrow={t("Contatti", "Contact")}
            title={t("Vuoi qualcosa di simile per la tua attività?", "Want something like this for your business?")}
            subtitle={t(
              "Raccontami che cosa vendi e come lavori oggi: vediamo insieme che cosa ti serve davvero.",
              "Tell me what you sell and how you work today: we'll look together at what you really need.",
            )}
          />
          <Reveal delay={0.1}>
            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <PageLink
                to="/contact"
                className="group inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-slate-900 transition hover:bg-slate-200"
              >
                {t("Parliamo del tuo progetto", "Let's talk about your project")}
                <ArrowRight size={16} className="transition group-hover:translate-x-0.5" />
              </PageLink>
              <a
                href={contacts.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                <MessageCircle size={16} />
                WhatsApp
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
