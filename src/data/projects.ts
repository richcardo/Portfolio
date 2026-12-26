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
import { inEachLanguage, type Translate } from "../i18n/language";
import type { PagePath } from "../i18n/paths";
import type { SkillName } from "./portfolio";

/**
 * Tutti i progetti mostrati nella home e in /projects, nell'ordine in cui compaiono, in italiano e in inglese.
 *
 * Per aggiungere un progetto:
 * 1. salva le immagini in src/assets/projects (WebP, larghe 1440px e 720px);
 * 2. aggiungi una voce a `projects`, scrivendo ogni testo nelle due lingue: t("italiano", "inglese");
 * 3. se il progetto ha una pagina di dettaglio, compila `detail` e aggiungi l'indirizzo italiano /projects/<slug>
 *    e quello inglese in src/i18n/paths.ts: TypeScript segnala gli altri file da completare.
 */

/** Etichette che dicono per chi è nato un progetto. */
const projectLabels = (t: Translate) => ({
  ownProduct: t("Prodotto proprio", "My own product"),
  personal: t("Progetto personale", "Personal project"),
  concept: "Concept",
  client: t("Cliente", "Client"),
});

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
  | { type: "page"; to: PagePath; text?: string }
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
  /** Identificativo del progetto, uguale in tutte le lingue. L'indirizzo della pagina di dettaglio è in src/i18n/paths.ts */
  slug: string;
  title: string;
  /** Una delle etichette di projectLabels */
  label: string;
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

const vellutoHomeImage = (t: Translate) =>
  screenshot1440x900(
    vellutoHome,
    vellutoHomeSmall,
    t(
      "Home di Velluto: un rossetto rosso aperto accanto al titolo «Colore intenso, fino a 8 ore»",
      "Velluto home page: an open red lipstick next to the headline “Colore intenso, fino a 8 ore” (intense color, up to 8 hours)",
    ),
  );

export const projects = inEachLanguage((t): Project[] => [
  {
    slug: "pizzatrack",
    title: "PizzaTrack",
    label: projectLabels(t).ownProduct,
    description: t(
      "Sai sempre dove sono i tuoi rider e quanto deve versare ciascuno a fine serata, tra contanti e POS. È un gestionale per le pizzerie che consegnano a domicilio.",
      "You always know where your riders are and how much each one has to hand in at the end of the night, in cash and card payments. It is software for pizzerias that deliver.",
    ),
    image: {
      src: pizzaTrackLogo,
      width: 512,
      height: 512,
      alt: t(
        "Logo di PizzaTrack: un trancio di pizza su sfondo azzurro",
        "PizzaTrack logo: a slice of pizza on a light blue background",
      ),
    },
    cover: "logo",
    tags: ["Laravel", "Bootstrap"],
    logos: ["Laravel", "PHP", "Bootstrap", "JavaScript", "HTML5", "GitHub", "Figma", "VS Code"],
    link: { type: "page", to: "/delivery-system" },
  },
  {
    slug: "sito-pizzeria",
    title: t("Sito per pizzeria", "Pizzeria website"),
    label: projectLabels(t).concept,
    description: t(
      "Chi ha fame sfoglia il menù con le pizze in 3D, vede subito prezzi e orari e chiama per ordinare. È il sito di una pizzeria d'asporto, con account e galleria di foto.",
      "Hungry customers browse a menu with 3D pizzas, see prices and opening hours right away and call to order. It is the website of a takeaway pizzeria, with accounts and a photo gallery.",
    ),
    image: screenshot1440x900(
      pizzeriaHome,
      pizzeriaHomeSmall,
      t(
        "Home del sito per pizzeria: una pizza in 3D circondata dagli ingredienti, con i pulsanti per aprire il menù e chiamare",
        "Pizzeria website home page: a 3D pizza surrounded by its ingredients, with buttons to open the menu and to call",
      ),
    ),
    tags: ["React", "Laravel", "Three.js"],
    logos: ["React", "Laravel", "PHP", "JavaScript", "GitHub"],
    link: {
      type: "page",
      to: "/projects/sito-pizzeria",
      text: t("Scopri il sito della pizzeria", "Discover the pizzeria website"),
    },
    detail: {
      intro: t(
        "Un sito per una pizzeria d'asporto: il cliente guarda le pizze una per una, sceglie la misura e chiama per ordinare.",
        "A website for a takeaway pizzeria: customers look at the pizzas one by one, choose a size and call to order.",
      ),
      note: t(
        "È un concept, cioè una proposta di sito. Nome, logo e contatti nelle immagini sono generici, mentre voti e foto della galleria sono di esempio.",
        "This is a concept, a proposal for a website. The name, logo and contact details in the images are generic, and the votes and gallery photos are examples. The website is in Italian.",
      ),
      problem: [
        t(
          "Il menù di una pizzeria spesso è un volantino di carta o una foto sui social. Dal telefono si legge male, e chi non conosce il locale non sa com'è fatta una pizza finché non la ordina.",
          "A pizzeria's menu is often a paper flyer or a photo on social media. It is hard to read on a phone, and people who don't know the place can't tell what a pizza looks like until they order it.",
        ),
        t(
          "Chi vuole ordinare cerca anche altre risposte: se la pizzeria è aperta adesso, quanto costa la pizza gigante, a che numero chiamare.",
          "People who want to order also have other questions: is the pizzeria open right now, how much is the giant pizza, which number should I call.",
        ),
      ],
      solution: [
        t(
          "Il sito mostra ogni pizza in 3D, con ingredienti e prezzi delle due misure. In alto si legge se la pizzeria è aperta in quel momento, e il pulsante per chiamare è sempre visibile.",
          "The website shows every pizza in 3D, with its ingredients and the prices of both sizes. The top of the page says whether the pizzeria is open at that moment, and the call button is always visible.",
        ),
        t(
          "Chi si registra salva le pizze preferite e vota quelle che ama di più: chi è indeciso parte dalla classifica. La pizzeria pubblica le sue foto da un'area riservata.",
          "Registered customers save their favorite pizzas and vote for the ones they love most, so anyone who can't decide can start from the ranking. The pizzeria publishes its photos from a private area.",
        ),
      ],
      features: [
        {
          title: t("Menù in 3D", "3D menu"),
          text: t(
            "Si passa da una pizza all'altra con le frecce o con un dito, e si trascina la pizza per girarla.",
            "Move from one pizza to the next with the arrows or a finger, and drag a pizza to turn it around.",
          ),
        },
        {
          title: t("Listino completo", "Full price list"),
          text: t(
            "Tutte le pizze divise per categoria, con ingredienti e prezzo della misura normale e gigante.",
            "All the pizzas by category, with ingredients and prices for the regular and giant sizes.",
          ),
        },
        {
          title: t("Aperto o chiuso", "Open or closed"),
          text: t(
            "Il sito controlla l'ora e scrive se la pizzeria è aperta, quando chiude o quando riapre.",
            "The website checks the time and says whether the pizzeria is open, when it closes or when it opens again.",
          ),
        },
        {
          title: t("Pizze più popolari", "Most popular pizzas"),
          text: t(
            "I clienti registrati mettono un cuore alle pizze che amano. I cuori formano la classifica.",
            "Registered customers give a heart to the pizzas they love. The hearts make up the ranking.",
          ),
        },
        {
          title: t("Galleria di foto", "Photo gallery"),
          text: t(
            "Le foto delle pizze scorrono come su un social. Chi è registrato può mettere like e commentare.",
            "Pizza photos scroll like a social media feed. Registered customers can like and comment.",
          ),
        },
        {
          title: t("Area riservata", "Private area"),
          text: t(
            "La pizzeria carica le foto, scrive i testi e decide quali pubblicare o ritirare.",
            "The pizzeria uploads photos, writes the captions and decides which ones to publish or take down.",
          ),
        },
      ],
      technologies: [
        { name: "React", purpose: t("le pagine del sito", "the website pages") },
        { name: "Three.js", purpose: t("le pizze in 3D", "the 3D pizzas") },
        { name: "Laravel", purpose: t("account, voti, commenti e foto", "accounts, votes, comments and photos") },
      ],
      screenshots: [
        {
          image: screenshot1440x900(
            pizzeriaMenu3d,
            pizzeriaMenu3dSmall,
            t(
              "Menù 3D con la pizza Diavola su un tagliere, gli ingredienti e i prezzi della misura normale e gigante",
              "3D menu showing the Diavola pizza on a wooden board, with its ingredients and the prices of the regular and giant sizes",
            ),
          ),
          caption: t("Il menù in 3D, con ingredienti e prezzi", "The 3D menu, with ingredients and prices"),
        },
        {
          image: screenshot1440x900(
            pizzeriaMenuList,
            pizzeriaMenuListSmall,
            t(
              "Listino con pizze classiche, bianche e calzoni, ognuna con ingredienti e due prezzi",
              "Price list with classic pizzas, white pizzas and calzones, each with its ingredients and two prices",
            ),
          ),
          caption: t("Il listino, diviso per categoria", "The price list, by category"),
        },
        {
          image: screenshot1440x900(
            pizzeriaPopular,
            pizzeriaPopularSmall,
            t(
              "Classifica delle pizze più popolari con Margherita, Diavola e Friarielli ai primi tre posti",
              "Ranking of the most popular pizzas, with Margherita, Diavola and Friarielli in the top three",
            ),
          ),
          caption: t(
            "La classifica, con i cuori dei clienti registrati",
            "The ranking, with hearts from registered customers",
          ),
        },
        {
          image: screenshot1440x900(
            pizzeriaGallery,
            pizzeriaGallerySmall,
            t(
              "Galleria di foto dentro un tablet, con il profilo della pizzeria e la foto ravvicinata di una pizza",
              "Photo gallery inside a tablet, with the pizzeria's profile and a close-up of a pizza",
            ),
          ),
          caption: t("La galleria, con le foto delle pizze", "The gallery, with photos of the pizzas"),
        },
      ],
    },
  },
  {
    slug: "sito-pasticceria",
    title: t("Sito per pasticceria", "Pastry shop website"),
    label: projectLabels(t).concept,
    description: t(
      "Il cliente ordina dolci e torte dal sito e sceglie giorno e ora in cui passare a ritirarli. È il negozio online di una pasticceria artigianale, con richieste per torte su misura.",
      "Customers order pastries and cakes on the website and choose the day and time to pick them up. It is the online store of an artisan pastry shop, with requests for custom cakes.",
    ),
    image: screenshot1440x900(
      pasticceriaHome,
      pasticceriaHomeSmall,
      t(
        "Home del sito per pasticceria: una torta al cioccolato su un'alzata, su sfondo a righe bordeaux e crema",
        "Pastry shop website home page: a chocolate cake on a stand, on a burgundy and cream striped background",
      ),
    ),
    tags: ["React"],
    logos: ["React", "JavaScript", "HTML5", "GitHub"],
    link: {
      type: "page",
      to: "/projects/sito-pasticceria",
      text: t("Scopri il sito della pasticceria", "Discover the pastry shop website"),
    },
    detail: {
      intro: t(
        "Un sito per una pasticceria artigianale: il cliente ordina online, sceglie quando ritirare e chiede torte su misura.",
        "A website for an artisan pastry shop: customers order online, choose when to pick up and ask for custom cakes.",
      ),
      note: t(
        "È un concept, cioè una proposta di sito. Nome, contatti, prodotti e prezzi nelle immagini sono di esempio. In questa versione dimostrativa il pagamento online è simulato.",
        "This is a concept, a proposal for a website. The name, contact details, products and prices in the images are examples. In this demo version online payment is simulated. The website is in Italian.",
      ),
      problem: [
        t(
          "In una pasticceria molti ordini arrivano al telefono o al banco, mentre c'è gente da servire. Bisogna segnare a mano quante persone, quale scritta sulla torta e quando passa il cliente.",
          "In a pastry shop many orders come in by phone or at the counter, while there are people waiting to be served. Someone has to write down by hand how many people the cake is for, what to write on it and when the customer is coming.",
        ),
        t(
          "Ogni dolce ha i suoi tempi. Una scatola di biscotti è pronta in poche ore, una torta richiede due giorni: chi ordina non lo sa e rischia di chiedere una data impossibile.",
          "Every product takes a different time. A box of cookies is ready in a few hours, a cake takes two days: customers don't know that and may ask for an impossible date.",
        ),
      ],
      solution: [
        t(
          "Il cliente sceglie i dolci dal catalogo e il sito gli propone solo i giorni e gli orari possibili. Li calcola dagli orari di apertura, dalle chiusure e dal dolce che richiede più tempo.",
          "Customers choose from the catalog and the website only offers the days and times that are possible. It works them out from the opening hours, the closing days and the item that takes longest to make.",
        ),
        t(
          "Alla fine riceve un codice da mostrare al banco. Per le torte speciali compila una richiesta con data, numero di persone e descrizione, e la pasticceria lo ricontatta con il prezzo.",
          "At the end they get a code to show at the counter. For special cakes they fill in a request with the date, number of people and a description, and the pastry shop gets back to them with a price.",
        ),
      ],
      features: [
        {
          title: t("Catalogo dei dolci", "Product catalog"),
          text: t(
            "I prodotti si filtrano per categoria o si cercano per nome. Ognuno indica in quanto tempo è pronto.",
            "Products can be filtered by category or searched by name. Each one says how long it takes to prepare.",
          ),
        },
        {
          title: t("Formati e scritte", "Sizes and messages"),
          text: t(
            "Si sceglie la confezione o il numero di persone. Sulle torte si può chiedere una scritta.",
            "Customers choose the box size or the number of people. They can ask for a message on cakes.",
          ),
        },
        {
          title: t("Ritiro su appuntamento", "Scheduled pickup"),
          text: t(
            "Il cliente sceglie giorno e ora tra quelli in cui la pasticceria è aperta e l'ordine può essere pronto.",
            "Customers choose a day and time when the shop is open and the order can be ready.",
          ),
        },
        {
          title: t("Codice d'ordine", "Order code"),
          text: t(
            "La conferma riporta giorno, ora e codice da mostrare al banco.",
            "The confirmation shows the day, the time and the code to show at the counter.",
          ),
        },
        {
          title: t("Torte su misura", "Custom cakes"),
          text: t(
            "Un modulo raccoglie occasione, numero di persone, data e idea del cliente.",
            "A form collects the occasion, number of people, date and the customer's idea.",
          ),
        },
        {
          title: t("Area cliente", "Customer area"),
          text: t(
            "Chi si registra ritrova i propri ordini nel suo account.",
            "Registered customers find their orders in their account.",
          ),
        },
      ],
      technologies: [
        {
          name: "React",
          purpose: t(
            "le pagine, il carrello e il calcolo degli orari di ritiro",
            "the pages, the cart and working out the pickup times",
          ),
        },
        {
          name: "React Router",
          purpose: t(
            "il passaggio da una pagina all'altra senza ricaricare il sito",
            "moving between pages without reloading the website",
          ),
        },
        {
          name: "EmailJS",
          purpose: t(
            "l'invio via email di ordini e richieste, da attivare con l'account della pasticceria",
            "sending orders and requests by email, to be activated with the pastry shop's account",
          ),
        },
      ],
      screenshots: [
        {
          image: screenshot1440x900(
            pasticceriaPickup,
            pasticceriaPickupSmall,
            t(
              "Scelta del giorno e dell'ora di ritiro, con il riepilogo dell'ordine e il totale",
              "Choosing the pickup day and time, with the order summary and total",
            ),
          ),
          caption: t(
            "Il ritiro, con i soli giorni e orari possibili",
            "Pickup, showing only the days and times that are possible",
          ),
        },
        {
          image: screenshot1440x900(
            pasticceriaCatalog,
            pasticceriaCatalogSmall,
            t(
              "Catalogo filtrato sui dolci sardi, con formati, prezzi e tempi di preparazione",
              "Catalog filtered by Sardinian pastries, with sizes, prices and preparation times",
            ),
          ),
          caption: t("Il catalogo, filtrato per categoria", "The catalog, filtered by category"),
        },
        {
          image: screenshot1440x900(
            pasticceriaCart,
            pasticceriaCartSmall,
            t(
              "Carrello laterale con torta al cioccolato, pardulas e amaretti, il totale e il primo ritiro disponibile",
              "Side cart with a chocolate cake, pardulas and amaretti, the total and the first available pickup",
            ),
          ),
          caption: t("Il carrello, con il primo ritiro disponibile", "The cart, with the first available pickup"),
        },
        {
          image: screenshot1440x900(
            pasticceriaConfirmation,
            pasticceriaConfirmationSmall,
            t(
              "Conferma dell'ordine con codice, giorno e ora del ritiro",
              "Order confirmation with the code and the pickup day and time",
            ),
          ),
          caption: t(
            "La conferma, con il codice da mostrare al banco",
            "The confirmation, with the code to show at the counter",
          ),
        },
        {
          image: screenshot1440x900(
            pasticceriaRequest,
            pasticceriaRequestSmall,
            t(
              "Modulo per chiedere una torta su misura, con numero di persone, data e descrizione",
              "Form to request a custom cake, with number of people, date and description",
            ),
          ),
          caption: t("La richiesta per una torta su misura", "The request for a custom cake"),
        },
      ],
    },
  },
  {
    slug: "velluto",
    title: "Velluto",
    label: projectLabels(t).personal,
    description: t(
      "Chi compra trova il cosmetico adatto alla sua pelle e ordina in pochi passaggi. Chi vende segue ordini, scorte e scadenze da un unico pannello. È un negozio online di cosmetici.",
      "Shoppers find the right cosmetics for their skin and order in a few steps. The seller follows orders, stock and expiry dates from a single dashboard. It is an online cosmetics store.",
    ),
    image: vellutoHomeImage(t),
    tags: ["React", "Laravel"],
    logos: ["React", "Laravel", "PHP", "JavaScript", "GitHub"],
    link: { type: "page", to: "/projects/velluto" },
    detail: {
      intro: t(
        "Un negozio online di cosmetici che accompagna il cliente dalla scelta del prodotto al pagamento, e aiuta chi vende a tenere in ordine il magazzino.",
        "An online cosmetics store that guides customers from choosing a product to paying for it, and helps the seller keep the inventory in order.",
      ),
      note: t(
        "Velluto è un progetto dimostrativo: non è un negozio aperto al pubblico. Prodotti, prezzi e scorte che vedi nelle immagini sono di esempio.",
        "Velluto is a demo project, not a store open to the public. The products, prices and stock levels in the images are examples. The website is in Italian.",
      ),
      problem: [
        t(
          "Vendere cosmetici online è più complicato che pubblicare un catalogo. Lo stesso rossetto esiste in più tonalità, la stessa crema in più formati, e ognuno ha la sua scorta e a volte il suo prezzo.",
          "Selling cosmetics online is more complicated than publishing a catalog. The same lipstick comes in several shades, the same cream in several sizes, and each one has its own stock and sometimes its own price.",
        ),
        t(
          "Chi compra vuole sapere se un prodotto è adatto alla sua pelle e che cosa contiene. Chi vende deve evitare di accettare ordini per pezzi finiti e accorgersi in tempo dei prodotti vicini alla scadenza.",
          "Shoppers want to know whether a product suits their skin and what is in it. The seller must avoid taking orders for items that are sold out, and notice in time when products are about to expire.",
        ),
      ],
      solution: [
        t(
          "Velluto unisce il negozio e il magazzino. Quando un cliente ordina, i pezzi vengono messi da parte subito: due persone non possono comprare lo stesso ultimo pezzo. Se l'ordine viene annullato, i pezzi tornano disponibili da soli.",
          "Velluto combines the store and the inventory. When a customer orders, the items are set aside immediately, so two people can't buy the same last item. If the order is canceled, the items automatically become available again.",
        ),
        t(
          "Chi gestisce il negozio lavora da un pannello riservato, dove trova ordini, prodotti e scorte. Ogni carico, vendita, reso o correzione resta registrato, con la data e chi l'ha fatto.",
          "The store manager works from a private dashboard with orders, products and stock. Every delivery, sale, return or correction is recorded, with the date and who made it.",
        ),
      ],
      features: [
        {
          title: t("Ricerca per tipo di pelle", "Search by skin type"),
          text: t(
            "Il cliente filtra i prodotti per categoria, tipo di pelle e prezzo, oppure li cerca per nome.",
            "Customers filter products by category, skin type and price, or search for them by name.",
          ),
        },
        {
          title: t("Tonalità e formati", "Shades and sizes"),
          text: t(
            "Ogni variante ha il suo colore o formato e la sua scorta e, se serve, un prezzo diverso.",
            "Each variant has its own color or size, its own stock and, if needed, a different price.",
          ),
        },
        {
          title: t("Ingredienti in evidenza", "Clear ingredients"),
          text: t(
            "Ogni scheda ha descrizione, modo d'uso ed elenco degli ingredienti.",
            "Every product page has a description, directions for use and a list of ingredients.",
          ),
        },
        {
          title: t("Acquisto senza registrazione", "Guest checkout"),
          text: t(
            "Si può ordinare anche come ospite. Il carrello mostra quanto manca alla spedizione gratuita e alla cassa si sceglie un campioncino omaggio.",
            "Customers can order without an account. The cart shows how much is left to reach free shipping, and at checkout they choose a free sample.",
          ),
        },
        {
          title: t("Gestione degli ordini", "Order management"),
          text: t(
            "Dal pannello si cercano gli ordini, si filtrano per stato e si segnano come spediti.",
            "From the dashboard, orders can be searched, filtered by status and marked as shipped.",
          ),
        },
        {
          title: t("Magazzino con scadenze", "Inventory with expiry dates"),
          text: t(
            "I carichi si registrano anche con un lettore di codici a barre. Il pannello segnala le scorte basse e i lotti in scadenza.",
            "Incoming stock can also be recorded with a barcode scanner. The dashboard flags low stock and batches about to expire.",
          ),
        },
      ],
      technologies: [
        {
          name: "React",
          purpose: t(
            "le pagine del negozio e del pannello di gestione",
            "the store pages and the management dashboard",
          ),
        },
        { name: "Laravel", purpose: t("ordini, prezzi, scorte e accessi", "orders, prices, stock and logins") },
        {
          name: "MySQL",
          purpose: t(
            "l'archivio di prodotti, ordini e movimenti di magazzino",
            "storing products, orders and stock movements",
          ),
        },
        { name: "Stripe", purpose: t("il pagamento con carta", "card payments") },
        {
          name: "Three.js",
          purpose: t(
            "il rossetto 3D che si apre scorrendo la home",
            "the 3D lipstick that opens as you scroll the home page",
          ),
        },
        {
          name: "Docker",
          purpose: t(
            "l'avvio di tutto il progetto su qualsiasi computer",
            "starting the whole project on any computer",
          ),
        },
      ],
      screenshots: [
        {
          image: screenshot1440x900(
            vellutoCatalog,
            vellutoCatalogSmall,
            t(
              "Catalogo di Velluto con i filtri per tipo di pelle e prezzo e le schede di siero, crema e detergente",
              "Velluto catalog with filters for skin type and price, showing a serum, a cream and a cleanser",
            ),
          ),
          caption: t(
            "Il catalogo, con i filtri per tipo di pelle e prezzo",
            "The catalog, with filters for skin type and price",
          ),
        },
        {
          image: screenshot1440x900(
            vellutoProduct,
            vellutoProductSmall,
            t(
              "Scheda del rossetto con quattro tonalità da scegliere, prezzo e pulsante per aggiungerlo al carrello",
              "Lipstick page with four shades to choose from, the price and the button to add it to the cart",
            ),
          ),
          caption: t("La scheda prodotto, con la scelta della tonalità", "The product page, with a choice of shades"),
        },
        {
          image: screenshot1440x900(
            vellutoCart,
            vellutoCartSmall,
            t(
              "Carrello laterale con due prodotti, il subtotale e la barra che indica quanto manca alla spedizione gratuita",
              "Side cart with two products, the subtotal and a bar showing how much is left to reach free shipping",
            ),
          ),
          caption: t(
            "Il carrello, con quanto manca alla spedizione gratuita",
            "The cart, showing how much is left to reach free shipping",
          ),
        },
        {
          image: screenshot1440x900(
            vellutoInventory,
            vellutoInventorySmall,
            t(
              "Pagina Magazzino del pannello: ricerca per codice a barre, lotti in scadenza ed elenco delle giacenze",
              "Inventory page of the dashboard: barcode search, batches about to expire and the list of items in stock",
            ),
          ),
          caption: t(
            "Il magazzino, con le giacenze e i lotti in scadenza",
            "The inventory, with stock levels and batches about to expire",
          ),
        },
        {
          image: screenshot1440x900(
            vellutoMovements,
            vellutoMovementsSmall,
            t(
              "Registro dei movimenti di magazzino con vendite, carichi, rettifiche e ordini annullati",
              "Stock movement log with sales, deliveries, corrections and canceled orders",
            ),
          ),
          caption: t("Il registro, con ogni movimento di magazzino", "The log, with every stock movement"),
        },
      ],
    },
  },
  {
    slug: "rehacktor",
    title: "Rehacktor",
    label: projectLabels(t).personal,
    description: t(
      "Cerchi un videogioco per nome o per genere, ne leggi la scheda, lo salvi tra i preferiti e lasci la tua recensione. È un sito per scoprire nuovi giochi.",
      "Search for a video game by name or genre, read about it, save it to your favorites and leave a review. It is a website for discovering new games.",
    ),
    image: {
      src: rehacktorHome,
      smallSrc: rehacktorHomeSmall,
      width: 1440,
      height: 854,
      alt: t(
        "Home di Rehacktor: elenco dei generi a sinistra e griglia di copertine di videogiochi",
        "Rehacktor home page: a list of genres on the left and a grid of video game covers",
      ),
    },
    tags: ["React", "Tailwind CSS"],
    logos: ["React", "Tailwind CSS", "JavaScript", "Supabase", "Node.js", "GitHub", "Figma", "Postman"],
    link: { type: "code", href: "https://github.com/richcardo/rehacktor" },
  },
]);
