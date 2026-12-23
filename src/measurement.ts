import { useSyncExternalStore } from "react";
import { google, type ContactChannel } from "./data/business";

/**
 * Consenso ai cookie e misurazione dei contatti con Google Analytics e Google Ads.
 *
 * Lo script di Google viene scaricato solo dopo che il visitatore ha accettato almeno uno dei due usi.
 * Prima della scelta, o dopo un rifiuto, il sito non contatta Google Analytics e Google Ads e non registra nulla.
 */

/** Usi dei cookie accettati dal visitatore. */
export type CookieChoices = { statistics: boolean; advertising: boolean };

/** Usi per cui il sito ha un codice Google configurato: sono gli unici che il banner propone. */
export const availableUses: CookieChoices = {
  statistics: google.analyticsId !== null,
  advertising: google.adsId !== null,
};

export const isMeasurementConfigured = availableUses.statistics || availableUses.advertising;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

/* ------------------------------------------------------- Scelta del visitatore */

const STORAGE_KEY = "cookie-choices";
/** Dopo 6 mesi la scelta salvata non vale più e il banner ricompare. */
const CHOICE_DURATION_MS = 182 * 24 * 60 * 60 * 1000;

function readSavedChoices(): CookieChoices | null {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null");
    if (!saved || Date.now() - saved.savedAt > CHOICE_DURATION_MS) return null;
    return { statistics: saved.statistics === true, advertising: saved.advertising === true };
  } catch {
    // Il browser può vietare l'accesso a localStorage: in quel caso la scelta si chiede a ogni visita
    return null;
  }
}

let isBannerOpen = false;
const bannerListeners = new Set<() => void>();

function setBannerOpen(open: boolean) {
  isBannerOpen = open;
  bannerListeners.forEach((listener) => listener());
}

/** true quando il banner cookie va mostrato. È sempre false nell'HTML scritto durante la build. */
export function useIsCookieBannerOpen(): boolean {
  return useSyncExternalStore(
    (listener) => {
      bannerListeners.add(listener);
      return () => bannerListeners.delete(listener);
    },
    () => isBannerOpen,
    () => false,
  );
}

/** Riapre il banner per cambiare la scelta già fatta. */
export const openCookieBanner = () => setBannerOpen(true);

/** Scelta in vigore, usata per preselezionare le caselle quando il banner viene riaperto. */
export const currentChoices = (): CookieChoices => readSavedChoices() ?? { statistics: false, advertising: false };

/** Salva la scelta e la applica subito. */
export function saveCookieChoices(choices: CookieChoices) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...choices, savedAt: Date.now() }));
  } catch {
    // Vedi readSavedChoices: la scelta vale comunque fino alla chiusura della pagina
  }
  setBannerOpen(false);

  if (!choices.statistics) deleteCookies("_ga");
  if (!choices.advertising) deleteCookies("_gcl");
  // Uno script già caricato non si può togliere dalla pagina: ricaricandola riparte con la nuova scelta
  if (window.gtag) window.location.reload();
  else loadGoogleTag(choices);
}

/** Cancella i cookie il cui nome inizia con `prefix`, sul dominio della pagina e su quelli superiori. */
function deleteCookies(prefix: string) {
  const hostParts = window.location.hostname.split(".");
  const domains = hostParts.map((_, i) => `; domain=${hostParts.slice(i).join(".")}`);
  for (const cookie of document.cookie.split("; ")) {
    const name = cookie.split("=")[0];
    if (!name.startsWith(prefix)) continue;
    for (const domain of ["", ...domains]) document.cookie = `${name}=; max-age=0; path=/${domain}`;
  }
}

/* ------------------------------------------------------------- Script di Google */

/** Parametri che Google Ads aggiunge all'indirizzo quando si arriva da un annuncio. */
const AD_CLICK_PARAMS = ["gclid", "gbraid", "wbraid"];
let landingSearch = "";
/** Usi per cui lo script di Google è stato caricato in questa pagina. */
let activeUses: CookieChoices = { statistics: false, advertising: false };

/** Da chiamare una volta, quando il sito si apre: applica la scelta salvata oppure mostra il banner. */
export function startMeasurement() {
  if (!isMeasurementConfigured || window.gtag) return;
  landingSearch = window.location.search;
  const choices = readSavedChoices();
  if (choices) loadGoogleTag(choices);
  else setBannerOpen(true);
}

/**
 * Se il visitatore cambia pagina prima di accettare i cookie, l'indirizzo perde i parametri dell'annuncio
 * e Google Ads non può più collegare il contatto all'annuncio. Qui vengono rimessi, prima di caricare lo script.
 */
function restoreAdClickParams() {
  const landingParams = new URLSearchParams(landingSearch);
  const url = new URL(window.location.href);
  for (const name of AD_CLICK_PARAMS) {
    const value = landingParams.get(name);
    if (value) url.searchParams.set(name, value);
  }
  if (url.href !== window.location.href) window.history.replaceState(window.history.state, "", url);
}

function loadGoogleTag(choices: CookieChoices) {
  const analyticsId = choices.statistics ? google.analyticsId : null;
  const adsId = choices.advertising ? google.adsId : null;
  const firstId = analyticsId ?? adsId;
  if (!firstId) return;
  activeUses = choices;
  if (adsId) restoreAdClickParams();

  window.dataLayer = [];
  window.gtag = function () {
    // Lo script di Google riconosce i comandi solo se riceve l'oggetto `arguments`, non un array
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  };

  const permission = (granted: boolean) => (granted ? "granted" : "denied");
  window.gtag("consent", "default", {
    analytics_storage: "denied",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
  window.gtag("consent", "update", {
    analytics_storage: permission(analyticsId !== null),
    ad_storage: permission(adsId !== null),
    ad_user_data: permission(adsId !== null),
    ad_personalization: permission(adsId !== null),
  });
  window.gtag("js", new Date());
  if (analyticsId) window.gtag("config", analyticsId);
  if (adsId) window.gtag("config", adsId);

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${firstId}`;
  document.head.append(script);
}

/* ------------------------------------------------------------------- Contatti */

/**
 * Comunica a Google che il visitatore ha inviato il form o ha toccato un link di contatto.
 * In Analytics l'evento si chiama contact_form, contact_whatsapp, contact_phone o contact_email.
 * Non fa nulla per gli usi che il visitatore non ha accettato.
 */
export function recordContact(channel: ContactChannel) {
  if (!window.gtag) return;
  const { statistics, advertising } = activeUses;
  if (statistics && google.analyticsId) window.gtag("event", `contact_${channel}`, { send_to: google.analyticsId });
  const label = google.adsConversionLabels[channel];
  if (advertising && google.adsId && label) window.gtag("event", "conversion", { send_to: `${google.adsId}/${label}` });
}

/** Registra i clic sui link WhatsApp, telefono ed email di tutte le pagine. Restituisce la funzione che smette di farlo. */
export function recordContactLinkClicks() {
  const onClick = (event: MouseEvent) => {
    const href = event.target instanceof Element ? event.target.closest("a")?.href : undefined;
    if (!href) return;
    if (href.startsWith("https://wa.me/")) recordContact("whatsapp");
    else if (href.startsWith("tel:")) recordContact("phone");
    else if (href.startsWith("mailto:")) recordContact("email");
  };
  document.addEventListener("click", onClick);
  return () => document.removeEventListener("click", onClick);
}
