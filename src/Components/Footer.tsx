import { Link } from "react-router-dom";
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";
import { Code2 } from "lucide-react";
import { vatNumber } from "../data/business";
import { contacts } from "../data/portfolio";
import { useIsHydrating } from "../hooks/hydration";
import { isMeasurementConfigured, openCookieBanner } from "../measurement";

const socials = [
  { href: contacts.github, label: "GitHub", icon: FaGithub },
  { href: contacts.linkedin, label: "LinkedIn", icon: FaLinkedin },
  { href: contacts.instagram, label: "Instagram", icon: FaInstagram },
];

function Footer() {
  // L'anno si legge nel browser: nell'HTML scritto durante la build resterebbe quello dell'ultima pubblicazione
  const isHydrating = useIsHydrating();
  const year = isHydrating ? "" : `${new Date().getFullYear()} `;

  return (
    <footer className="border-t border-white/5 bg-[#05070d] text-slate-400">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link to="/" className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-linear-to-br from-sky-400 to-indigo-500 text-white">
              <Code2 size={17} strokeWidth={2.5} />
            </span>
            <span className="text-base font-semibold text-white">Riccardo Dev</span>
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-relaxed">
            Sviluppatore web a Cagliari, in Sardegna. Siti, e-commerce e gestionali su misura per le attività locali.
          </p>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Servizi</p>
          <ul className="mt-4 space-y-2 text-sm">
            <li><Link to="/gestionali-su-misura-cagliari" className="transition hover:text-white">Gestionali su misura</Link></li>
            <li><Link to="/siti-web-ristoranti-cagliari" className="transition hover:text-white">Siti web per ristoranti</Link></li>
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Navigazione</p>
          <ul className="mt-4 grid grid-cols-2 gap-2 text-sm">
            <li><Link to="/" className="transition hover:text-white">Home</Link></li>
            <li><Link to="/projects" className="transition hover:text-white">Progetti</Link></li>
            <li><Link to="/delivery-system" className="transition hover:text-white">PizzaTrack</Link></li>
            <li><Link to="/contact" className="transition hover:text-white">Contatti</Link></li>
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
            © {year}Riccardo Dev · Tutti i diritti riservati
            {vatNumber && ` · P. IVA ${vatNumber}`}
          </p>
          <Link to="/privacy" className="transition hover:text-white">Privacy e cookie</Link>
          {isMeasurementConfigured && (
            <button type="button" onClick={openCookieBanner} className="cursor-pointer transition hover:text-white">
              Preferenze cookie
            </button>
          )}
        </div>
      </div>
    </footer>
  );
}

export default Footer;
