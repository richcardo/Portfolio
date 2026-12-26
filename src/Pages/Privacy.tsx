import type { ReactNode } from "react";
import { PageHero } from "../Components/ui";
import { vatNumber } from "../data/business";
import { contacts } from "../data/portfolio";
import { useLanguage } from "../i18n/useLanguage";
import { availableUses, isMeasurementConfigured, openCookieBanner } from "../measurement";

/** Da aggiornare a ogni modifica del testo, insieme alla versione nell'altra lingua. */
const lastUpdate = { it: "23 dicembre 2026", en: "23 December 2026" };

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
  const { language, t } = useLanguage();
  const emailLink = (
    <a href={`mailto:${contacts.email}`} className={linkCls}>
      {contacts.email}
    </a>
  );

  return (
    <>
      <PageHero
        eyebrow={t("Privacy e cookie", "Privacy and cookies")}
        title={t("Come uso i tuoi dati.", "How I use your data.")}
        subtitle={t(
          "Quali dati raccoglie questo sito, perché e per quanto tempo.",
          "What data this website collects, why and for how long.",
        )}
      />

      <div className="mx-auto max-w-3xl space-y-12 px-6 pb-24 md:pb-32">
        <Section title={t("Chi è il titolare", "Who is responsible for your data")}>
          <p>
            {t(
              <>
                Il titolare del trattamento è Riccardo Cardia, Cagliari{vatNumber && `, partita IVA ${vatNumber}`}. Per
                qualsiasi domanda sui tuoi dati scrivi a {emailLink}.
              </>,
              <>
                The data controller is Riccardo Cardia, Cagliari, Italy{vatNumber && `, VAT no. ${vatNumber}`}. For any
                question about your data, write to {emailLink}.
              </>,
            )}
          </p>
        </Section>

        <Section title={t("Quando mi scrivi", "When you write to me")}>
          <p>
            {t(
              "Con il modulo di contatto ricevo nome, email e messaggio e, se li indichi, telefono e tipo di attività. Li uso solo per risponderti e prepararti un preventivo. La base giuridica è la tua richiesta, cioè le misure precontrattuali previste dall'art. 6, par. 1, lett. b del GDPR. Senza nome, email e messaggio non posso risponderti; gli altri dati sono facoltativi.",
              "Through the contact form I receive your name, email and message and, if you provide them, your phone number and type of business. I only use them to reply to you and prepare a quote. The legal basis is your request, that is, the steps taken before entering into a contract under Art. 6(1)(b) of the GDPR. Without your name, email and message I can't reply to you; the other details are optional.",
            )}
          </p>
          <p>
            {t(
              <>
                Il modulo è gestito da Web3Forms, un servizio di Web3Creative, società con sede in India che usa server
                anche negli Stati Uniti. I tuoi dati possono quindi essere trattati fuori dall'Unione Europea. Web3Forms
                mi invia il messaggio via email e ne conserva una copia, a cui può aggiungere indirizzo IP, tipo di
                browser, ora di invio e pagina di provenienza. Trovi i dettagli nella{" "}
                <ExternalLink href="https://web3forms.com/privacy">privacy policy di Web3Forms</ExternalLink>.
              </>,
              <>
                The form is handled by Web3Forms, a service of Web3Creative, a company based in India that also uses
                servers in the United States. Your data may therefore be processed outside the European Union. Web3Forms
                sends me the message by email and keeps a copy of it, to which it may add your IP address, browser type,
                time of submission and the page you came from. You can find the details in the{" "}
                <ExternalLink href="https://web3forms.com/privacy">Web3Forms privacy policy</ExternalLink>.
              </>,
            )}
          </p>
          <p>
            {t(
              <>
                Se mi scrivi via email, il messaggio passa da Cloudflare, che lo inoltra alla mia casella. Se mi
                contatti su WhatsApp, vale anche l'
                <ExternalLink href="https://www.whatsapp.com/legal/privacy-policy-eea">
                  informativa di WhatsApp
                </ExternalLink>
                .
              </>,
              <>
                If you write to me by email, the message goes through Cloudflare, which forwards it to my inbox. If you
                contact me on WhatsApp, the{" "}
                <ExternalLink href="https://www.whatsapp.com/legal/privacy-policy-eea">
                  WhatsApp privacy policy
                </ExternalLink>{" "}
                also applies.
              </>,
            )}
          </p>
        </Section>

        <Section title={t("Quando visiti il sito", "When you visit the website")}>
          <p>
            {t(
              "Il sito è ospitato da Vercel, che riceve dati tecnici come indirizzo IP, browser e pagine richieste per mostrarti le pagine e proteggere il servizio. I caratteri dei testi vengono scaricati dai server di Google, che riceve il tuo indirizzo IP. La base giuridica è il mio legittimo interesse a far funzionare il sito (art. 6, par. 1, lett. f del GDPR). Entrambe le società possono trattare dati negli Stati Uniti.",
              "The website is hosted by Vercel, which receives technical data such as your IP address, browser and requested pages in order to show you the pages and protect the service. The fonts are downloaded from the servers of Google, which receives your IP address. The legal basis is my legitimate interest in keeping the website running (Art. 6(1)(f) of the GDPR). Both companies may process data in the United States.",
            )}
          </p>
        </Section>

        <Section title={t("Cookie", "Cookies")}>
          {isMeasurementConfigured ? (
            <>
              <p>
                {t(
                  "Il sito salva nel tuo browser la scelta che fai sui cookie, così non te la chiede a ogni visita. Vale 6 mesi. Gli strumenti qui sotto si attivano solo se li accetti, e la base giuridica è il tuo consenso (art. 6, par. 1, lett. a del GDPR).",
                  "The website saves your cookie choice in your browser, so it doesn't ask you on every visit. The choice lasts 6 months. The tools below are only activated if you accept them, and the legal basis is your consent (Art. 6(1)(a) of the GDPR).",
                )}
              </p>
              <ul className="list-disc space-y-3 pl-5">
                {availableUses.statistics && (
                  <li>
                    {t(
                      <>
                        <strong className="font-semibold text-white">Google Analytics</strong> mi mostra quali pagine
                        vengono visitate e quante persone mi contattano. Usa cookie il cui nome inizia con «_ga», che
                        durano fino a 2 anni.
                      </>,
                      <>
                        <strong className="font-semibold text-white">Google Analytics</strong> shows me which pages are
                        visited and how many people contact me. It uses cookies whose names start with “_ga”, which last
                        up to 2 years.
                      </>,
                    )}
                  </li>
                )}
                {availableUses.advertising && (
                  <li>
                    {t(
                      <>
                        <strong className="font-semibold text-white">Google Ads</strong> mi mostra quali annunci portano
                        contatti e permette a Google di personalizzare gli annunci. Usa cookie il cui nome inizia con
                        «_gcl», che durano fino a 90 giorni, e può usarne altri sui siti di Google.
                      </>,
                      <>
                        <strong className="font-semibold text-white">Google Ads</strong> shows me which ads bring
                        enquiries and allows Google to personalize ads. It uses cookies whose names start with “_gcl”,
                        which last up to 90 days, and may use others on Google's websites.
                      </>,
                    )}
                  </li>
                )}
              </ul>
              <p>
                {t(
                  <>
                    Questi strumenti sono forniti da Google Ireland Limited, che può trattare i dati anche negli Stati
                    Uniti. Google spiega{" "}
                    <ExternalLink href="https://policies.google.com/technologies/partner-sites?hl=it">
                      come usa i dati dei siti che adottano i suoi servizi
                    </ExternalLink>
                    .
                  </>,
                  <>
                    These tools are provided by Google Ireland Limited, which may also process the data in the United
                    States. Google explains{" "}
                    <ExternalLink href="https://policies.google.com/technologies/partner-sites?hl=en">
                      how it uses data from websites that use its services
                    </ExternalLink>
                    .
                  </>,
                )}
              </p>
              <p>
                {t("Puoi cambiare idea in ogni momento:", "You can change your mind at any time:")}{" "}
                <button type="button" onClick={openCookieBanner} className={`cursor-pointer ${linkCls}`}>
                  {t("modifica la scelta sui cookie", "change your cookie choice")}
                </button>
                .
              </p>
            </>
          ) : (
            <p>
              {t(
                "Questo sito non usa cookie di statistica o di pubblicità.",
                "This website does not use statistics or advertising cookies.",
              )}
            </p>
          )}
        </Section>

        <Section title={t("Per quanto tempo conservo i dati", "How long I keep your data")}>
          <p>
            {t(
              "Tengo i messaggi per 12 mesi dall'ultimo contatto. Se diventi mio cliente, conservo i dati del contratto e delle fatture per il tempo richiesto dalla legge. Web3Forms cancella la propria copia dei messaggi dopo 3 anni, o prima se me lo chiedi.",
              "I keep messages for 12 months after our last contact. If you become a client, I keep the contract and invoice data for as long as the law requires. Web3Forms deletes its copy of the messages after 3 years, or earlier if you ask me.",
            )}
          </p>
        </Section>

        <Section title={t("I tuoi diritti", "Your rights")}>
          <p>
            {t(
              <>
                Puoi chiedermi di vedere, correggere o cancellare i tuoi dati, di riceverne una copia, di limitarne
                l'uso o di opporti. Se hai dato un consenso, puoi ritirarlo. Scrivimi a {emailLink}: ti rispondo entro
                un mese. Puoi anche presentare un reclamo al{" "}
                <ExternalLink href="https://www.garanteprivacy.it">
                  Garante per la protezione dei dati personali
                </ExternalLink>
                .
              </>,
              <>
                You can ask me to see, correct or delete your data, to receive a copy of it, to restrict its use, or
                object to its use. If you have given consent, you can withdraw it. Write to me at {emailLink}: I will
                reply within one month. You can also lodge a complaint with the{" "}
                <ExternalLink href="https://www.garanteprivacy.it">
                  Italian Data Protection Authority (Garante per la protezione dei dati personali)
                </ExternalLink>
                .
              </>,
            )}
          </p>
        </Section>

        <p className="text-sm text-slate-400">
          {t("Ultimo aggiornamento:", "Last updated:")} {lastUpdate[language]}
        </p>
      </div>
    </>
  );
}
