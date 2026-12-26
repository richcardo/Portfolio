import { languages, type Language } from "./language";

/**
 * Tutte le pagine del sito: a sinistra l'indirizzo italiano, a destra quello inglese.
 * Nel codice ogni pagina si indica con il suo indirizzo italiano, e PageLink la apre nella lingua che si sta leggendo.
 *
 * Quando si aggiunge una pagina qui, TypeScript segnala gli altri due file da completare:
 * src/AppRoutes.tsx (che cosa mostra) e src/data/seo.ts (titolo e descrizione).
 */
const englishPaths = {
  "/": "/en",
  "/gestionali-su-misura-cagliari": "/en/custom-software-cagliari",
  "/siti-web-ristoranti-cagliari": "/en/restaurant-websites-cagliari",
  "/projects": "/en/projects",
  "/projects/sito-pizzeria": "/en/projects/pizzeria-website",
  "/projects/sito-pasticceria": "/en/projects/pastry-shop-website",
  "/projects/velluto": "/en/projects/velluto",
  "/delivery-system": "/en/delivery-system",
  "/contact": "/en/contact",
  "/privacy": "/en/privacy",
} as const;

/** Indirizzo italiano di una pagina, usato in tutto il codice per indicare quella pagina. */
export type PagePath = keyof typeof englishPaths;

export const pagePaths = Object.keys(englishPaths) as PagePath[];

/** Indirizzo della pagina nella lingua richiesta. Es. ("/projects", "en") → "/en/projects". */
export const pathInLanguage = (page: PagePath, language: Language): string =>
  language === "en" ? englishPaths[page] : page;

/**
 * Pagina che si trova a un indirizzo, italiano o inglese. Es. "/en/projects" → "/projects".
 * Ignora l'eventuale barra finale. Restituisce undefined se l'indirizzo non esiste.
 */
export function findPagePath(pathname: string): PagePath | undefined {
  const path = pathname.replace(/\/+$/, "") || "/";
  return pagePaths.find((page) => languages.some((language) => pathInLanguage(page, language) === path));
}
