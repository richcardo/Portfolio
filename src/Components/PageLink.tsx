import { Link, type LinkProps } from "react-router-dom";
import { pathInLanguage, type PagePath } from "../i18n/paths";
import { useLanguage } from "../i18n/useLanguage";

/** Link a una pagina del sito. `to` è l'indirizzo italiano: nelle pagine inglesi il link apre la versione inglese. */
export default function PageLink({ to, ...props }: Omit<LinkProps, "to"> & { to: PagePath }) {
  const { language } = useLanguage();
  return <Link to={pathInLanguage(to, language)} {...props} />;
}
