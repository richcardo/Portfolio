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
import PageLink from "../Components/PageLink";
import ProjectCard from "../Components/ProjectCard";
import { GradientText, PageHero, Reveal, SectionHeader } from "../Components/ui";
import { startingPrices } from "../data/business";
import { projects } from "../data/projects";
import type { Translate } from "../i18n/language";
import { useLanguage } from "../i18n/useLanguage";

const whatsappMessage = (t: Translate) =>
  t(
    "Ciao Riccardo, vorrei informazioni su un sito per il mio locale.",
    "Hi Riccardo, I'd like some information about a website for my restaurant.",
  );

/** Progetti mostrati come esempi, nell'ordine in cui compaiono in src/data/projects.ts. */
const EXAMPLE_SLUGS = ["sito-pizzeria", "sito-pasticceria"];

const problems = (t: Translate): ServiceItem[] => [
  {
    icon: ImageOff,
    title: t("Il menu è una foto sfocata", "The menu is a blurry photo"),
    text: t(
      "Oppure un PDF da ingrandire con le dita, magari con i prezzi dell'anno scorso.",
      "Or a PDF you have to pinch and zoom, maybe with last year's prices.",
    ),
  },
  {
    icon: PhoneCall,
    title: t("Il telefono squilla durante il servizio", "The phone rings during service"),
    text: t(
      "«Siete aperti?», «Avete posto?», «Fate piatti senza glutine?». Qualcuno deve lasciare la sala per rispondere.",
      "“Are you open?”, “Do you have a table?”, “Do you have gluten-free dishes?”. Someone has to leave the dining room to answer.",
    ),
  },
  {
    icon: SearchX,
    title: t("Chi non ti conosce non ti trova", "New customers can't find you"),
    text: t(
      "Un turista cerca dove cenare in zona e vede gli altri locali.",
      "A tourist looks for a place to have dinner nearby and sees the other restaurants.",
    ),
  },
  {
    icon: MessageSquareOff,
    title: t("Sui social le informazioni si perdono", "Information gets lost on social media"),
    text: t(
      "Gli orari delle feste sono in un post di tre settimane fa.",
      "Your holiday opening hours are in a post from three weeks ago.",
    ),
  },
];

const features = (t: Translate): ServiceItem[] => [
  {
    icon: BookOpen,
    title: t("Menu online", "Online menu"),
    text: t(
      "Si legge bene dal telefono, con prezzi e allergeni. Puoi collegarlo a un QR code sui tavoli.",
      "Easy to read on a phone, with prices and allergens. You can link it to a QR code on the tables.",
    ),
  },
  {
    icon: CalendarCheck,
    title: t("Prenotazioni", "Bookings"),
    text: t(
      "Il cliente sceglie giorno, ora e numero di persone. Tu ricevi la richiesta e la confermi.",
      "Customers choose the day, time and number of people. You receive the request and confirm it.",
    ),
  },
  {
    icon: ShoppingBag,
    title: t("Ordini", "Orders"),
    text: t(
      "Pizze da asporto, vassoi di paste, torte per una festa: il cliente ordina dal sito e indica quando passa a ritirare.",
      "Takeaway pizzas, trays of pastries, party cakes: customers order on the website and say when they will pick up.",
    ),
  },
  {
    icon: MapPin,
    title: t("Visibilità su Google", "Visibility on Google"),
    text: t(
      "Preparo le pagine perché Google capisca che cucina fai, dove sei e quando sei aperto. Collego il sito alla tua scheda su Google Maps.",
      "I prepare the pages so that Google understands what food you serve, where you are and when you are open. I link the website to your Google Maps listing.",
    ),
  },
];

const venueTypes = (t: Translate): ServiceItem[] => [
  {
    icon: Utensils,
    title: t("Ristorante", "Restaurant"),
    text: t("Menu, foto della sala e prenotazione del tavolo.", "Menu, photos of the dining room and table booking."),
  },
  {
    icon: Pizza,
    title: "Pizzeria",
    text: (
      <>
        {t(
          "Menu e ordini per asporto o domicilio. Se hai i tuoi rider, guarda anche",
          "Menu and orders for takeaway or delivery. If you have your own riders, take a look at",
        )}{" "}
        <PageLink
          to="/delivery-system"
          className="text-sky-300 underline underline-offset-4 transition hover:text-white"
        >
          PizzaTrack
        </PageLink>
        {t(
          ", il gestionale che ho creato per seguire le consegne.",
          ", the software I created to keep track of deliveries.",
        )}
      </>
    ),
  },
  {
    icon: CakeSlice,
    title: t("Pasticceria", "Pastry shop"),
    text: t(
      "Vetrina dei dolci e torte su ordinazione, con data di ritiro, numero di porzioni e scritta.",
      "A showcase of your pastries and made-to-order cakes, with pickup date, number of servings and a message on the cake.",
    ),
  },
];

const steps = (t: Translate) => [
  {
    title: t("Parliamo del locale", "We talk about your restaurant"),
    text: t(
      "Mi racconti che clienti hai, cosa cucini e cosa vuoi ottenere: più tavoli, più asporto o meno telefonate.",
      "You tell me who your customers are, what you cook and what you want to achieve: more tables, more takeaway or fewer phone calls.",
    ),
  },
  {
    title: t("Raccogliamo il materiale", "We gather the material"),
    text: t(
      "Menu, foto, orari e logo. Se manca qualcosa, ti dico cosa serve.",
      "Menu, photos, opening hours and logo. If anything is missing, I tell you what we need.",
    ),
  },
  {
    title: t("Vedi il sito in anteprima", "You preview the website"),
    text: t(
      "Lo apri dal tuo telefono, come farà un cliente, e mi chiedi le modifiche.",
      "You open it on your phone, as a customer will, and ask me for changes.",
    ),
  },
  {
    title: t("Andiamo online", "We go live"),
    text: t(
      "Pubblico il sito, lo collego a Google Maps e ti mostro come aggiornare il menu.",
      "I publish the website, link it to Google Maps and show you how to update the menu.",
    ),
  },
];

const faq = (t: Translate) => [
  {
    question: t(
      "Ho già Instagram e la scheda Google. Mi serve anche un sito?",
      "I already have Instagram and a Google listing. Do I need a website too?",
    ),
    answer: t(
      "Instagram e Google ti fanno notare. Sul sito il cliente trova il menu completo e può prenotare o ordinare. I tre strumenti funzionano meglio insieme.",
      "Instagram and Google get you noticed. On the website customers find the full menu and can book or order. The three work better together.",
    ),
  },
  {
    question: t("Posso cambiare piatti e prezzi da solo?", "Can I change dishes and prices myself?"),
    answer: t(
      "Sì, se lo prevediamo nel progetto. Entri in una pagina riservata, modifichi il piatto e il menu si aggiorna.",
      "Yes, if we include it in the project. You log in to a private page, edit the dish and the menu updates.",
    ),
  },
  {
    question: t("Devo pagare una commissione sugli ordini?", "Do I have to pay a commission on orders?"),
    answer: t(
      "Gli ordini arrivano direttamente a te, senza passare da un'app di consegne. Se attivi il pagamento con carta, il servizio che gestisce i pagamenti trattiene la sua commissione.",
      "Orders come straight to you, without going through a delivery app. If you turn on card payments, the payment provider keeps its own fee.",
    ),
  },
  {
    question: t("Sarò primo su Google?", "Will I be first on Google?"),
    answer: t(
      "Nessuno può garantirtelo. Posso preparare bene il sito e la scheda del locale. Contano anche le recensioni, la distanza di chi cerca e gli altri locali della zona.",
      "Nobody can guarantee that. I can set up your website and your business listing properly. Reviews, how far away the person searching is and the other places in the area matter too.",
    ),
  },
  {
    question: t("Quanto tempo serve per avere il sito?", "How long does it take to get the website?"),
    answer: t(
      "Dipende da cosa deve fare. Un sito con menu e contatti è più veloce da preparare di uno con prenotazioni e ordini. Conta anche quanto tempo ci vuole a raccogliere foto e testi.",
      "It depends on what it has to do. A website with a menu and contact details is quicker to prepare than one with bookings and orders. The time it takes to gather photos and texts matters too.",
    ),
  },
];

/** Pagina /siti-web-ristoranti-cagliari, per ristoranti, pizzerie e pasticcerie. */
export default function RestaurantWebsites() {
  const { language, t } = useLanguage();
  const examples = projects[language].filter((project) => EXAMPLE_SLUGS.includes(project.slug));
  return (
    <>
      <PageHero
        eyebrow={t("Per chi ha un locale", "For restaurant owners")}
        title={
          <>
            {t(
              "Siti web per ristoranti, pizzerie e pasticcerie",
              "Websites for restaurants, pizzerias and pastry shops",
            )}{" "}
            <GradientText>{t("a Cagliari", "in Cagliari")}</GradientText>
          </>
        }
        subtitle={t(
          "Chi ha fame cerca dal telefono. Fagli trovare subito il menu, gli orari e un modo semplice per prenotare o ordinare.",
          "Hungry people search on their phone. Let them find your menu, your opening hours and an easy way to book or order right away.",
        )}
      >
        <QuoteButtons whatsappMessage={whatsappMessage(t)} startingPrice={startingPrices.restaurantWebsite} />
      </PageHero>

      <ServiceSection>
        <SectionHeader
          eyebrow={t("Esempi", "Examples")}
          title={t("Guarda come può essere il tuo sito.", "See what your website could look like.")}
          subtitle={t(
            "Sono due proposte che ho realizzato per mostrarti cosa si può fare. Il tuo sito avrà il tuo nome, le tue foto e i tuoi piatti.",
            "These are two proposals I built to show you what is possible. Your website will have your name, your photos and your dishes.",
          )}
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
        <SectionHeader
          eyebrow={t("I problemi", "The problems")}
          title={t("Cosa succede senza un buon sito.", "What happens without a good website.")}
        />
        <ServiceCards items={problems(t)} />
      </ServiceSection>

      <ServiceSection>
        <SectionHeader
          eyebrow={t("Cosa realizzo", "What I build")}
          title={t("Cosa può fare il tuo sito.", "What your website can do.")}
        />
        <ServiceCards items={features(t)} />
      </ServiceSection>

      <ServiceSection>
        <SectionHeader
          eyebrow={t("Il tuo locale", "Your restaurant")}
          title={t("Ogni locale ha bisogno di cose diverse.", "Every place needs different things.")}
        />
        <ServiceCards items={venueTypes(t)} columns={3} />
      </ServiceSection>

      <ServiceSection>
        <SectionHeader
          eyebrow={t("Come lavoro", "How I work")}
          title={t("Dal menu al sito, in 4 passi.", "From menu to website, in 4 steps.")}
        />
        <ServiceSteps steps={steps(t)} />
      </ServiceSection>

      <ServiceFaq items={faq(t)} />

      <ServiceClosing
        title={t(
          "Cosa trova oggi chi cerca il tuo locale?",
          "What do people find today when they search for your restaurant?",
        )}
        subtitle={t(
          "Mandami il nome del ristorante, della pizzeria o della pasticceria. Guardo come appare online e ti dico da dove partirei.",
          "Send me the name of your restaurant, pizzeria or pastry shop. I'll look at how it appears online and tell you where I would start.",
        )}
        whatsappMessage={whatsappMessage(t)}
      />
    </>
  );
}
