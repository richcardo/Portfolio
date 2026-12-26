import { ArrowRight, ClipboardList, MessageCircle, ShoppingCart, Store, type LucideIcon } from "lucide-react";
import Hero from "../Components/Hero";
import PageLink from "../Components/PageLink";
import ProjectCard from "../Components/ProjectCard";
import { Reveal, SectionHeader } from "../Components/ui";
import { contacts, skills } from "../data/portfolio";
import { projects } from "../data/projects";
import type { Translate } from "../i18n/language";
import type { PagePath } from "../i18n/paths";
import { useLanguage } from "../i18n/useLanguage";
import pizzaTrackLogo from "../assets/projects/pizzatrack-logo.webp";

type HomeService = {
  icon: LucideIcon;
  title: string;
  audience: string;
  text: string;
  link: { to: PagePath; label: string };
};

const services = (t: Translate): HomeService[] => [
  {
    icon: Store,
    title: t("Siti web per attività locali", "Websites for local businesses"),
    audience: t("Per negozi, locali, studi e artigiani.", "For shops, restaurants, professional offices and artisans."),
    text: t(
      "Chi ti cerca su Google trova orari vecchi, o non ti trova. Con un sito tuo vede subito cosa fai, dove sei e come contattarti.",
      "People who look you up on Google find old opening hours, or don't find you at all. With your own website they see right away what you do, where you are and how to reach you.",
    ),
    link: { to: "/siti-web-ristoranti-cagliari", label: t("Vedi i siti per ristoranti", "See restaurant websites") },
  },
  {
    icon: ClipboardList,
    title: t("Gestionali su misura", "Custom software"),
    audience: t(
      "Per chi lavora ancora con carta, Excel o WhatsApp.",
      "For businesses still running on paper, Excel or WhatsApp.",
    ),
    text: t(
      "Ordini, clienti e incassi sono sparsi tra quaderni e chat. Li metto in un unico programma, costruito su come lavori tu.",
      "Orders, customers and payments are scattered across notebooks and chats. I bring them together in a single program, built around the way you work.",
    ),
    link: { to: "/gestionali-su-misura-cagliari", label: t("Scopri i gestionali", "Discover custom software") },
  },
  {
    icon: ShoppingCart,
    title: t("E-commerce", "Online stores"),
    audience: t("Per chi vende in negozio e vuole vendere anche online.", "For shops that want to sell online too."),
    text: t(
      "Rispondi a un messaggio alla volta per dire prezzi e disponibilità. Con un negozio online il cliente sceglie, paga e ordina da solo.",
      "You answer one message at a time about prices and availability. With an online store, customers choose, order and pay on their own.",
    ),
    link: { to: "/projects/velluto", label: t("Guarda un progetto dimostrativo", "See a demo project") },
  },
];

export default function Home() {
  const { language, t } = useLanguage();
  return (
    <>
      <Hero />

      {/* ---------------------------------------------------- COSA FACCIO */}
      <section className="relative border-t border-white/5 py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeader
            eyebrow={t("Cosa faccio", "What I do")}
            title={t("Di cosa ha bisogno la tua attività?", "What does your business need?")}
            subtitle={t(
              "Farti trovare, lavorare con più ordine o vendere online: parti dal problema che vuoi risolvere.",
              "Being found, working in a more organized way or selling online: start from the problem you want to solve.",
            )}
          />
          <div className="mt-16 grid gap-4 md:grid-cols-3">
            {services(t).map((s, i) => (
              <Reveal key={s.link.to} delay={i * 0.08}>
                <PageLink
                  to={s.link.to}
                  className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] p-7 transition duration-300 hover:border-sky-400/30 hover:bg-white/[0.04]"
                >
                  <div className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-sky-500/0 blur-3xl transition duration-500 group-hover:bg-sky-500/15" />
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-linear-to-b from-white/10 to-white/[0.02] text-sky-300">
                    <s.icon size={20} />
                  </div>
                  <h3 className="mt-6 text-lg font-semibold text-white">{s.title}</h3>
                  <p className="mt-2 text-sm font-medium leading-relaxed text-slate-200">{s.audience}</p>
                  <p className="mb-6 mt-2 text-sm leading-relaxed text-slate-400">{s.text}</p>
                  <span className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-sky-300">
                    {s.link.label}
                    <ArrowRight size={16} className="transition group-hover:translate-x-0.5" />
                  </span>
                </PageLink>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* -------------------------------------------- PROGETTI IN EVIDENZA */}
      <section className="relative border-t border-white/5 py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
            <SectionHeader
              center={false}
              eyebrow={t("Progetti", "Projects")}
              title={t("Lavori in evidenza.", "Featured work.")}
              subtitle={t(
                "Una selezione dei progetti che ho realizzato, dai gestionali agli e-commerce.",
                "A selection of the projects I have built, from business software to online stores.",
              )}
            />
            <Reveal>
              <PageLink
                to="/projects"
                className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/[0.08]"
              >
                {t("Tutti i progetti", "All projects")}
                <ArrowRight size={16} className="transition group-hover:translate-x-0.5" />
              </PageLink>
            </Reveal>
          </div>
          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {projects[language].map((p, i) => (
              <Reveal key={p.slug} delay={i * 0.08}>
                <ProjectCard project={p} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ PIZZATRACK SPOT */}
      <section className="relative border-t border-white/5 py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal>
            <PageLink
              to="/delivery-system"
              className="group relative block overflow-hidden rounded-3xl border border-white/10 bg-linear-to-br from-sky-500/15 via-[#0a1020] to-orange-500/10 p-8 md:p-14 transition hover:border-sky-400/30"
            >
              <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-sky-400/20 blur-[100px]" />
              <div className="pointer-events-none absolute -bottom-24 left-1/3 h-60 w-60 rounded-full bg-orange-400/10 blur-[100px]" />
              <div className="relative grid items-center gap-10 md:grid-cols-[auto_1fr_auto]">
                <img
                  src={pizzaTrackLogo}
                  alt={t("Logo PizzaTrack", "PizzaTrack logo")}
                  width={512}
                  height={512}
                  loading="lazy"
                  decoding="async"
                  className="h-24 w-24 rounded-3xl shadow-2xl shadow-sky-500/30 transition duration-500 group-hover:rotate-3 group-hover:scale-105"
                />
                <div>
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-400">
                    {t("Il mio prodotto", "My own product")}
                  </span>
                  <h2 className="mt-3 text-3xl md:text-4xl font-semibold tracking-tight text-white">PizzaTrack</h2>
                  <p className="mt-3 max-w-2xl text-slate-300 leading-relaxed">
                    {t(
                      "Il gestionale per pizzerie che traccia le consegne in tempo reale, mostra i rider sulla mappa e calcola in automatico gli incassi di fine serata, separando contanti e POS.",
                      "Software for pizzerias that tracks deliveries in real time, shows riders on the map and automatically adds up the night's takings, with cash and card payments kept separate.",
                    )}
                  </p>
                </div>
                <span className="inline-flex items-center gap-2 justify-self-start rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition group-hover:bg-slate-200 md:justify-self-end">
                  {t("Scopri PizzaTrack", "Discover PizzaTrack")}
                  <ArrowRight size={16} className="transition group-hover:translate-x-0.5" />
                </span>
              </div>
            </PageLink>
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------------------------ TECNOLOGIE */}
      <section className="relative border-t border-white/5 py-12">
        <div className="mx-auto max-w-6xl px-6 text-center">
          <h2 className="text-sm font-medium text-slate-400">{t("Le tecnologie che uso", "The technologies I use")}</h2>
          <ul className="mt-5 flex flex-wrap justify-center gap-2">
            {skills.map((skill) => (
              <li
                key={skill.name}
                className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs text-slate-300"
              >
                {skill.name}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ------------------------------------------------------------- CTA */}
      <section className="relative border-t border-white/5 py-24 md:py-32">
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[400px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky-500/10 blur-[140px]" />
        <div className="relative mx-auto max-w-3xl px-6 text-center">
          <SectionHeader
            eyebrow={t("Contatti", "Contact")}
            title={t("Hai un progetto in mente?", "Have a project in mind?")}
            subtitle={t(
              "Raccontami la tua idea: insieme troviamo la soluzione migliore per realizzarla.",
              "Tell me about your idea: together we'll find the best way to make it happen.",
            )}
          />
          <Reveal delay={0.1}>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
              <PageLink
                to="/contact"
                className="group inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-slate-900 transition hover:bg-slate-200"
              >
                {t("Scrivimi", "Write to me")}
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
