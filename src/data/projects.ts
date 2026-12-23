import pasticceriaCart from "../assets/projects/pasticceria-carrello-1440.webp";
import pasticceriaCartSmall from "../assets/projects/pasticceria-carrello-720.webp";
import pasticceriaCatalog from "../assets/projects/pasticceria-catalogo-1440.webp";
import pasticceriaCatalogSmall from "../assets/projects/pasticceria-catalogo-720.webp";
import pasticceriaConfirmation from "../assets/projects/pasticceria-conferma-1440.webp";
import pasticceriaConfirmationSmall from "../assets/projects/pasticceria-conferma-720.webp";
import pasticceriaHome from "../assets/projects/pasticceria-home-1440.webp";
import pasticceriaHomeSmall from "../assets/projects/pasticceria-home-720.webp";
import pasticceriaRequest from "../assets/projects/pasticceria-prenotazioni-1440.webp";
import pasticceriaRequestSmall from "../assets/projects/pasticceria-prenotazioni-720.webp";
import pasticceriaPickup from "../assets/projects/pasticceria-ritiro-1440.webp";
import pasticceriaPickupSmall from "../assets/projects/pasticceria-ritiro-720.webp";
import pizzaTrackLogo from "../assets/projects/pizzatrack-logo.webp";
import pizzeriaGallery from "../assets/projects/pizzeria-gallery-1440.webp";
import pizzeriaGallerySmall from "../assets/projects/pizzeria-gallery-720.webp";
import pizzeriaHome from "../assets/projects/pizzeria-home-1440.webp";
import pizzeriaHomeSmall from "../assets/projects/pizzeria-home-720.webp";
import pizzeriaMenuList from "../assets/projects/pizzeria-listino-1440.webp";
import pizzeriaMenuListSmall from "../assets/projects/pizzeria-listino-720.webp";
import pizzeriaMenu3d from "../assets/projects/pizzeria-menu3d-1440.webp";
import pizzeriaMenu3dSmall from "../assets/projects/pizzeria-menu3d-720.webp";
import pizzeriaPopular from "../assets/projects/pizzeria-popolari-1440.webp";
import pizzeriaPopularSmall from "../assets/projects/pizzeria-popolari-720.webp";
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
  /** Pagina di questo sito. Senza `text` il pulsante mostra "Scopri <titolo>". */
  | { type: "page"; to: string; text?: string }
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

/** Screenshot di 1440x900 pixel, con una versione larga 720px. */
const screenshot1440x900 = (src: string, smallSrc: string, alt: string): ProjectImage => ({
  src,
  smallSrc,
  width: 1440,
  height: 900,
  alt,
});

const vellutoHomeImage = screenshot1440x900(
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
    slug: "sito-pizzeria",
    title: "Sito per pizzeria",
    label: "Concept",
    description:
      "Chi ha fame sfoglia il menù con le pizze in 3D, vede subito prezzi e orari e chiama per ordinare. È il sito di una pizzeria d'asporto, con account e galleria di foto.",
    image: screenshot1440x900(
      pizzeriaHome,
      pizzeriaHomeSmall,
      "Home del sito per pizzeria: una pizza in 3D circondata dagli ingredienti, con i pulsanti per aprire il menù e chiamare",
    ),
    tags: ["React", "Laravel", "Three.js"],
    logos: ["React", "Laravel", "PHP", "JavaScript", "GitHub"],
    link: { type: "page", to: "/projects/sito-pizzeria", text: "Scopri il sito della pizzeria" },
    detail: {
      intro:
        "Un sito per una pizzeria d'asporto: il cliente guarda le pizze una per una, sceglie la misura e chiama per ordinare.",
      note: "È un concept, cioè una proposta di sito. Nome, logo e contatti nelle immagini sono generici, mentre voti e foto della galleria sono di esempio.",
      problem: [
        "Il menù di una pizzeria spesso è un volantino di carta o una foto sui social. Dal telefono si legge male, e chi non conosce il locale non sa com'è fatta una pizza finché non la ordina.",
        "Chi vuole ordinare cerca anche altre risposte: se la pizzeria è aperta adesso, quanto costa la pizza gigante, a che numero chiamare.",
      ],
      solution: [
        "Il sito mostra ogni pizza in 3D, con ingredienti e prezzi delle due misure. In alto si legge se la pizzeria è aperta in quel momento, e il pulsante per chiamare è sempre visibile.",
        "Chi si registra salva le pizze preferite e vota quelle che ama di più: chi è indeciso parte dalla classifica. La pizzeria pubblica le sue foto da un'area riservata.",
      ],
      features: [
        {
          title: "Menù in 3D",
          text: "Si passa da una pizza all'altra con le frecce o con un dito, e si trascina la pizza per girarla.",
        },
        {
          title: "Listino completo",
          text: "Tutte le pizze divise per categoria, con ingredienti e prezzo della misura normale e gigante.",
        },
        {
          title: "Aperto o chiuso",
          text: "Il sito controlla l'ora e scrive se la pizzeria è aperta, quando chiude o quando riapre.",
        },
        {
          title: "Pizze più popolari",
          text: "I clienti registrati mettono un cuore alle pizze che amano. I cuori formano la classifica.",
        },
        {
          title: "Galleria di foto",
          text: "Le foto delle pizze scorrono come su un social. Chi è registrato può mettere like e commentare.",
        },
        {
          title: "Area riservata",
          text: "La pizzeria carica le foto, scrive i testi e decide quali pubblicare o ritirare.",
        },
      ],
      technologies: [
        { name: "React", purpose: "le pagine del sito" },
        { name: "Three.js", purpose: "le pizze in 3D" },
        { name: "Laravel", purpose: "account, voti, commenti e foto" },
      ],
      screenshots: [
        {
          image: screenshot1440x900(
            pizzeriaMenu3d,
            pizzeriaMenu3dSmall,
            "Menù 3D con la pizza Diavola su un tagliere, gli ingredienti e i prezzi della misura normale e gigante",
          ),
          caption: "Il menù in 3D, con ingredienti e prezzi",
        },
        {
          image: screenshot1440x900(
            pizzeriaMenuList,
            pizzeriaMenuListSmall,
            "Listino con pizze classiche, bianche e calzoni, ognuna con ingredienti e due prezzi",
          ),
          caption: "Il listino, diviso per categoria",
        },
        {
          image: screenshot1440x900(
            pizzeriaPopular,
            pizzeriaPopularSmall,
            "Classifica delle pizze più popolari con Margherita, Diavola e Friarielli ai primi tre posti",
          ),
          caption: "La classifica, con i cuori dei clienti registrati",
        },
        {
          image: screenshot1440x900(
            pizzeriaGallery,
            pizzeriaGallerySmall,
            "Galleria di foto dentro un tablet, con il profilo della pizzeria e la foto ravvicinata di una pizza",
          ),
          caption: "La galleria, con le foto delle pizze",
        },
      ],
    },
  },
  {
    slug: "sito-pasticceria",
    title: "Sito per pasticceria",
    label: "Concept",
    description:
      "Il cliente ordina dolci e torte dal sito e sceglie giorno e ora in cui passare a ritirarli. È il negozio online di una pasticceria artigianale, con richieste per torte su misura.",
    image: screenshot1440x900(
      pasticceriaHome,
      pasticceriaHomeSmall,
      "Home del sito per pasticceria: una torta al cioccolato su un'alzata, su sfondo a righe bordeaux e crema",
    ),
    tags: ["React"],
    logos: ["React", "JavaScript", "HTML5", "GitHub"],
    link: { type: "page", to: "/projects/sito-pasticceria", text: "Scopri il sito della pasticceria" },
    detail: {
      intro:
        "Un sito per una pasticceria artigianale: il cliente ordina online, sceglie quando ritirare e chiede torte su misura.",
      note: "È un concept, cioè una proposta di sito. Nome, contatti, prodotti e prezzi nelle immagini sono di esempio. In questa versione dimostrativa il pagamento online è simulato.",
      problem: [
        "In una pasticceria molti ordini arrivano al telefono o al banco, mentre c'è gente da servire. Bisogna segnare a mano quante persone, quale scritta sulla torta e quando passa il cliente.",
        "Ogni dolce ha i suoi tempi. Una scatola di biscotti è pronta in poche ore, una torta richiede due giorni: chi ordina non lo sa e rischia di chiedere una data impossibile.",
      ],
      solution: [
        "Il cliente sceglie i dolci dal catalogo e il sito gli propone solo i giorni e gli orari possibili. Li calcola dagli orari di apertura, dalle chiusure e dal dolce che richiede più tempo.",
        "Alla fine riceve un codice da mostrare al banco. Per le torte speciali compila una richiesta con data, numero di persone e descrizione, e la pasticceria lo ricontatta con il prezzo.",
      ],
      features: [
        {
          title: "Catalogo dei dolci",
          text: "I prodotti si filtrano per categoria o si cercano per nome. Ognuno indica in quanto tempo è pronto.",
        },
        {
          title: "Formati e scritte",
          text: "Si sceglie la confezione o il numero di persone. Sulle torte si può chiedere una scritta.",
        },
        {
          title: "Ritiro su appuntamento",
          text: "Il cliente sceglie giorno e ora tra quelli in cui la pasticceria è aperta e l'ordine può essere pronto.",
        },
        {
          title: "Codice d'ordine",
          text: "La conferma riporta giorno, ora e codice da mostrare al banco.",
        },
        {
          title: "Torte su misura",
          text: "Un modulo raccoglie occasione, numero di persone, data e idea del cliente.",
        },
        {
          title: "Area cliente",
          text: "Chi si registra ritrova i propri ordini nel suo account.",
        },
      ],
      technologies: [
        { name: "React", purpose: "le pagine, il carrello e il calcolo degli orari di ritiro" },
        { name: "React Router", purpose: "il passaggio da una pagina all'altra senza ricaricare il sito" },
        { name: "EmailJS", purpose: "l'invio via email di ordini e richieste, da attivare con l'account della pasticceria" },
      ],
      screenshots: [
        {
          image: screenshot1440x900(
            pasticceriaPickup,
            pasticceriaPickupSmall,
            "Scelta del giorno e dell'ora di ritiro, con il riepilogo dell'ordine e il totale",
          ),
          caption: "Il ritiro, con i soli giorni e orari possibili",
        },
        {
          image: screenshot1440x900(
            pasticceriaCatalog,
            pasticceriaCatalogSmall,
            "Catalogo filtrato sui dolci sardi, con formati, prezzi e tempi di preparazione",
          ),
          caption: "Il catalogo, filtrato per categoria",
        },
        {
          image: screenshot1440x900(
            pasticceriaCart,
            pasticceriaCartSmall,
            "Carrello laterale con torta al cioccolato, pardulas e amaretti, il totale e il primo ritiro disponibile",
          ),
          caption: "Il carrello, con il primo ritiro disponibile",
        },
        {
          image: screenshot1440x900(
            pasticceriaConfirmation,
            pasticceriaConfirmationSmall,
            "Conferma dell'ordine con codice, giorno e ora del ritiro",
          ),
          caption: "La conferma, con il codice da mostrare al banco",
        },
        {
          image: screenshot1440x900(
            pasticceriaRequest,
            pasticceriaRequestSmall,
            "Modulo per chiedere una torta su misura, con numero di persone, data e descrizione",
          ),
          caption: "La richiesta per una torta su misura",
        },
      ],
    },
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
          image: screenshot1440x900(
            vellutoCatalog,
            vellutoCatalogSmall,
            "Catalogo di Velluto con i filtri per tipo di pelle e prezzo e le schede di siero, crema e detergente",
          ),
          caption: "Il catalogo, con i filtri per tipo di pelle e prezzo",
        },
        {
          image: screenshot1440x900(
            vellutoProduct,
            vellutoProductSmall,
            "Scheda del rossetto con quattro tonalità da scegliere, prezzo e pulsante per aggiungerlo al carrello",
          ),
          caption: "La scheda prodotto, con la scelta della tonalità",
        },
        {
          image: screenshot1440x900(
            vellutoCart,
            vellutoCartSmall,
            "Carrello laterale con due prodotti, il subtotale e la barra che indica quanto manca alla spedizione gratuita",
          ),
          caption: "Il carrello, con quanto manca alla spedizione gratuita",
        },
        {
          image: screenshot1440x900(
            vellutoInventory,
            vellutoInventorySmall,
            "Pagina Magazzino del pannello: ricerca per codice a barre, lotti in scadenza ed elenco delle giacenze",
          ),
          caption: "Il magazzino, con le giacenze e i lotti in scadenza",
        },
        {
          image: screenshot1440x900(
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
