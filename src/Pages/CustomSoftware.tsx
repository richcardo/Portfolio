import {
  ArrowRight,
  Banknote,
  ChartColumnBig,
  ClipboardList,
  Copy,
  Files,
  FileSpreadsheet,
  KeyRound,
  Package,
  PhoneCall,
  Users,
} from "lucide-react";
import pizzaTrackLogo from "../assets/projects/pizzatrack-logo.webp";
import PageLink from "../Components/PageLink";
import {
  QuoteButtons,
  ServiceCards,
  ServiceClosing,
  ServiceFaq,
  ServiceSection,
  ServiceSteps,
  type ServiceItem,
} from "../Components/service";
import { GradientText, PageHero, Reveal, SectionHeader } from "../Components/ui";
import { startingPrices } from "../data/business";
import type { Translate } from "../i18n/language";
import { useLanguage } from "../i18n/useLanguage";

const whatsappMessage = (t: Translate) =>
  t(
    "Ciao Riccardo, vorrei informazioni su un gestionale per la mia attività.",
    "Hi Riccardo, I'd like some information about custom software for my business.",
  );

const problems = (t: Translate): ServiceItem[] => [
  {
    icon: Files,
    title: t("Le informazioni sono sparse", "Information is scattered"),
    text: t(
      "Un ordine è sul quaderno, uno in chat, uno te l'hanno detto a voce. Per ricostruire una giornata devi cercare in tre posti.",
      "One order is in the notebook, one is in a chat, one was given to you in person. To piece a day together you have to look in three places.",
    ),
  },
  {
    icon: FileSpreadsheet,
    title: t("Il file Excel lo capisci solo tu", "Only you understand the Excel file"),
    text: t(
      "Se qualcuno cancella una riga o apre la versione vecchia, i conti non tornano più.",
      "If someone deletes a row or opens the old version, the numbers no longer add up.",
    ),
  },
  {
    icon: Copy,
    title: t("Scrivi le stesse cose più volte", "You write the same things over and over"),
    text: t(
      "Prima sul foglio, poi al computer, poi nel messaggio al cliente.",
      "First on paper, then on the computer, then in the message to the customer.",
    ),
  },
  {
    icon: PhoneCall,
    title: t("Quando manchi tu, si ferma tutto", "When you're away, everything stops"),
    text: t(
      "I tuoi collaboratori ti chiamano per sapere un prezzo, un indirizzo o se un cliente ha pagato.",
      "Your staff call you to ask for a price, an address or whether a customer has paid.",
    ),
  },
];

const features = (t: Translate): ServiceItem[] => [
  {
    icon: ClipboardList,
    title: t("Ordini e lavori", "Orders and jobs"),
    text: t(
      "Vedi cosa è da fare, cosa è in corso e cosa è finito.",
      "See what is to do, what is in progress and what is done.",
    ),
  },
  {
    icon: Users,
    title: t("Clienti", "Customers"),
    text: t("Contatti, storico e note in un'unica scheda.", "Contact details, history and notes on a single page."),
  },
  {
    icon: Package,
    title: t("Magazzino", "Inventory"),
    text: t("Sai cosa hai e cosa sta per finire.", "Know what you have and what is running out."),
  },
  {
    icon: Banknote,
    title: t("Incassi", "Payments"),
    text: t("Chi ha pagato, quanto e come.", "Who has paid, how much and how."),
  },
  {
    icon: KeyRound,
    title: t("Collaboratori", "Staff"),
    text: t(
      "Ognuno entra con il suo accesso e vede solo quello che gli serve.",
      "Everyone has their own login and sees only what they need.",
    ),
  },
  {
    icon: ChartColumnBig,
    title: t("Riepiloghi", "Summaries"),
    text: t(
      "I totali della giornata o del mese, senza calcolatrice.",
      "Totals for the day or the month, without a calculator.",
    ),
  },
];

const steps = (t: Translate) => [
  {
    title: t("Mi mostri come lavori oggi", "You show me how you work today"),
    text: t(
      "Guardiamo insieme quaderni, file e messaggi che usi ogni giorno.",
      "Together we look at the notebooks, files and messages you use every day.",
    ),
  },
  {
    title: t("Scegliamo da dove partire", "We choose where to start"),
    text: t(
      "Individuiamo la parte che ti fa perdere più tempo e ricevi un preventivo scritto.",
      "We find the part that costs you the most time and you receive a written quote.",
    ),
  },
  {
    title: t("Lo provi mentre lo costruisco", "You try it while I build it"),
    text: t(
      "Vedi le schermate prima della fine e mi dici cosa cambiare.",
      "You see the screens before it is finished and tell me what to change.",
    ),
  },
  {
    title: t("Iniziate a usarlo", "You and your team start using it"),
    text: t(
      "Carichiamo i tuoi dati e spiego il programma a te e ai tuoi collaboratori.",
      "We load your data and I explain the program to you and your staff.",
    ),
  },
];

const faq = (t: Translate) => [
  {
    question: t("Quanto tempo ci vuole?", "How long does it take?"),
    answer: t(
      "Dipende da quante funzioni ti servono. Possiamo partire da una sola, quella più urgente, e aggiungere le altre dopo.",
      "It depends on how many features you need. We can start with just one, the most urgent, and add the others later.",
    ),
  },
  {
    question: t("Posso recuperare i dati che ho su Excel?", "Can I keep the data I have in Excel?"),
    answer: t(
      "Nella maggior parte dei casi sì. Prima controllo com'è fatto il file e ti dico cosa si può importare e cosa va sistemato.",
      "In most cases, yes. First I check how the file is organized, then I tell you what can be imported and what needs fixing.",
    ),
  },
  {
    question: t("Non basta un programma già pronto?", "Isn't off-the-shelf software enough?"),
    answer: t(
      "A volte sì, e in quel caso te lo dico. Un gestionale su misura conviene quando i programmi pronti ti obbligano a cambiare modo di lavorare, o quando ne usi tre per fare una cosa sola.",
      "Sometimes it is, and in that case I'll tell you. Custom software makes sense when ready-made programs force you to change the way you work, or when you use three of them to do one thing.",
    ),
  },
  {
    question: t(
      "E se dopo mi serve una modifica o qualcosa non funziona?",
      "What if I need a change later, or something doesn't work?",
    ),
    answer: t(
      "Mi scrivi e mi spieghi cosa succede o cosa vuoi cambiare. Prima di iniziare il lavoro decidiamo insieme come gestire assistenza e modifiche.",
      "You write to me and explain what is happening or what you want to change. Before the work starts, we agree together on how to handle support and changes.",
    ),
  },
];

/** Pagina /gestionali-su-misura-cagliari, per chi lavora ancora con carta, Excel o WhatsApp. */
export default function CustomSoftware() {
  const { t } = useLanguage();
  return (
    <>
      <PageHero
        eyebrow={t("Per chi lavora con carta, Excel o WhatsApp", "For businesses running on paper, Excel or WhatsApp")}
        title={
          <>
            {t("Gestionali su misura", "Custom business software")}{" "}
            <GradientText>{t("a Cagliari", "in Cagliari")}</GradientText>
          </>
        }
        subtitle={t(
          "Ordini sul quaderno, clienti su Excel, appuntamenti su WhatsApp. Metto tutto in un unico programma, costruito su come lavori tu.",
          "Orders in a notebook, customers in Excel, appointments on WhatsApp. I put everything into a single program, built around the way you work.",
        )}
      >
        <QuoteButtons whatsappMessage={whatsappMessage(t)} startingPrice={startingPrices.customSoftware} />
      </PageHero>

      <ServiceSection>
        <SectionHeader
          eyebrow={t("I problemi", "The problems")}
          title={t("Ti riconosci?", "Does this sound familiar?")}
        />
        <ServiceCards items={problems(t)} />
      </ServiceSection>

      <ServiceSection>
        <SectionHeader
          eyebrow={t("Cosa realizzo", "What I build")}
          title={t("Un programma con le funzioni che ti servono.", "A program with the features you need.")}
          subtitle={t(
            "Si apre dal browser. Ecco alcuni esempi di cosa può fare.",
            "It opens in your browser. Here are some examples of what it can do.",
          )}
        />
        <ServiceCards items={features(t)} columns={3} />
      </ServiceSection>

      <ServiceSection>
        <SectionHeader
          eyebrow={t("Un esempio reale", "A real example")}
          title="PizzaTrack"
          subtitle={t(
            "È un gestionale che ho creato per le pizzerie che consegnano a domicilio.",
            "It is software I created for pizzerias that deliver.",
          )}
        />
        <Reveal className="mt-14">
          <div className="rounded-3xl border border-white/10 bg-linear-to-br from-sky-500/15 via-[#0a1020] to-orange-500/10 p-7 md:p-12">
            <div className="grid gap-8 md:grid-cols-[auto_1fr_1fr] md:gap-10">
              <img
                src={pizzaTrackLogo}
                alt={t("Logo PizzaTrack", "PizzaTrack logo")}
                width={512}
                height={512}
                loading="lazy"
                decoding="async"
                className="h-20 w-20 rounded-3xl"
              />
              <div>
                <h3 className="text-lg font-semibold text-white">{t("Il problema", "The problem")}</h3>
                <p className="mt-2 leading-relaxed text-slate-300">
                  {t(
                    "A fine serata i rider rientrano con contanti e scontrini POS mescolati. Alla cassa si rifanno i conti a mano, comanda per comanda.",
                    "At the end of the night, riders come back with cash and card receipts mixed together. At the till the totals are worked out by hand, order by order.",
                  )}
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white">{t("Come funziona", "How it works")}</h3>
                <p className="mt-2 leading-relaxed text-slate-300">
                  {t(
                    "La pizzeria inserisce gli ordini e li assegna ai rider. Vede sulla mappa dove si trovano e registra ogni pagamento. A fine serata il programma mostra quanto deve versare ciascuno, con contanti e POS separati.",
                    "The pizzeria enters the orders and assigns them to riders. It sees where they are on the map and records every payment. At the end of the night the program shows how much each rider has to hand in, with cash and card payments kept separate.",
                  )}
                </p>
              </div>
            </div>
            <div className="mt-10 flex flex-col items-start justify-between gap-6 border-t border-white/10 pt-8 md:flex-row md:items-center">
              <p className="max-w-xl leading-relaxed text-slate-300">
                {t(
                  "La tua attività sarà diversa, ma il metodo è lo stesso: parto da un problema di tutti i giorni e costruisco lo strumento per risolverlo.",
                  "Your business will be different, but the method is the same: I start from an everyday problem and build the tool to solve it.",
                )}
              </p>
              <PageLink
                to="/delivery-system"
                className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-200"
              >
                {t("Scopri PizzaTrack", "Discover PizzaTrack")}
                <ArrowRight size={16} className="transition group-hover:translate-x-0.5" />
              </PageLink>
            </div>
          </div>
        </Reveal>
      </ServiceSection>

      <ServiceSection>
        <SectionHeader
          eyebrow={t("Come lavoro", "How I work")}
          title={t("Dal quaderno al programma, in 4 passi.", "From notebook to software, in 4 steps.")}
        />
        <ServiceSteps steps={steps(t)} />
      </ServiceSection>

      <ServiceFaq items={faq(t)} />

      <ServiceClosing
        title={t("Qual è il lavoro che rifai a mano ogni giorno?", "Which task do you redo by hand every day?")}
        subtitle={t(
          "Raccontamelo in due righe. Ti dico se un gestionale può aiutarti.",
          "Tell me about it in a couple of lines. I'll tell you whether custom software can help.",
        )}
        whatsappMessage={whatsappMessage(t)}
      />
    </>
  );
}
