import { Routes, Route } from "react-router-dom";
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

/** Le pagine del sito. Usate sia nel browser (App.tsx) sia durante la build (entry-server.tsx). */
export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="projects" element={<Projects />} />
        <Route path="projects/:slug" element={<ProjectDetail />} />
        <Route path="contact" element={<Contact />} />
        <Route path="delivery-system" element={<DeliverySystem />} />
        <Route path="gestionali-su-misura-cagliari" element={<CustomSoftware />} />
        <Route path="siti-web-ristoranti-cagliari" element={<RestaurantWebsites />} />
        <Route path="privacy" element={<Privacy />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
