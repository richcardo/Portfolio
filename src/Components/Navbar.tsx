import { useState } from "react";
import { NavLink } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Code2, Menu, X } from "lucide-react";
import type { Translate } from "../i18n/language";
import { pathInLanguage, type PagePath } from "../i18n/paths";
import { useLanguage } from "../i18n/useLanguage";
import LanguageToggle from "./LanguageToggle";
import PageLink from "./PageLink";

const menuLinks = (t: Translate): { to: PagePath; label: string }[] => [
  { to: "/", label: "Home" },
  { to: "/gestionali-su-misura-cagliari", label: t("Gestionali", "Custom software") },
  { to: "/siti-web-ristoranti-cagliari", label: t("Siti per ristoranti", "Restaurant sites") },
  { to: "/projects", label: t("Progetti", "Projects") },
  { to: "/delivery-system", label: "PizzaTrack" },
  { to: "/contact", label: t("Contatti", "Contact") },
];

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { language, t } = useLanguage();
  const links = menuLinks(t);

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-white/5 bg-[#05070d]/75 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <PageLink to="/" className="flex items-center gap-2.5" onClick={() => setIsOpen(false)}>
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-linear-to-br from-sky-400 to-indigo-500 text-white shadow-lg shadow-sky-500/20">
            <Code2 size={17} strokeWidth={2.5} />
          </span>
          <span className="text-base font-semibold tracking-tight text-white">Riccardo Dev</span>
        </PageLink>

        {/* Desktop */}
        <ul className="hidden lg:flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] p-1">
          {links.map((l) => (
            <li key={l.to}>
              <NavLink
                to={pathInLanguage(l.to, language)}
                end={l.to === "/"}
                className={({ isActive }) =>
                  `block whitespace-nowrap rounded-full px-2.5 py-1.5 xl:px-4 text-sm transition ${
                    isActive ? "bg-white/10 text-white" : "text-slate-400 hover:text-white"
                  }`
                }
              >
                {l.label}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-2.5">
          <LanguageToggle />

          <PageLink
            to="/contact"
            className="hidden lg:inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-sm font-semibold text-slate-900 transition hover:bg-slate-200"
          >
            {t("Contattami", "Get in touch")}
            <ArrowUpRight size={15} />
          </PageLink>

          {/* Mobile toggle */}
          <button
            type="button"
            aria-label={isOpen ? t("Chiudi menu", "Close menu") : t("Apri menu", "Open menu")}
            aria-expanded={isOpen}
            className="lg:hidden flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 text-white"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden overflow-hidden border-t border-white/5"
          >
            <ul className="flex flex-col gap-1 px-6 py-4">
              {links.map((l) => (
                <li key={l.to}>
                  <NavLink
                    to={pathInLanguage(l.to, language)}
                    end={l.to === "/"}
                    onClick={() => setIsOpen(false)}
                    className={({ isActive }) =>
                      `block rounded-lg px-3 py-2.5 text-sm transition ${
                        isActive ? "bg-white/10 text-white" : "text-slate-400 hover:text-white"
                      }`
                    }
                  >
                    {l.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

export default Navbar;
