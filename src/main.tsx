import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { findPageSeo, isNotFoundPage } from "./data/seo";

const root = document.getElementById("root")!;
const app = (
  <StrictMode>
    <App />
  </StrictMode>
);

// Le pagine pubblicate contengono già l'HTML: React lo riprende così com'è.
// Fanno eccezione, e vengono disegnate da zero:
// - `npm run dev`, dove #root è vuoto;
// - gli indirizzi inesistenti: 404.html è uguale per tutti e in italiano, ma il menu e la lingua cambiano
//   con l'indirizzo (es. /projects/inesistente evidenzia "Progetti", /en/inesistente è in inglese).
const hasMatchingHtml = root.hasChildNodes() && !isNotFoundPage(findPageSeo(window.location.pathname));

if (hasMatchingHtml) hydrateRoot(root, app);
else createRoot(root).render(app);
