import type { ReactElement } from "react";
import { Routes, Route } from "react-router-dom";
import { languages } from "./i18n/language";
import { pagePaths, pathInLanguage, type PagePath } from "./i18n/paths";
import Layout from "./Layout/Layout";
import Home from "./Pages/Home";
import Contact from "./Pages/Contact";
import Projects from "./Pages/Projects";
import ProjectDetail from "./Pages/ProjectDetail";
import DeliverySystem from "./Pages/DeliverySystem";
import CustomSoftware from "./Pages/CustomSoftware";
import RestaurantWebsites from "./Pages/RestaurantWebsites";
import Privacy from "./Pages/Privacy";
import NotFound from "./Pages/NotFound";

const pageElements: Record<PagePath, ReactElement> = {
  "/": <Home />,
  "/projects": <Projects />,
  "/projects/sito-pizzeria": <ProjectDetail slug="sito-pizzeria" />,
  "/projects/sito-pasticceria": <ProjectDetail slug="sito-pasticceria" />,
  "/projects/velluto": <ProjectDetail slug="velluto" />,
  "/contact": <Contact />,
  "/delivery-system": <DeliverySystem />,
  "/gestionali-su-misura-cagliari": <CustomSoftware />,
  "/siti-web-ristoranti-cagliari": <RestaurantWebsites />,
  "/privacy": <Privacy />,
};

/**
 * Le pagine del sito, in italiano e in inglese. Usate sia nel browser (App.tsx) sia durante la build (entry-server.tsx).
 * Le due versioni usano lo stesso componente e lo stesso Layout: cambiando lingua React aggiorna i testi senza
 * ricreare la pagina, quindi per esempio resta quello che si è già scritto nel form di contatto.
 */
export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        {languages.flatMap((language) =>
          pagePaths.map((page) => {
            const path = pathInLanguage(page, language);
            return <Route key={path} path={path} element={pageElements[page]} />;
          }),
        )}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
