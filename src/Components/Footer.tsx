import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";
import { Code2 } from "lucide-react";
import { vatNumber } from "../data/business";
import { contacts } from "../data/portfolio";
import { useIsHydrating } from "../hooks/hydration";
import { useLanguage } from "../i18n/useLanguage";
import { isMeasurementConfigured, openCookieBanner } from "../measurement";
import PageLink from "./PageLink";

const socials = [
  { href: contacts.github, label: "GitHub", icon: FaGithub },
  { href: contacts.linkedin, label: "LinkedIn", icon: FaLinkedin },
  { href: contacts.instagram, label: "Instagram", icon: FaInstagram },
];

function Footer() {
  // L'anno si legge nel browser: nell'HTML scritto durante la build resterebbe quello dell'ultima pubblicazione
  const { t } = useLanguage();
  const isHydrating = useIsHydrating();
  const year = isHydrating ? "" : `${new Date().getFullYear()} `;

  return (
    <footer className="border-t border-white/5 bg-[#05070d] text-slate-400">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <PageLink to="/" className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-linear-to-br from-sky-400 to-indigo-500 text-white">
              <Code2 size={17} strokeWidth={2.5} />
            </span>
            <span className="text-base font-semibold text-white">Riccardo Dev</span>
          </PageLink>
          <p className="mt-4 max-w-xs text-sm leading-relaxed">
            {t(
              "Sviluppatore web a Cagliari, in Sardegna. Siti, e-commerce e gestionali su misura per le attività locali.",
              "Web developer in Cagliari, Sardinia. Websites, online stores and custom software for local businesses.",
            )}
          </p>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">{t("Servizi", "Services")}</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <PageLink to="/gestionali-su-misura-cagliari" className="transition hover:text-white">
                {t("Gestionali su misura", "Custom software")}
              </PageLink>
            </li>
            <li>
              <PageLink to="/siti-web-ristoranti-cagliari" className="transition hover:text-white">
                {t("Siti web per ristoranti", "Restaurant websites")}
              </PageLink>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">{t("Navigazione", "Pages")}</p>
          <ul className="mt-4 grid grid-cols-2 gap-2 text-sm">
            <li>
              <PageLink to="/" className="transition hover:text-white">
                Home
              </PageLink>
            </li>
            <li>
              <PageLink to="/projects" className="transition hover:text-white">
                {t("Progetti", "Projects")}
              </PageLink>
            </li>
            <li>
              <PageLink to="/delivery-system" className="transition hover:text-white">
                PizzaTrack
              </PageLink>
            </li>
            <li>
              <PageLink to="/contact" className="transition hover:text-white">
                {t("Contatti", "Contact")}
              </PageLink>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Social</p>
          <div className="mt-4 flex gap-3">
            {socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                aria-label={s.label}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-lg text-slate-300 transition hover:border-sky-400/40 hover:text-white"
              >
                <s.icon />
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="border-t border-white/5">
        <div className="mx-auto flex max-w-6xl flex-wrap gap-x-6 gap-y-2 px-6 py-6 text-xs text-slate-400">
          <p>
            © {year}Riccardo Dev · {t("Tutti i diritti riservati", "All rights reserved")}
            {vatNumber && ` · ${t("P. IVA", "VAT no.")} ${vatNumber}`}
          </p>
          <PageLink to="/privacy" className="transition hover:text-white">
            {t("Privacy e cookie", "Privacy and cookies")}
          </PageLink>
          {isMeasurementConfigured && (
            <button type="button" onClick={openCookieBanner} className="cursor-pointer transition hover:text-white">
              {t("Preferenze cookie", "Cookie preferences")}
            </button>
          )}
        </div>
      </div>
    </footer>
  );
}

export default Footer;
