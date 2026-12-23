import { useState } from "react";
import { Link } from "react-router-dom";
import { X } from "lucide-react";
import {
  availableUses,
  currentChoices,
  saveCookieChoices,
  useIsCookieBannerOpen,
  type CookieChoices,
} from "../measurement";

const buttonCls =
  "h-10 flex-1 rounded-full border border-white/20 bg-white/[0.06] px-4 text-sm font-semibold text-white transition hover:bg-white/15 sm:flex-none sm:px-6";

const useDescriptions: Record<keyof CookieChoices, string> = {
  statistics: "Statistiche: quali pagine vengono visitate (Google Analytics)",
  advertising: "Pubblicità: quali annunci portano contatti e annunci personalizzati (Google Ads)",
};

/** Es. "statistiche e pubblicità". */
const usesInWords = [availableUses.statistics && "statistiche", availableUses.advertising && "pubblicità"]
  .filter(Boolean)
  .join(" e ");

const REFUSE_ALL: CookieChoices = { statistics: false, advertising: false };

/** "Rifiuta" e "Accetta" hanno lo stesso aspetto: nessuna delle due scelte deve risultare più evidente. */
function BannerContent() {
  const [choices, setChoices] = useState(currentChoices);
  const [isChoosing, setIsChoosing] = useState(false);
  const canChooseEachUse = availableUses.statistics && availableUses.advertising;

  return (
    <section
      aria-label="Scelta sui cookie"
      className="fixed inset-x-3 bottom-3 z-40 mx-auto max-w-2xl rounded-2xl border border-white/15 bg-[#0b0f1a] p-4 shadow-2xl shadow-black/60 md:p-5"
    >
      <p className="pr-8 text-sm leading-relaxed text-slate-300">
        Posso usare i cookie di Google per {usesInWords}?{" "}
        <Link to="/privacy" className="text-sky-300 underline underline-offset-4 transition hover:text-white">
          Privacy e cookie
        </Link>
      </p>
      <button
        type="button"
        aria-label="Chiudi e rifiuta i cookie"
        onClick={() => saveCookieChoices(REFUSE_ALL)}
        className="absolute right-2 top-2 flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 transition hover:text-white"
      >
        <X size={18} />
      </button>

      {isChoosing && (
        <div className="mt-3 space-y-2">
          {(["statistics", "advertising"] as const).map((use) => (
            <label key={use} className="flex cursor-pointer items-start gap-3 text-sm text-slate-300">
              <input
                type="checkbox"
                checked={choices[use]}
                onChange={(e) => setChoices({ ...choices, [use]: e.target.checked })}
                className="mt-0.5 h-4 w-4 shrink-0 accent-sky-400"
              />
              {useDescriptions[use]}
            </label>
          ))}
        </div>
      )}

      <div className="mt-4 flex flex-wrap gap-2 sm:justify-end">
        <button type="button" onClick={() => saveCookieChoices(REFUSE_ALL)} className={buttonCls}>
          Rifiuta
        </button>
        {canChooseEachUse && (
          <button
            type="button"
            onClick={() => (isChoosing ? saveCookieChoices(choices) : setIsChoosing(true))}
            className={buttonCls}
          >
            {isChoosing ? "Salva" : "Scegli"}
          </button>
        )}
        <button type="button" onClick={() => saveCookieChoices(availableUses)} className={buttonCls}>
          Accetta
        </button>
      </div>
    </section>
  );
}

export default function CookieBanner() {
  return useIsCookieBannerOpen() ? <BannerContent /> : null;
}
