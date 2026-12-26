/**
 * Lingue del sito. La lingua di una pagina dipende solo dal suo indirizzo: gli indirizzi che iniziano con /en sono
 * in inglese, tutti gli altri in italiano. Così l'HTML scritto durante la build è già nella lingua giusta
 * e Google può indicizzare entrambe le versioni.
 */
export type Language = "it" | "en";

export const languages: readonly Language[] = ["it", "en"];

export const languageOfPath = (pathname: string): Language => (/^\/en(\/|$)/.test(pathname) ? "en" : "it");

/** Riceve lo stesso testo nelle due lingue, prima italiano e poi inglese, e restituisce quello da mostrare. */
export type Translate = <T>(italian: T, english: T) => T;

const translators: Record<Language, Translate> = {
  it: (italian) => italian,
  en: (_italian, english) => english,
};

export const translatorFor = (language: Language): Translate => translators[language];

/** Prepara una volta sola, per ogni lingua, dati che non cambiano. Si leggono con `dati[language]`. */
export const inEachLanguage = <T>(build: (t: Translate, language: Language) => T): Record<Language, T> => ({
  it: build(translators.it, "it"),
  en: build(translators.en, "en"),
});
