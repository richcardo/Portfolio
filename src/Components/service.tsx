import type { ReactNode } from "react";
import { ArrowRight, ChevronDown, MessageCircle, type LucideIcon } from "lucide-react";
import { whatsappLink } from "../data/portfolio";
import { useLanguage } from "../i18n/useLanguage";
import PageLink from "./PageLink";
import { Reveal, SectionHeader } from "./ui";

/** Sezioni condivise dalle pagine dei servizi (gestionali su misura e siti per ristoranti). */

export type ServiceItem = { icon: LucideIcon; title: string; text: ReactNode };

/**
 * Pulsanti "Richiedi un preventivo" e WhatsApp. `whatsappMessage` è il testo già scritto quando si apre la chat.
 * `startingPrice`, in euro, compare sotto i pulsanti; se è null o manca non si mostra nulla.
 */
export function QuoteButtons({
  whatsappMessage,
  startingPrice,
}: {
  whatsappMessage: string;
  startingPrice?: number | null;
}) {
  const { t } = useLanguage();
  return (
    <>
      <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <PageLink
          to="/contact"
          className="group inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-slate-900 transition hover:bg-slate-200"
        >
          {t("Richiedi un preventivo", "Request a quote")}
          <ArrowRight size={16} className="transition group-hover:translate-x-0.5" />
        </PageLink>
        <a
          href={whatsappLink(whatsappMessage)}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
        >
          <MessageCircle size={16} />
          {t("Scrivimi su WhatsApp", "Message me on WhatsApp")}
        </a>
      </div>
      {startingPrice && (
        <p className="mt-5 text-center text-sm text-slate-300">
          {t(
            `A partire da ${startingPrice.toLocaleString("it-IT")} €`,
            `From €${startingPrice.toLocaleString("en-US")}`,
          )}
        </p>
      )}
    </>
  );
}

export function ServiceSection({ children }: { children: ReactNode }) {
  return (
    <section className="relative border-t border-white/5 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">{children}</div>
    </section>
  );
}

/** Griglia di card con icona, titolo e testo. */
export function ServiceCards({ items, columns = 2 }: { items: ServiceItem[]; columns?: 2 | 3 }) {
  return (
    <ul className={`mt-14 grid gap-4 md:grid-cols-2 ${columns === 3 ? "lg:grid-cols-3" : ""}`}>
      {items.map((item, i) => (
        <li key={i}>
          <Reveal delay={(i % columns) * 0.08} className="h-full">
            <div className="h-full rounded-2xl border border-white/10 bg-white/[0.02] p-7">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-linear-to-b from-white/10 to-white/[0.02] text-sky-300">
                <item.icon size={20} />
              </div>
              <h3 className="mt-5 text-lg font-semibold text-white">{item.title}</h3>
              <p className="mt-2 leading-relaxed text-slate-400">{item.text}</p>
            </div>
          </Reveal>
        </li>
      ))}
    </ul>
  );
}

/** I passi del lavoro, numerati nell'ordine in cui avvengono. */
export function ServiceSteps({ steps }: { steps: { title: string; text: string }[] }) {
  return (
    <ol className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {steps.map((step, i) => (
        <li key={i}>
          <Reveal delay={i * 0.08} className="h-full">
            <div className="h-full rounded-2xl border border-white/10 bg-white/[0.02] p-6">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-400/10 font-semibold text-sky-300 ring-1 ring-inset ring-sky-400/20">
                {i + 1}
              </span>
              <h3 className="mt-5 font-semibold text-white">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">{step.text}</p>
            </div>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}

/** Domande frequenti: ogni risposta si apre toccando la domanda. */
export function ServiceFaq({ items }: { items: { question: string; answer: string }[] }) {
  const { t } = useLanguage();
  return (
    <ServiceSection>
      <SectionHeader
        eyebrow={t("Domande frequenti", "FAQ")}
        title={t("Forse te lo stai chiedendo.", "You might be wondering.")}
      />
      <Reveal className="mx-auto mt-14 max-w-3xl space-y-3">
        {items.map(({ question, answer }, i) => (
          <details key={i} className="group rounded-2xl border border-white/10 bg-white/[0.02]">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 font-medium text-white md:px-6 [&::-webkit-details-marker]:hidden">
              {question}
              <ChevronDown size={18} className="shrink-0 text-sky-300 transition group-open:rotate-180" />
            </summary>
            <p className="px-5 pb-5 leading-relaxed text-slate-400 md:px-6">{answer}</p>
          </details>
        ))}
      </Reveal>
    </ServiceSection>
  );
}

/** Invito finale a scrivere, con gli stessi pulsanti mostrati in cima alla pagina. */
export function ServiceClosing({
  title,
  subtitle,
  whatsappMessage,
}: {
  title: string;
  subtitle: string;
  whatsappMessage: string;
}) {
  const { t } = useLanguage();
  return (
    <section className="relative border-t border-white/5 py-24 md:py-32">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[400px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky-500/10 blur-[140px]" />
      <div className="relative mx-auto max-w-3xl px-6">
        <SectionHeader eyebrow={t("Contatti", "Contact")} title={title} subtitle={subtitle} />
        <Reveal delay={0.1}>
          <QuoteButtons whatsappMessage={whatsappMessage} />
        </Reveal>
      </div>
    </section>
  );
}
