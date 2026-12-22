import { Link } from "react-router-dom";
import { PageHero } from "../Components/ui";

export default function NotFound() {
  return (
    <>
      <PageHero eyebrow="Errore 404" title="Pagina non trovata." subtitle="L'indirizzo che hai aperto non esiste." />
      <p className="pb-32 text-center">
        <Link to="/" className="text-sky-300 transition hover:text-white">
          Torna alla home
        </Link>
      </p>
    </>
  );
}
