import { Link, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { languages, type Language } from "../i18n/language";
import { findPagePath, pathInLanguage } from "../i18n/paths";
import { useLanguage } from "../i18n/useLanguage";

const languageNames: Record<Language, string> = { it: "Italiano", en: "English" };

/**
 * Interruttore IT | EN: apre la pagina corrente nell'altra lingua. Se la pagina non esiste (errore 404) apre la home.
 * Sono due link normali, così Google li segue e si possono aprire in una nuova scheda.
 */
export default function LanguageToggle({ className = "" }: { className?: string }) {
  const { language, t } = useLanguage();
  const page = findPagePath(useLocation().pathname) ?? "/";

  return (
    <div
      role="group"
      aria-label={t("Lingua del sito", "Site language")}
      className={`relative flex h-9 shrink-0 items-center rounded-full border border-white/10 bg-white/[0.04] p-[3px] ${className}`}
    >
      {/* Sfondo colorato che scorre sotto la lingua attiva */}
      <motion.span
        aria-hidden="true"
        className="absolute inset-y-[3px] left-[3px] w-9 rounded-full bg-linear-to-br from-sky-400 to-indigo-500 shadow-lg shadow-sky-500/30"
        initial={false}
        animate={{ x: language === "it" ? "0%" : "100%" }}
        transition={{ type: "spring", stiffness: 420, damping: 32 }}
      />
      {languages.map((option) => {
        const isCurrent = option === language;
        return (
          <Link
            key={option}
            to={pathInLanguage(page, option)}
            lang={option}
            hrefLang={option}
            aria-label={languageNames[option]}
            title={languageNames[option]}
            aria-current={isCurrent ? "true" : undefined}
            className={`relative flex h-full w-9 items-center justify-center rounded-full text-xs font-semibold uppercase tracking-wide outline-none transition-colors duration-300 focus-visible:ring-2 focus-visible:ring-sky-300 ${
              isCurrent ? "text-slate-950" : "text-slate-400 hover:text-white"
            }`}
          >
            {option}
          </Link>
        );
      })}
    </div>
  );
}
