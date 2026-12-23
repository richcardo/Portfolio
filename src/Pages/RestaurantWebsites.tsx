import { Link } from "react-router-dom";
import {
  BookOpen,
  CakeSlice,
  CalendarCheck,
  ImageOff,
  MapPin,
  MessageSquareOff,
  PhoneCall,
  Pizza,
  SearchX,
  ShoppingBag,
  Utensils,
} from "lucide-react";
import {
  QuoteButtons,
  ServiceCards,
  ServiceClosing,
  ServiceFaq,
  ServiceSection,
  ServiceSteps,
  type ServiceItem,
} from "../Components/service";
import ProjectCard from "../Components/ProjectCard";
import { GradientText, PageHero, Reveal, SectionHeader } from "../Components/ui";
import { startingPrices } from "../data/business";
import { projects } from "../data/projects";

const WHATSAPP_MESSAGE = "Ciao Riccardo, vorrei informazioni su un sito per il mio locale.";

/** Progetti mostrati come esempi, nell'ordine in cui compaiono in src/data/projects.ts. */
const EXAMPLE_SLUGS = ["sito-pizzeria", "sito-pasticceria"];
const examples = projects.filter((project) => EXAMPLE_SLUGS.includes(project.slug));

const problems: ServiceItem[] = [
  {
    icon: ImageOff,
    title: "Il menu è una foto sfocata",
    text: "Oppure un PDF da ingrandire con le dita, magari con i prezzi dell'anno scorso.",
  },
  {
    icon: PhoneCall,
    title: "Il telefono squilla durante il servizio",
    text: "«Siete aperti?», «Avete posto?», «Fate piatti senza glutine?». Qualcuno deve lasciare la sala per rispondere.",
  },
  {
    icon: SearchX,
    title: "Chi non ti conosce non ti trova",
    text: "Un turista cerca dove cenare in zona e vede gli altri locali.",
  },
  {
    icon: MessageSquareOff,
    title: "Sui social le informazioni si perdono",
    text: "Gli orari delle feste sono in un post di tre settimane fa.",
  },
];

const features: ServiceItem[] = [
  {
    icon: BookOpen,
    title: "Menu online",
    text: "Si legge bene dal telefono, con prezzi e allergeni. Puoi collegarlo a un QR code sui tavoli.",
  },
  {
    icon: CalendarCheck,
    title: "Prenotazioni",
    text: "Il cliente sceglie giorno, ora e numero di persone. Tu ricevi la richiesta e la confermi.",
  },
  {
    icon: ShoppingBag,
    title: "Ordini",
    text: "Pizze da asporto, vassoi di paste, torte per una festa: il cliente ordina dal sito e indica quando passa a ritirare.",
  },
  {
    icon: MapPin,
    title: "Visibilità su Google",
    text: "Preparo le pagine perché Google capisca che cucina fai, dove sei e quando sei aperto. Collego il sito alla tua scheda su Google Maps.",
  },
];

const venueTypes: ServiceItem[] = [
  { icon: Utensils, title: "Ristorante", text: "Menu, foto della sala e prenotazione del tavolo." },
  {
    icon: Pizza,
    title: "Pizzeria",
    text: (
      <>
        Menu e ordini per asporto o domicilio. Se hai i tuoi rider, guarda anche{" "}
        <Link to="/delivery-system" className="text-sky-300 underline underline-offset-4 transition hover:text-white">
          PizzaTrack
        </Link>
        , il gestionale che ho creato per seguire le consegne.
      </>
    ),
  },
  {
    icon: CakeSlice,
    title: "Pasticceria",
    text: "Vetrina dei dolci e torte su ordinazione, con data di ritiro, numero di porzioni e scritta.",
  },
];

const steps = [
  {
    title: "Parliamo del locale",
    text: "Mi racconti che clienti hai, cosa cucini e cosa vuoi ottenere: più tavoli, più asporto o meno telefonate.",
  },
  {
    title: "Raccogliamo il materiale",
    text: "Menu, foto, orari e logo. Se manca qualcosa, ti dico cosa serve.",
  },
  {
    title: "Vedi il sito in anteprima",
    text: "Lo apri dal tuo telefono, come farà un cliente, e mi chiedi le modifiche.",
  },
  {
    title: "Andiamo online",
    text: "Pubblico il sito, lo collego a Google Maps e ti mostro come aggiornare il menu.",
  },
];

const faq = [
  {
    question: "Ho già Instagram e la scheda Google. Mi serve anche un sito?",
    answer:
      "Instagram e Google ti fanno notare. Sul sito il cliente trova il menu completo e può prenotare o ordinare. I tre strumenti funzionano meglio insieme.",
  },
  {
    question: "Posso cambiare piatti e prezzi da solo?",
    answer:
      "Sì, se lo prevediamo nel progetto. Entri in una pagina riservata, modifichi il piatto e il menu si aggiorna.",
  },
  {
    question: "Devo pagare una commissione sugli ordini?",
    answer:
      "Gli ordini arrivano direttamente a te, senza passare da un'app di consegne. Se attivi il pagamento con carta, il servizio che gestisce i pagamenti trattiene la sua commissione.",
  },
  {
    question: "Sarò primo su Google?",
    answer:
      "Nessuno può garantirtelo. Posso preparare bene il sito e la scheda del locale. Contano anche le recensioni, la distanza di chi cerca e gli altri locali della zona.",
  },
  {
    question: "Quanto tempo serve per avere il sito?",
    answer:
      "Dipende da cosa deve fare. Un sito con menu e contatti è più veloce da preparare di uno con prenotazioni e ordini. Conta anche quanto tempo ci vuole a raccogliere foto e testi.",
  },
];

/** Pagina /siti-web-ristoranti-cagliari, per ristoranti, pizzerie e pasticcerie. */
export default function RestaurantWebsites() {
  return (
    <>
      <PageHero
        eyebrow="Per chi ha un locale"
        title={
          <>
            Siti web per ristoranti, pizzerie e pasticcerie <GradientText>a Cagliari</GradientText>
          </>
        }
        subtitle="Chi ha fame cerca dal telefono. Fagli trovare subito il menu, gli orari e un modo semplice per prenotare o ordinare."
      >
        <QuoteButtons whatsappMessage={WHATSAPP_MESSAGE} startingPrice={startingPrices.restaurantWebsite} />
      </PageHero>

      <ServiceSection>
        <SectionHeader
          eyebrow="Esempi"
          title="Guarda come può essere il tuo sito."
          subtitle="Sono due proposte che ho realizzato per mostrarti cosa si può fare. Il tuo sito avrà il tuo nome, le tue foto e i tuoi piatti."
        />
        <div className="mx-auto mt-14 grid max-w-4xl gap-5 md:grid-cols-2">
          {examples.map((project, i) => (
            <Reveal key={project.slug} delay={i * 0.08}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </ServiceSection>

      <ServiceSection>
        <SectionHeader eyebrow="I problemi" title="Cosa succede senza un buon sito." />
        <ServiceCards items={problems} />
      </ServiceSection>

      <ServiceSection>
        <SectionHeader eyebrow="Cosa realizzo" title="Cosa può fare il tuo sito." />
        <ServiceCards items={features} />
      </ServiceSection>

      <ServiceSection>
        <SectionHeader eyebrow="Il tuo locale" title="Ogni locale ha bisogno di cose diverse." />
        <ServiceCards items={venueTypes} columns={3} />
      </ServiceSection>

      <ServiceSection>
        <SectionHeader eyebrow="Come lavoro" title="Dal menu al sito, in 4 passi." />
        <ServiceSteps steps={steps} />
      </ServiceSection>

      <ServiceFaq items={faq} />

      <ServiceClosing
        title="Cosa trova oggi chi cerca il tuo locale?"
        subtitle="Mandami il nome del ristorante, della pizzeria o della pasticceria. Guardo come appare online e ti dico da dove partirei."
        whatsappMessage={WHATSAPP_MESSAGE}
      />
    </>
  );
}
