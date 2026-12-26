import { useLocation } from "react-router-dom";
import { languageOfPath, translatorFor } from "./language";

/**
 * Lingua della pagina aperta e funzione `t` per sceglierne i testi.
 * Es. `t("Contatti", "Contact")` restituisce "Contatti" nelle pagine italiane e "Contact" in quelle inglesi.
 */
export function useLanguage() {
  const { pathname } = useLocation();
  const language = languageOfPath(pathname);
  return { language, t: translatorFor(language) };
}
