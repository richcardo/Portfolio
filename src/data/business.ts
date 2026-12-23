/**
 * Dati dell'attività e codici Google da compilare prima di avviare gli annunci.
 * Finché un valore è null, il sito non mostra la parte che lo usa.
 */

/** Partita IVA, solo le cifre. Compare in fondo a ogni pagina e nell'informativa privacy. */
export const vatNumber: string | null = null;

/** Prezzi di partenza in euro, mostrati sotto i pulsanti delle pagine dei servizi. */
export const startingPrices: { restaurantWebsite: number | null; customSoftware: number | null } = {
  restaurantWebsite: null,
  customSoftware: null,
};

/** Modi in cui un visitatore può contattarmi dal sito. */
export type ContactChannel = "form" | "whatsapp" | "phone" | "email";

/**
 * Codici Google. Sono pubblici: chiunque può leggerli nel codice della pagina.
 * Con entrambi gli ID a null il sito non carica nulla da Google Analytics e Google Ads e non mostra il banner cookie.
 */
export const google: {
  /** ID di Google Analytics, es. "G-XXXXXXXXXX" */
  analyticsId: string | null;
  /** ID di Google Ads, es. "AW-1234567890" */
  adsId: string | null;
  /** Etichetta dell'azione di conversione creata in Google Ads per ogni tipo di contatto: è il testo dopo "/" in send_to */
  adsConversionLabels: Record<ContactChannel, string | null>;
} = {
  analyticsId: null,
  adsId: null,
  adsConversionLabels: { form: null, whatsapp: null, phone: null, email: null },
};
