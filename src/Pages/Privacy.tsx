import type { ReactNode } from "react";
import { PageHero } from "../Components/ui";
import { vatNumber } from "../data/business";
import { contacts } from "../data/portfolio";
import { availableUses, isMeasurementConfigured, openCookieBanner } from "../measurement";

/** Da aggiornare a ogni modifica del testo. */
const LAST_UPDATE = "23 dicembre 2026";

const linkCls = "text-sky-300 underline underline-offset-4 transition hover:text-white";

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="text-xl font-semibold text-white md:text-2xl">{title}</h2>
      <div className="mt-4 space-y-4 leading-relaxed text-slate-300">{children}</div>
    </section>
  );
}

function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className={linkCls}>
      {children}
    </a>
  );
}

/**
 * Pagina /privacy. Descrive i servizi che il sito usa davvero: va aggiornata se cambia il servizio che spedisce
 * i messaggi del form (Contact.tsx), l'hosting, i font (index.html) o la misurazione (measurement.ts).
 * La parte su Google Analytics e Google Ads compare solo se in business.ts c'è il codice corrispondente.
 */
export default function Privacy() {
  return (
    <>
      <PageHero
        eyebrow="Privacy e cookie"
        title="Come uso i tuoi dati."
        subtitle="Quali dati raccoglie questo sito, perché e per quanto tempo."
      />

      <div className="mx-auto max-w-3xl space-y-12 px-6 pb-24 md:pb-32">
        <Section title="Chi è il titolare">
          <p>
            Il titolare del trattamento è Riccardo Cardia, Cagliari{vatNumber && `, partita IVA ${vatNumber}`}. Per
            qualsiasi domanda sui tuoi dati scrivi a{" "}
            <a href={`mailto:${contacts.email}`} className={linkCls}>
              {contacts.email}
            </a>
            .
          </p>
        </Section>

        <Section title="Quando mi scrivi">
          <p>
            Con il modulo di contatto ricevo nome, email e messaggio e, se li indichi, telefono e tipo di attività. Li
            uso solo per risponderti e prepararti un preventivo. La base giuridica è la tua richiesta, cioè le misure
            precontrattuali previste dall'art. 6, par. 1, lett. b del GDPR. Senza nome, email e messaggio non posso
            risponderti; gli altri dati sono facoltativi.
          </p>
          <p>
            Il modulo è gestito da Web3Forms, un servizio di Web3Creative, società con sede in India che usa server
            anche negli Stati Uniti. I tuoi dati possono quindi essere trattati fuori dall'Unione Europea. Web3Forms mi
            invia il messaggio via email e ne conserva una copia, a cui può aggiungere indirizzo IP, tipo di browser,
            ora di invio e pagina di provenienza. Trovi i dettagli nella{" "}
            <ExternalLink href="https://web3forms.com/privacy">privacy policy di Web3Forms</ExternalLink>.
          </p>
          <p>
            Se mi scrivi via email, il messaggio passa da Cloudflare, che lo inoltra alla mia casella. Se mi contatti su
            WhatsApp, vale anche l'
            <ExternalLink href="https://www.whatsapp.com/legal/privacy-policy-eea">informativa di WhatsApp</ExternalLink>
            .
          </p>
        </Section>

        <Section title="Quando visiti il sito">
          <p>
            Il sito è ospitato da Vercel, che riceve dati tecnici come indirizzo IP, browser e pagine richieste per
            mostrarti le pagine e proteggere il servizio. I caratteri dei testi vengono scaricati dai server di Google,
            che riceve il tuo indirizzo IP. La base giuridica è il mio legittimo interesse a far funzionare il sito
            (art. 6, par. 1, lett. f del GDPR). Entrambe le società possono trattare dati negli Stati Uniti.
          </p>
        </Section>

        <Section title="Cookie">
          {isMeasurementConfigured ? (
            <>
              <p>
                Il sito salva nel tuo browser la scelta che fai sui cookie, così non te la chiede a ogni visita. Vale 6
                mesi. Gli strumenti qui sotto si attivano solo se li accetti, e la base giuridica è il tuo consenso (art.
                6, par. 1, lett. a del GDPR).
              </p>
              <ul className="list-disc space-y-3 pl-5">
                {availableUses.statistics && (
                  <li>
                    <strong className="font-semibold text-white">Google Analytics</strong> mi mostra quali pagine
                    vengono visitate e quante persone mi contattano. Usa cookie il cui nome inizia con «_ga», che durano
                    fino a 2 anni.
                  </li>
                )}
                {availableUses.advertising && (
                  <li>
                    <strong className="font-semibold text-white">Google Ads</strong> mi mostra quali annunci portano
                    contatti e permette a Google di personalizzare gli annunci. Usa cookie il cui nome inizia con
                    «_gcl», che durano fino a 90 giorni, e può usarne altri sui siti di Google.
                  </li>
                )}
              </ul>
              <p>
                Questi strumenti sono forniti da Google Ireland Limited, che può trattare i dati anche negli Stati Uniti.
                Google spiega{" "}
                <ExternalLink href="https://policies.google.com/technologies/partner-sites?hl=it">
                  come usa i dati dei siti che adottano i suoi servizi
                </ExternalLink>
                .
              </p>
              <p>
                Puoi cambiare idea in ogni momento:{" "}
                <button type="button" onClick={openCookieBanner} className={`cursor-pointer ${linkCls}`}>
                  modifica la scelta sui cookie
                </button>
                .
              </p>
            </>
          ) : (
            <p>Questo sito non usa cookie di statistica o di pubblicità.</p>
          )}
        </Section>

        <Section title="Per quanto tempo conservo i dati">
          <p>
            Tengo i messaggi per 12 mesi dall'ultimo contatto. Se diventi mio cliente, conservo i dati del contratto e
            delle fatture per il tempo richiesto dalla legge. Web3Forms cancella la propria copia dei messaggi dopo 3
            anni, o prima se me lo chiedi.
          </p>
        </Section>

        <Section title="I tuoi diritti">
          <p>
            Puoi chiedermi di vedere, correggere o cancellare i tuoi dati, di riceverne una copia, di limitarne l'uso o
            di opporti. Se hai dato un consenso, puoi ritirarlo. Scrivimi a{" "}
            <a href={`mailto:${contacts.email}`} className={linkCls}>
              {contacts.email}
            </a>
            : ti rispondo entro un mese. Puoi anche presentare un reclamo al{" "}
            <ExternalLink href="https://www.garanteprivacy.it">Garante per la protezione dei dati personali</ExternalLink>
            .
          </p>
        </Section>

        <p className="text-sm text-slate-400">Ultimo aggiornamento: {LAST_UPDATE}</p>
      </div>
    </>
  );
}
