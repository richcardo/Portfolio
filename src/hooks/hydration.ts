import { useState, useSyncExternalStore } from "react";

/**
 * Le pagine arrivano dal server con l'HTML già completo, scritto durante la build. Quando il JavaScript parte,
 * React riprende quell'HTML ("hydration") e il suo primo rendering deve produrre lo stesso identico risultato.
 * I valori che esistono solo nel browser (anno corrente, preferenze dell'utente) vanno quindi letti con gli hook
 * di questo file, che li usano solo dal secondo rendering in poi.
 */

const subscribeToNothing = () => () => {};

/** true durante la build e nel primo rendering sull'HTML già pronto, false da lì in poi. */
export function useIsHydrating(): boolean {
  return useSyncExternalStore(
    subscribeToNothing,
    () => false,
    () => true,
  );
}

/**
 * true se il componente era già nell'HTML ricevuto dal server, quindi già visibile prima che partisse il JavaScript.
 * false se è stato creato dopo, per esempio cambiando pagina dal menu. Il valore non cambia più.
 */
export function useWasInServerHtml(): boolean {
  const isHydrating = useIsHydrating();
  const [wasInServerHtml] = useState(isHydrating);
  return wasInServerHtml;
}

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeToReducedMotion(onChange: () => void) {
  const query = window.matchMedia(REDUCED_MOTION_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

/**
 * true se l'utente ha chiesto di ridurre le animazioni.
 * Sostituisce useReducedMotion di framer-motion, che legge la preferenza già nel primo rendering
 * e produce un risultato diverso dall'HTML scritto durante la build.
 */
export function usePrefersReducedMotion(): boolean {
  return useSyncExternalStore(
    subscribeToReducedMotion,
    () => window.matchMedia(REDUCED_MOTION_QUERY).matches,
    () => false,
  );
}
