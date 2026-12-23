import { Link } from "react-router-dom";
import { ArrowRight, ClipboardList, MessageCircle, ShoppingCart, Store } from "lucide-react";
import Hero from "../Components/Hero";
import ProjectCard from "../Components/ProjectCard";
import { Reveal, SectionHeader } from "../Components/ui";
import { contacts, skills } from "../data/portfolio";
import { projects } from "../data/projects";
import pizzaTrackLogo from "../assets/projects/pizzatrack-logo.webp";

const services = [
  {
    icon: Store,
    title: "Siti web per attività locali",
    audience: "Per negozi, locali, studi e artigiani.",
    text: "Chi ti cerca su Google trova orari vecchi, o non ti trova. Con un sito tuo vede subito cosa fai, dove sei e come contattarti.",
    link: { to: "/siti-web-ristoranti-cagliari", label: "Vedi i siti per ristoranti" },
  },
  {
    icon: ClipboardList,
    title: "Gestionali su misura",
    audience: "Per chi lavora ancora con carta, Excel o WhatsApp.",
    text: "Ordini, clienti e incassi sono sparsi tra quaderni e chat. Li metto in un unico programma, costruito su come lavori tu.",
    link: { to: "/gestionali-su-misura-cagliari", label: "Scopri i gestionali" },
  },
  {
    icon: ShoppingCart,
    title: "E-commerce",
    audience: "Per chi vende in negozio e vuole vendere anche online.",
    text: "Rispondi a un messaggio alla volta per dire prezzi e disponibilità. Con un negozio online il cliente sceglie, paga e ordina da solo.",
    link: { to: "/projects/velluto", label: "Guarda un progetto dimostrativo" },
  },
];

export default function Home() {
  return (
    <>
      <Hero />

      {/* ---------------------------------------------------- COSA FACCIO */}
      <section className="relative border-t border-white/5 py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-6">
          <SectionHeader
            eyebrow="Cosa faccio"
            title="Di cosa ha bisogno la tua attività?"
            subtitle="Farti trovare, lavorare con più ordine o vendere online: parti dal problema che vuoi risolvere."
          />
          <div className="mt-16 grid gap-4 md:grid-cols-3">
            {services.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.08}>
                <Link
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
                </Link>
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
              eyebrow="Progetti"
              title="Lavori in evidenza."
              subtitle="Una selezione dei progetti che ho realizzato, dai gestionali agli e-commerce."
            />
            <Reveal>
              <Link
                to="/projects"
                className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/[0.08]"
              >
                Tutti i progetti
                <ArrowRight size={16} className="transition group-hover:translate-x-0.5" />
              </Link>
            </Reveal>
          </div>
          <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.08}>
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
            <Link
              to="/delivery-system"
              className="group relative block overflow-hidden rounded-3xl border border-white/10 bg-linear-to-br from-sky-500/15 via-[#0a1020] to-orange-500/10 p-8 md:p-14 transition hover:border-sky-400/30"
            >
              <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-sky-400/20 blur-[100px]" />
              <div className="pointer-events-none absolute -bottom-24 left-1/3 h-60 w-60 rounded-full bg-orange-400/10 blur-[100px]" />
              <div className="relative grid items-center gap-10 md:grid-cols-[auto_1fr_auto]">
                <img
                  src={pizzaTrackLogo}
                  alt="Logo PizzaTrack"
                  width={512}
                  height={512}
                  loading="lazy"
                  decoding="async"
                  className="h-24 w-24 rounded-3xl shadow-2xl shadow-sky-500/30 transition duration-500 group-hover:rotate-3 group-hover:scale-105"
                />
                <div>
                  <span className="text-xs font-semibold uppercase tracking-[0.2em] text-sky-400">
                    Il mio prodotto
                  </span>
                  <h2 className="mt-3 text-3xl md:text-4xl font-semibold tracking-tight text-white">
                    PizzaTrack
                  </h2>
                  <p className="mt-3 max-w-2xl text-slate-300 leading-relaxed">
                    Il gestionale per pizzerie che traccia le consegne in tempo reale, mostra i rider sulla mappa e
                    calcola in automatico gli incassi di fine serata, separando contanti e POS.
                  </p>
                </div>
                <span className="inline-flex items-center gap-2 justify-self-start rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition group-hover:bg-slate-200 md:justify-self-end">
                  Scopri PizzaTrack
                  <ArrowRight size={16} className="transition group-hover:translate-x-0.5" />
                </span>
              </div>
            </Link>
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------------------------ TECNOLOGIE */}
      <section className="relative border-t border-white/5 py-12">
        <div className="mx-auto max-w-6xl px-6 text-center">
          <h2 className="text-sm font-medium text-slate-400">Le tecnologie che uso</h2>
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
            eyebrow="Contatti"
            title="Hai un progetto in mente?"
            subtitle="Raccontami la tua idea: insieme troviamo la soluzione migliore per realizzarla."
          />
          <Reveal delay={0.1}>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
              <Link
                to="/contact"
                className="group inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-slate-900 transition hover:bg-slate-200"
              >
                Scrivimi
                <ArrowRight size={16} className="transition group-hover:translate-x-0.5" />
              </Link>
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
