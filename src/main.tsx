import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { findPageSeo, notFoundPage } from "./data/seo";

const root = document.getElementById("root")!;
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

// Le pagine pubblicate contengono già l'HTML: React lo riprende così com'è.
// Fanno eccezione, e vengono disegnate da zero:
// - `npm run dev`, dove #root è vuoto;
// - gli indirizzi inesistenti: 404.html è uguale per tutti, ma il menu cambia con l'indirizzo
//   (es. /projects/inesistente evidenzia "Progetti").
const hasMatchingHtml = root.hasChildNodes() && findPageSeo(window.location.pathname) !== notFoundPage;

if (hasMatchingHtml) hydrateRoot(root, app);
else createRoot(root).render(app);
