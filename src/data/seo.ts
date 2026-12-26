/**
 * Dati che Google e i social leggono per ogni pagina.
 * Usati in due punti: vite.config.ts li scrive nei file HTML durante la build,
 * Layout.tsx aggiorna titolo e descrizione quando si cambia pagina o lingua nel browser.
 */

import { inEachLanguage, languageOfPath, languages, type Language, type Translate } from "../i18n/language";
import { findPagePath, pagePaths, pathInLanguage, type PagePath } from "../i18n/paths";

/** Indirizzo pubblico del sito, senza barra finale. Con "www" perché Vercel reindirizza lì il dominio senza "www". */
export const SITE_URL = "https://www.cardiariccardodev.app";

/** Profili pubblici: mostrati nel sito e comunicati a Google come profili della stessa persona. */
export const profileLinks = {
  github: "https://github.com/richcardo",
  linkedin: "https://www.linkedin.com/in/riccardo-cardia-webdeveloper/",
  instagram: "https://www.instagram.com/riccardocardia.dev/",
};

type SeoTexts = {
  title: string;
  description: string;
  /** Solo per le pagine che presentano un servizio: vite.config.ts ne ricava i dati strutturati Service per Google. */
  service?: { name: string; audience: string };
};

export type PageSeo = SeoTexts & {
  /** Indirizzo nella lingua `language` */
  path: string;
  language: Language;
  /** Indirizzi completi della stessa pagina in ogni lingua */
  urlsByLanguage: Record<Language, string>;
};

const seoTexts = (t: Translate): Record<PagePath, SeoTexts> => ({
  "/": {
    title: t("Riccardo Cardia · Sviluppatore web a Cagliari", "Riccardo Cardia · Web developer in Cagliari, Sardinia"),
    description: t(
      "Riccardo Cardia, sviluppatore web a Cagliari: siti web, e-commerce e gestionali su misura per le attività locali della Sardegna. Parliamo del tuo progetto.",
      "Riccardo Cardia, web developer in Cagliari: websites, online stores and custom software for local businesses in Sardinia. Let's talk about your project.",
    ),
  },
  "/gestionali-su-misura-cagliari": {
    title: t(
      "Gestionali su misura a Cagliari · Riccardo Cardia",
      "Custom business software in Cagliari · Riccardo Cardia",
    ),
    description: t(
      "Lavori ancora con carta, Excel o WhatsApp? Realizzo gestionali su misura a Cagliari: ordini, clienti e incassi in un solo posto. Richiedi un preventivo.",
      "Still running your business on paper, Excel or WhatsApp? I build custom software in Cagliari: orders, customers and payments in one place. Request a quote.",
    ),
    service: {
      name: t("Gestionali su misura", "Custom business software"),
      audience: t(
        "Attività locali che lavorano con carta, Excel o WhatsApp",
        "Local businesses that work with paper, Excel or WhatsApp",
      ),
    },
  },
  "/siti-web-ristoranti-cagliari": {
    title: t(
      "Siti web per ristoranti a Cagliari · Riccardo Cardia",
      "Restaurant websites in Cagliari · Riccardo Cardia",
    ),
    description: t(
      "Menu online, prenotazioni e ordini dal sito, visibilità su Google: realizzo siti per ristoranti, pizzerie e pasticcerie a Cagliari. Richiedi un preventivo.",
      "Online menu, bookings, orders and visibility on Google: I build websites for restaurants, pizzerias and pastry shops in Cagliari. Request a quote.",
    ),
    service: {
      name: t(
        "Siti web per ristoranti, pizzerie e pasticcerie",
        "Websites for restaurants, pizzerias and pastry shops",
      ),
      audience: t("Ristoranti, pizzerie e pasticcerie", "Restaurants, pizzerias and pastry shops"),
    },
  },
  "/projects": {
    title: t("Progetti e certificazioni · Riccardo Cardia", "Projects and certifications · Riccardo Cardia"),
    description: t(
      "I progetti di Riccardo Cardia: gestionali, e-commerce e siti realizzati con React, Laravel e Tailwind CSS, con le certificazioni da sviluppatore web.",
      "Projects by Riccardo Cardia: business software, online stores and websites built with React, Laravel and Tailwind CSS, plus web developer certifications.",
    ),
  },
  "/projects/sito-pizzeria": {
    title: t("Sito per pizzeria con menù 3D · Riccardo Cardia", "Pizzeria website with a 3D menu · Riccardo Cardia"),
    description: t(
      "Concept di sito per una pizzeria d'asporto: menù con pizze in 3D, listino, orari, classifica delle preferite e galleria. Realizzato con React e Laravel.",
      "Website concept for a takeaway pizzeria: a menu with 3D pizzas, price list, opening hours, customer favorites and a gallery. Built with React and Laravel.",
    ),
  },
  "/projects/sito-pasticceria": {
    title: t("Sito per pasticceria con ordini · Riccardo Cardia", "Pastry shop website with orders · Riccardo Cardia"),
    description: t(
      "Concept di sito per una pasticceria: catalogo dei dolci, ordini online con giorno e ora di ritiro e richieste per torte su misura. Realizzato con React.",
      "Website concept for a pastry shop: catalog, online orders with a pickup day and time, and requests for custom cakes. Built with React.",
    ),
  },
  "/projects/velluto": {
    title: t("Velluto: e-commerce di cosmetici · Riccardo Cardia", "Velluto: online cosmetics store · Riccardo Cardia"),
    description: t(
      "Velluto è un e-commerce di cosmetici con catalogo, carrello, ordini e magazzino in un unico pannello. Progetto personale realizzato con React e Laravel.",
      "Velluto is an online cosmetics store with catalog, cart, orders and inventory in a single dashboard. A personal project built with React and Laravel.",
    ),
  },
  "/delivery-system": {
    title: t("PizzaTrack: gestionale consegne per pizzerie", "PizzaTrack: delivery software for pizzerias"),
    description: t(
      "PizzaTrack è il gestionale per pizzerie che traccia le consegne in tempo reale, calcola gli incassi di ogni rider e mostra statistiche su clienti e orari.",
      "PizzaTrack is software for pizzerias that tracks deliveries in real time, adds up what each rider collected and shows statistics on customers and peak hours.",
    ),
  },
  "/contact": {
    title: t("Contatti · Sviluppatore web a Cagliari", "Contact · Web developer in Cagliari, Sardinia"),
    description: t(
      "Hai un sito da rinnovare o un gestionale da realizzare? Contatta Riccardo Cardia, sviluppatore web a Cagliari, via email, telefono o WhatsApp.",
      "Need a new website or custom software for your business? Contact Riccardo Cardia, web developer in Cagliari, by email, phone or WhatsApp.",
    ),
  },
  "/privacy": {
    title: t("Privacy e cookie · Riccardo Cardia", "Privacy and cookies · Riccardo Cardia"),
    description: t(
      "Quali dati raccoglie il sito di Riccardo Cardia quando mi scrivi o lo visiti, perché li uso, per quanto tempo li conservo e come chiederne la cancellazione.",
      "What data Riccardo Cardia's website collects when you write to me or visit it, why I use it, how long I keep it and how to ask me to delete it.",
    ),
  },
});

const pagesByLanguage = inEachLanguage((t, language) => {
  const texts = seoTexts(t);
  return pagePaths.map((page): PageSeo => ({
    ...texts[page],
    path: pathInLanguage(page, language),
    language,
    urlsByLanguage: inEachLanguage((_, other) => SITE_URL + pathInLanguage(page, other)),
  }));
});

/** Pagine da far indicizzare, in tutte le lingue: sono anche quelle elencate in sitemap.xml. La prima è la home italiana. */
export const pages: PageSeo[] = languages.flatMap((language) => pagesByLanguage[language]);

/** Usate per gli indirizzi che non esistono: non compaiono nella sitemap. */
export const notFoundPages = inEachLanguage((t, language): PageSeo => ({
  path: t("/404", "/en/404"),
  language,
  title: t("Pagina non trovata · Riccardo Cardia", "Page not found · Riccardo Cardia"),
  description: t("La pagina che cerchi non esiste.", "The page you are looking for does not exist."),
  urlsByLanguage: { it: `${SITE_URL}/404`, en: `${SITE_URL}/en/404` },
}));

export const isNotFoundPage = (page: PageSeo) => page === notFoundPages[page.language];

/** Dati della pagina che si trova a un indirizzo. Se l'indirizzo non esiste, quelli della pagina 404 nella stessa lingua. */
export function findPageSeo(pathname: string): PageSeo {
  const language = languageOfPath(pathname);
  const page = findPagePath(pathname);
  if (!page) return notFoundPages[language];
  return pagesByLanguage[language][pagePaths.indexOf(page)];
}
