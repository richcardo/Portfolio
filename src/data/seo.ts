/**
 * Dati che Google e i social leggono per ogni pagina.
 * Usati in due punti: vite.config.ts li scrive nei file HTML durante la build,
 * Layout.tsx aggiorna titolo e descrizione quando si cambia pagina nel browser.
 */

/** Indirizzo pubblico del sito, senza barra finale. Con "www" perché Vercel reindirizza lì il dominio senza "www". */
export const SITE_URL = "https://www.cardiariccardodev.app";

/** Profili pubblici: mostrati nel sito e comunicati a Google come profili della stessa persona. */
export const profileLinks = {
  github: "https://github.com/richcardo",
  linkedin: "https://www.linkedin.com/in/riccardo-cardia-webdeveloper/",
  instagram: "https://www.instagram.com/riccardocardia.dev/",
};

export type PageSeo = {
  path: string;
  title: string;
  description: string;
  /** Solo per le pagine che presentano un servizio: vite.config.ts ne ricava i dati strutturati Service per Google. */
  service?: { name: string; audience: string };
};

/** Pagine da far indicizzare: sono anche quelle elencate in sitemap.xml. */
export const pages: PageSeo[] = [
  {
    path: "/",
    title: "Riccardo Cardia · Sviluppatore web a Cagliari",
    description:
      "Riccardo Cardia, sviluppatore web a Cagliari: siti web, e-commerce e gestionali su misura per le attività locali della Sardegna. Parliamo del tuo progetto.",
  },
  {
    path: "/gestionali-su-misura-cagliari",
    title: "Gestionali su misura a Cagliari · Riccardo Cardia",
    description:
      "Lavori ancora con carta, Excel o WhatsApp? Realizzo gestionali su misura a Cagliari: ordini, clienti e incassi in un solo posto. Richiedi un preventivo.",
    service: {
      name: "Gestionali su misura",
      audience: "Attività locali che lavorano con carta, Excel o WhatsApp",
    },
  },
  {
    path: "/siti-web-ristoranti-cagliari",
    title: "Siti web per ristoranti a Cagliari · Riccardo Cardia",
    description:
      "Menu online, prenotazioni e ordini dal sito, visibilità su Google: realizzo siti per ristoranti, pizzerie e pasticcerie a Cagliari. Richiedi un preventivo.",
    service: {
      name: "Siti web per ristoranti, pizzerie e pasticcerie",
      audience: "Ristoranti, pizzerie e pasticcerie",
    },
  },
  {
    path: "/projects",
    title: "Progetti e certificazioni · Riccardo Cardia",
    description:
      "I progetti di Riccardo Cardia: gestionali, e-commerce e siti realizzati con React, Laravel e Tailwind CSS, con le certificazioni da sviluppatore web.",
  },
  {
    path: "/projects/sito-pizzeria",
    title: "Sito per pizzeria con menù 3D · Riccardo Cardia",
    description:
      "Concept di sito per una pizzeria d'asporto: menù con pizze in 3D, listino, orari, classifica delle preferite e galleria. Realizzato con React e Laravel.",
  },
  {
    path: "/projects/sito-pasticceria",
    title: "Sito per pasticceria con ordini · Riccardo Cardia",
    description:
      "Concept di sito per una pasticceria: catalogo dei dolci, ordini online con giorno e ora di ritiro e richieste per torte su misura. Realizzato con React.",
  },
  {
    path: "/projects/velluto",
    title: "Velluto: e-commerce di cosmetici · Riccardo Cardia",
    description:
      "Velluto è un e-commerce di cosmetici con catalogo, carrello, ordini e magazzino in un unico pannello. Progetto personale realizzato con React e Laravel.",
  },
  {
    path: "/delivery-system",
    title: "PizzaTrack: gestionale consegne per pizzerie",
    description:
      "PizzaTrack è il gestionale per pizzerie che traccia le consegne in tempo reale, calcola gli incassi di ogni rider e mostra statistiche su clienti e orari.",
  },
  {
    path: "/contact",
    title: "Contatti · Sviluppatore web a Cagliari",
    description:
      "Hai un sito da rinnovare o un gestionale da realizzare? Contatta Riccardo Cardia, sviluppatore web a Cagliari, via email, telefono o WhatsApp.",
  },
  {
    path: "/privacy",
    title: "Privacy e cookie · Riccardo Cardia",
    description:
      "Quali dati raccoglie il sito di Riccardo Cardia quando mi scrivi o lo visiti, perché li uso, per quanto tempo li conservo e come chiederne la cancellazione.",
  },
];

/** Usata per gli indirizzi che non esistono: non compare nella sitemap. */
export const notFoundPage: PageSeo = {
  path: "/404",
  title: "Pagina non trovata · Riccardo Cardia",
  description: "La pagina che cerchi non esiste.",
};

/** Cerca la pagina ignorando l'eventuale barra finale dell'indirizzo. */
export function findPageSeo(pathname: string): PageSeo {
  const path = pathname.replace(/\/+$/, "") || "/";
  return pages.find((p) => p.path === path) ?? notFoundPage;
}
