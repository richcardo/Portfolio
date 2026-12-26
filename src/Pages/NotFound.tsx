import PageLink from "../Components/PageLink";
import { PageHero } from "../Components/ui";
import { useLanguage } from "../i18n/useLanguage";

export default function NotFound() {
  const { t } = useLanguage();
  return (
    <>
      <PageHero
        eyebrow={t("Errore 404", "Error 404")}
        title={t("Pagina non trovata.", "Page not found.")}
        subtitle={t("L'indirizzo che hai aperto non esiste.", "The address you opened does not exist.")}
      />
      <p className="pb-32 text-center">
        <PageLink to="/" className="text-sky-300 transition hover:text-white">
          {t("Torna alla home", "Back to the home page")}
        </PageLink>
      </p>
    </>
  );
}
