import pizzaTrackLogo from "../assets/projects/pizzatrack-logo.webp";
import rehacktorHome from "../assets/projects/rehacktor-home-1440.webp";
import rehacktorHomeSmall from "../assets/projects/rehacktor-home-720.webp";
import vellutoCart from "../assets/projects/velluto-carrello-1440.webp";
import vellutoCartSmall from "../assets/projects/velluto-carrello-720.webp";
import vellutoCatalog from "../assets/projects/velluto-catalogo-1440.webp";
import vellutoCatalogSmall from "../assets/projects/velluto-catalogo-720.webp";
import vellutoHome from "../assets/projects/velluto-home-1440.webp";
import vellutoHomeSmall from "../assets/projects/velluto-home-720.webp";
import vellutoInventory from "../assets/projects/velluto-magazzino-1440.webp";
import vellutoInventorySmall from "../assets/projects/velluto-magazzino-720.webp";
import vellutoMovements from "../assets/projects/velluto-movimenti-1440.webp";
import vellutoMovementsSmall from "../assets/projects/velluto-movimenti-720.webp";
import vellutoProduct from "../assets/projects/velluto-prodotto-1440.webp";
import vellutoProductSmall from "../assets/projects/velluto-prodotto-720.webp";
import type { SkillName } from "./portfolio";

/**
 * Tutti i progetti mostrati nella home e in /projects, nell'ordine in cui compaiono.
 *
 * Per aggiungere un progetto:
 * 1. salva le immagini in src/assets/projects (WebP, larghe 1440px e 720px);
 * 2. aggiungi una voce a `projects`;
 * 3. se il progetto ha una pagina di dettaglio, compila `detail` e aggiungi l'indirizzo
 *    /projects/<slug> in src/data/seo.ts: da lì arrivano titolo, descrizione e sitemap.
 */

export type ProjectLabel = "Prodotto proprio" | "Progetto personale" | "Concept" | "Cliente";

export type ProjectImage = {
  src: string;
  /** Versione larga 720px, scaricata al posto di `src` quando l'immagine è mostrata in piccolo */
  smallSrc?: string;
  /** Dimensioni in pixel di `src`: il browser riserva lo spazio prima di scaricare l'immagine */
  width: number;
  height: number;
  alt: string;
};

export type ProjectLink =
  /** Pagina di questo sito */
  | { type: "page"; to: string }
  /** Progetto online */
  | { type: "website"; href: string }
  /** Codice sorgente pubblico */
  | { type: "code"; href: string };

export type ProjectDetail = {
  /** Frase sotto il titolo della pagina */
  intro: string;
  /** Avvertenza mostrata sotto la prima immagine, es. per dire che il progetto è dimostrativo */
  note?: string;
  problem: string[];
  solution: string[];
  features: { title: string; text: string }[];
  technologies: { name: string; purpose: string }[];
  screenshots: { image: ProjectImage; caption: string }[];
};

export type Project = {
  /** Identificativo usato nell'indirizzo della pagina di dettaglio: /projects/<slug> */
  slug: string;
  title: string;
  label: ProjectLabel;
  /** Prima il beneficio per chi lo usa, poi che cos'è. Le tecnologie vanno in `tags`. */
  description: string;
  image: ProjectImage;
  /**
   * "screenshot": anteprima del sito in una cornice browser (default)
   * "logo": logo centrato su sfondo sfumato
   */
  cover?: "screenshot" | "logo";
  tags: string[];
  /** Tecnologie e strumenti mostrati come loghi */
  logos: SkillName[];
  /** Senza link la card non è cliccabile e mostra "Demo non disponibile online" */
  link?: ProjectLink;
  detail?: ProjectDetail;
};

/** Screenshot di Velluto: tutti 1440x900, con una versione da 720px. */
const vellutoShot = (src: string, smallSrc: string, alt: string): ProjectImage => ({
  src,
  smallSrc,
  width: 1440,
  height: 900,
  alt,
});

const vellutoHomeImage = vellutoShot(
  vellutoHome,
  vellutoHomeSmall,
  "Home di Velluto: un rossetto rosso aperto accanto al titolo «Colore intenso, fino a 8 ore»",
);

export const projects: Project[] = [
  {
    slug: "pizzatrack",
    title: "PizzaTrack",
    label: "Prodotto proprio",
    description:
      "Sai sempre dove sono i tuoi rider e quanto deve versare ciascuno a fine serata, tra contanti e POS. È un gestionale per le pizzerie che consegnano a domicilio.",
    image: { src: pizzaTrackLogo, width: 512, height: 512, alt: "Logo di PizzaTrack: un trancio di pizza su sfondo azzurro" },
    cover: "logo",
    tags: ["Laravel", "Bootstrap"],
    logos: ["Laravel", "PHP", "Bootstrap", "JavaScript", "HTML5", "GitHub", "Figma", "VS Code"],
    link: { type: "page", to: "/delivery-system" },
  },
  {
    slug: "velluto",
    title: "Velluto",
    label: "Progetto personale",
    description:
      "Chi compra trova il cosmetico adatto alla sua pelle e ordina in pochi passaggi. Chi vende segue ordini, scorte e scadenze da un unico pannello. È un negozio online di cosmetici.",
    image: vellutoHomeImage,
    tags: ["React", "Laravel"],
    logos: ["React", "Laravel", "PHP", "JavaScript", "GitHub"],
    link: { type: "page", to: "/projects/velluto" },
    detail: {
      intro:
        "Un negozio online di cosmetici che accompagna il cliente dalla scelta del prodotto al pagamento, e aiuta chi vende a tenere in ordine il magazzino.",
      note: "Velluto è un progetto dimostrativo: non è un negozio aperto al pubblico. Prodotti, prezzi e scorte che vedi nelle immagini sono di esempio.",
      problem: [
        "Vendere cosmetici online è più complicato che pubblicare un catalogo. Lo stesso rossetto esiste in più tonalità, la stessa crema in più formati, e ognuno ha la sua scorta e a volte il suo prezzo.",
        "Chi compra vuole sapere se un prodotto è adatto alla sua pelle e che cosa contiene. Chi vende deve evitare di accettare ordini per pezzi finiti e accorgersi in tempo dei prodotti vicini alla scadenza.",
      ],
      solution: [
        "Velluto unisce il negozio e il magazzino. Quando un cliente ordina, i pezzi vengono messi da parte subito: due persone non possono comprare lo stesso ultimo pezzo. Se l'ordine viene annullato, i pezzi tornano disponibili da soli.",
        "Chi gestisce il negozio lavora da un pannello riservato, dove trova ordini, prodotti e scorte. Ogni carico, vendita, reso o correzione resta registrato, con la data e chi l'ha fatto.",
      ],
      features: [
        {
          title: "Ricerca per tipo di pelle",
          text: "Il cliente filtra i prodotti per categoria, tipo di pelle e prezzo, oppure li cerca per nome.",
        },
        {
          title: "Tonalità e formati",
          text: "Ogni variante ha il suo colore o formato e la sua scorta e, se serve, un prezzo diverso.",
        },
        {
          title: "Ingredienti in evidenza",
          text: "Ogni scheda ha descrizione, modo d'uso ed elenco degli ingredienti.",
        },
        {
          title: "Acquisto senza registrazione",
          text: "Si può ordinare anche come ospite. Il carrello mostra quanto manca alla spedizione gratuita e alla cassa si sceglie un campioncino omaggio.",
        },
        {
          title: "Gestione degli ordini",
          text: "Dal pannello si cercano gli ordini, si filtrano per stato e si segnano come spediti.",
        },
        {
          title: "Magazzino con scadenze",
          text: "I carichi si registrano anche con un lettore di codici a barre. Il pannello segnala le scorte basse e i lotti in scadenza.",
        },
      ],
      technologies: [
        { name: "React", purpose: "le pagine del negozio e del pannello di gestione" },
        { name: "Laravel", purpose: "ordini, prezzi, scorte e accessi" },
        { name: "MySQL", purpose: "l'archivio di prodotti, ordini e movimenti di magazzino" },
        { name: "Stripe", purpose: "il pagamento con carta" },
        { name: "Three.js", purpose: "il rossetto 3D che si apre scorrendo la home" },
        { name: "Docker", purpose: "l'avvio di tutto il progetto su qualsiasi computer" },
      ],
      screenshots: [
        {
          image: vellutoShot(
            vellutoCatalog,
            vellutoCatalogSmall,
            "Catalogo di Velluto con i filtri per tipo di pelle e prezzo e le schede di siero, crema e detergente",
          ),
          caption: "Il catalogo, con i filtri per tipo di pelle e prezzo",
        },
        {
          image: vellutoShot(
            vellutoProduct,
            vellutoProductSmall,
            "Scheda del rossetto con quattro tonalità da scegliere, prezzo e pulsante per aggiungerlo al carrello",
          ),
          caption: "La scheda prodotto, con la scelta della tonalità",
        },
        {
          image: vellutoShot(
            vellutoCart,
            vellutoCartSmall,
            "Carrello laterale con due prodotti, il subtotale e la barra che indica quanto manca alla spedizione gratuita",
          ),
          caption: "Il carrello, con quanto manca alla spedizione gratuita",
        },
        {
          image: vellutoShot(
            vellutoInventory,
            vellutoInventorySmall,
            "Pagina Magazzino del pannello: ricerca per codice a barre, lotti in scadenza ed elenco delle giacenze",
          ),
          caption: "Il magazzino, con le giacenze e i lotti in scadenza",
        },
        {
          image: vellutoShot(
            vellutoMovements,
            vellutoMovementsSmall,
            "Registro dei movimenti di magazzino con vendite, carichi, rettifiche e ordini annullati",
          ),
          caption: "Il registro, con ogni movimento di magazzino",
        },
      ],
    },
  },
  {
    slug: "rehacktor",
    title: "Rehacktor",
    label: "Progetto personale",
    description:
      "Cerchi un videogioco per nome o per genere, ne leggi la scheda, lo salvi tra i preferiti e lasci la tua recensione. È un sito per scoprire nuovi giochi.",
    image: {
      src: rehacktorHome,
      smallSrc: rehacktorHomeSmall,
      width: 1440,
      height: 854,
      alt: "Home di Rehacktor: elenco dei generi a sinistra e griglia di copertine di videogiochi",
    },
    tags: ["React", "Tailwind CSS"],
    logos: ["React", "Tailwind CSS", "JavaScript", "Supabase", "Node.js", "GitHub", "Figma", "Postman"],
    link: { type: "code", href: "https://github.com/richcardo/rehacktor" },
  },
];
