import { Link } from "react-router-dom";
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

const WHATSAPP_MESSAGE = "Ciao Riccardo, vorrei informazioni su un gestionale per la mia attività.";

const problems: ServiceItem[] = [
  {
    icon: Files,
    title: "Le informazioni sono sparse",
    text: "Un ordine è sul quaderno, uno in chat, uno te l'hanno detto a voce. Per ricostruire una giornata devi cercare in tre posti.",
  },
  {
    icon: FileSpreadsheet,
    title: "Il file Excel lo capisci solo tu",
    text: "Se qualcuno cancella una riga o apre la versione vecchia, i conti non tornano più.",
  },
  {
    icon: Copy,
    title: "Scrivi le stesse cose più volte",
    text: "Prima sul foglio, poi al computer, poi nel messaggio al cliente.",
  },
  {
    icon: PhoneCall,
    title: "Quando manchi tu, si ferma tutto",
    text: "I tuoi collaboratori ti chiamano per sapere un prezzo, un indirizzo o se un cliente ha pagato.",
  },
];

const features: ServiceItem[] = [
  { icon: ClipboardList, title: "Ordini e lavori", text: "Vedi cosa è da fare, cosa è in corso e cosa è finito." },
  { icon: Users, title: "Clienti", text: "Contatti, storico e note in un'unica scheda." },
  { icon: Package, title: "Magazzino", text: "Sai cosa hai e cosa sta per finire." },
  { icon: Banknote, title: "Incassi", text: "Chi ha pagato, quanto e come." },
  {
    icon: KeyRound,
    title: "Collaboratori",
    text: "Ognuno entra con il suo accesso e vede solo quello che gli serve.",
  },
  {
    icon: ChartColumnBig,
    title: "Riepiloghi",
    text: "I totali della giornata o del mese, senza calcolatrice.",
  },
];

const steps = [
  {
    title: "Mi mostri come lavori oggi",
    text: "Guardiamo insieme quaderni, file e messaggi che usi ogni giorno.",
  },
  {
    title: "Scegliamo da dove partire",
    text: "Individuiamo la parte che ti fa perdere più tempo e ricevi un preventivo scritto.",
  },
  {
    title: "Lo provi mentre lo costruisco",
    text: "Vedi le schermate prima della fine e mi dici cosa cambiare.",
  },
  {
    title: "Iniziate a usarlo",
    text: "Carichiamo i tuoi dati e spiego il programma a te e ai tuoi collaboratori.",
  },
];

const faq = [
  {
    question: "Quanto tempo ci vuole?",
    answer:
      "Dipende da quante funzioni ti servono. Possiamo partire da una sola, quella più urgente, e aggiungere le altre dopo.",
  },
  {
    question: "Posso recuperare i dati che ho su Excel?",
    answer:
      "Nella maggior parte dei casi sì. Prima controllo com'è fatto il file e ti dico cosa si può importare e cosa va sistemato.",
  },
  {
    question: "Non basta un programma già pronto?",
    answer:
      "A volte sì, e in quel caso te lo dico. Un gestionale su misura conviene quando i programmi pronti ti obbligano a cambiare modo di lavorare, o quando ne usi tre per fare una cosa sola.",
  },
  {
    question: "E se dopo mi serve una modifica o qualcosa non funziona?",
    answer:
      "Mi scrivi e mi spieghi cosa succede o cosa vuoi cambiare. Prima di iniziare il lavoro decidiamo insieme come gestire assistenza e modifiche.",
  },
];

/** Pagina /gestionali-su-misura-cagliari, per chi lavora ancora con carta, Excel o WhatsApp. */
export default function CustomSoftware() {
  return (
    <>
      <PageHero
        eyebrow="Per chi lavora con carta, Excel o WhatsApp"
        title={
          <>
            Gestionali su misura <GradientText>a Cagliari</GradientText>
          </>
        }
        subtitle="Ordini sul quaderno, clienti su Excel, appuntamenti su WhatsApp. Metto tutto in un unico programma, costruito su come lavori tu."
      >
        <QuoteButtons whatsappMessage={WHATSAPP_MESSAGE} startingPrice={startingPrices.customSoftware} />
      </PageHero>

      <ServiceSection>
        <SectionHeader eyebrow="I problemi" title="Ti riconosci?" />
        <ServiceCards items={problems} />
      </ServiceSection>

      <ServiceSection>
        <SectionHeader
          eyebrow="Cosa realizzo"
          title="Un programma con le funzioni che ti servono."
          subtitle="Si apre dal browser. Ecco alcuni esempi di cosa può fare."
        />
        <ServiceCards items={features} columns={3} />
      </ServiceSection>

      <ServiceSection>
        <SectionHeader
          eyebrow="Un esempio reale"
          title="PizzaTrack"
          subtitle="È un gestionale che ho creato per le pizzerie che consegnano a domicilio."
        />
        <Reveal className="mt-14">
          <div className="rounded-3xl border border-white/10 bg-linear-to-br from-sky-500/15 via-[#0a1020] to-orange-500/10 p-7 md:p-12">
            <div className="grid gap-8 md:grid-cols-[auto_1fr_1fr] md:gap-10">
              <img
                src={pizzaTrackLogo}
                alt="Logo PizzaTrack"
                width={512}
                height={512}
                loading="lazy"
                decoding="async"
                className="h-20 w-20 rounded-3xl"
              />
              <div>
                <h3 className="text-lg font-semibold text-white">Il problema</h3>
                <p className="mt-2 leading-relaxed text-slate-300">
                  A fine serata i rider rientrano con contanti e scontrini POS mescolati. Alla cassa si rifanno i conti
                  a mano, comanda per comanda.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-white">Come funziona</h3>
                <p className="mt-2 leading-relaxed text-slate-300">
                  La pizzeria inserisce gli ordini e li assegna ai rider. Vede sulla mappa dove si trovano e registra
                  ogni pagamento. A fine serata il programma mostra quanto deve versare ciascuno, con contanti e POS
                  separati.
                </p>
              </div>
            </div>
            <div className="mt-10 flex flex-col items-start justify-between gap-6 border-t border-white/10 pt-8 md:flex-row md:items-center">
              <p className="max-w-xl leading-relaxed text-slate-300">
                La tua attività sarà diversa, ma il metodo è lo stesso: parto da un problema di tutti i giorni e
                costruisco lo strumento per risolverlo.
              </p>
              <Link
                to="/delivery-system"
                className="group inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-200"
              >
                Scopri PizzaTrack
                <ArrowRight size={16} className="transition group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>
        </Reveal>
      </ServiceSection>

      <ServiceSection>
        <SectionHeader eyebrow="Come lavoro" title="Dal quaderno al programma, in 4 passi." />
        <ServiceSteps steps={steps} />
      </ServiceSection>

      <ServiceFaq items={faq} />

      <ServiceClosing
        title="Qual è il lavoro che rifai a mano ogni giorno?"
        subtitle="Raccontamelo in due righe. Ti dico se un gestionale può aiutarti."
        whatsappMessage={WHATSAPP_MESSAGE}
      />
    </>
  );
}
