import { useLayoutEffect, useRef } from "react";
import { usePrefersReducedMotion, useWasInServerHtml } from "./hydration";

/** Aspetto dell'elemento prima dell'animazione. Alla fine torna l'aspetto definito da classi e stili normali. */
type HiddenStyle = { opacity?: string; transform?: string; height?: string; width?: string };

type Options = {
  /** Va dichiarato fuori dal componente: se l'oggetto cambia a ogni rendering, l'animazione riparte */
  hidden: HiddenStyle;
  /** Durata e ritardo in secondi */
  duration: number;
  delay?: number;
  easing?: string;
  /** Pixel che l'elemento deve superare dal bordo dello schermo prima che l'animazione parta */
  margin?: number;
};

/**
 * Anima un elemento la prima volta che entra nello schermo. Restituisce il ref da assegnare all'elemento.
 *
 * Nell'HTML scritto durante la build l'elemento è visibile, così il testo si legge anche se il JavaScript non parte.
 * È questo hook a nasconderlo, quando parte, e a mostrarlo durante lo scorrimento. Non lo nasconde se:
 * - era già nell'HTML e si trova nella parte di pagina che l'utente sta guardando, o sopra: sparirebbe e riapparirebbe;
 * - l'utente ha chiesto di ridurre le animazioni.
 */
export function useEntranceOnScroll<T extends HTMLElement>({
  hidden,
  duration,
  delay = 0,
  easing = "ease-out",
  margin = 0,
}: Options) {
  const ref = useRef<T>(null);
  const wasInServerHtml = useWasInServerHtml();
  const reduceMotion = usePrefersReducedMotion();

  useLayoutEffect(() => {
    const element = ref.current;
    if (!element || reduceMotion) return;
    if (wasInServerHtml && element.getBoundingClientRect().top < window.innerHeight) return;

    const originalStyle = element.getAttribute("style");
    const restoreStyle = () => {
      if (originalStyle === null) element.removeAttribute("style");
      else element.setAttribute("style", originalStyle);
    };

    Object.assign(element.style, hidden);
    let animation: Animation | undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        restoreStyle();
        // Anima da `hidden` all'aspetto normale dell'elemento. `offset: 0` indica il fotogramma iniziale:
        // senza, il browser considera l'unico fotogramma come finale e l'elemento sparisce invece di apparire.
        animation = element.animate([{ ...hidden, offset: 0 }], {
          duration: duration * 1000,
          delay: delay * 1000,
          easing,
          fill: "backwards",
        });
      },
      { rootMargin: `-${margin}px 0px` },
    );
    observer.observe(element);

    return () => {
      observer.disconnect();
      animation?.cancel();
      restoreStyle();
    };
  }, [hidden, duration, delay, easing, margin, wasInServerHtml, reduceMotion]);

  return ref;
}
