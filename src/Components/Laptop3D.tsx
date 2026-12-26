import { motion, useTransform, type MotionValue } from "framer-motion";
import { Code2 } from "lucide-react";
import { useLanguage } from "../i18n/useLanguage";

const KEY_COUNT = 70; // 5 file da 14 tasti

/** Codice mostrato sullo schermo del portatile. */
function CodeOnScreen() {
  const { t } = useLanguage();
  const k = "text-violet-300"; // keyword
  const p = "text-sky-300"; // property
  const s = "text-emerald-300"; // string

  return (
    <>
      <div className="flex items-center gap-[5px] text-[10px] text-slate-400">
        <span className="h-[7px] w-[7px] rounded-full bg-red-400/70" />
        <span className="h-[7px] w-[7px] rounded-full bg-amber-400/70" />
        <span className="h-[7px] w-[7px] rounded-full bg-emerald-400/70" />
        <span className="ml-2">riccardo.ts</span>
      </div>
      <pre className="mt-3 text-left font-mono text-[11px] leading-5 text-slate-300">
        <span className={k}>const</span> riccardo = {"{"}
        {"\n  "}<span className={p}>{t("nome", "name")}</span>: <span className={s}>"Riccardo Cardia"</span>,
        {"\n  "}<span className={p}>{t("lavoro", "job")}</span>: <span className={s}>"{t("Sviluppatore web", "Web developer")}"</span>,
        {"\n  "}<span className={p}>{t("zona", "based")}</span>: <span className={s}>"Cagliari"</span>,
        {"\n  "}<span className={p}>{t("realizzo", "builds")}</span>: [<span className={s}>"{t("siti", "sites")}"</span>,{" "}
        <span className={s}>"e-commerce"</span>, <span className={s}>"{t("gestionali", "software")}"</span>],
        {"\n  "}<span className={p}>{t("per", "for")}</span>: <span className={s}>"{t("la tua attività", "your business")}"</span>,
        {"\n};"}
      </pre>
    </>
  );
}

/**
 * Portatile in CSS 3D, disegnato a 420x380px. È decorativo: gli screen reader lo ignorano.
 *
 * `opening` va da 0 (coperchio chiuso) a 1 (coperchio aperto, schermo acceso).
 * La variabile CSS `--laptop-rise`, impostata da chi lo usa, dice di quanti pixel il portatile
 * sta più in alto quando `opening` vale 0.35. Lo spostamento si annulla quando `opening` arriva a 1.
 */
export default function Laptop3D({ opening, className = "" }: { opening: MotionValue<number>; className?: string }) {
  const body = useTransform(
    opening,
    (o) => `translateY(calc(var(--laptop-rise, 0px) * ${(-(1 - o) / 0.65).toFixed(4)})) rotateX(-20deg)`,
  );
  const lid = useTransform(opening, (o) => `rotateX(${(-90 + 102 * o).toFixed(2)}deg)`);
  const screenOpacity = useTransform(opening, (o) => Math.min(1, o * 1.5));

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none relative h-[380px] w-[420px] flex-none [perspective:1600px] ${className}`}
    >
      <motion.div
        className="absolute inset-0 [transform-origin:50%_268px] [transform-style:preserve-3d]"
        style={{ transform: body }}
      >
        {/* base con tastiera e trackpad */}
        <div className="absolute left-0 top-[268px] h-[262px] w-[420px] rounded-b-2xl rounded-t-[5px] border border-white/10 bg-linear-to-b from-[#2a3142] via-[#1c2230] to-[#151a25] shadow-[0_0_90px_rgba(56,189,248,0.22)] [transform-origin:50%_0] [transform:rotateX(90deg)]">
          <div className="mx-[26px] mt-[14px] grid grid-cols-[repeat(14,minmax(0,1fr))] gap-[3px] rounded-[7px] bg-black/35 p-1.5">
            {Array.from({ length: KEY_COUNT }, (_, i) => (
              <span
                key={i}
                className="h-5 rounded-[3px] border-b border-black/50 bg-linear-to-b from-[#2b3446] to-[#1c2230]"
              />
            ))}
          </div>
          <div className="mx-auto mt-3 h-[78px] w-[140px] rounded-lg border border-white/10 bg-white/[0.03]" />
        </div>

        {/* coperchio */}
        <motion.div
          className="absolute left-0 top-[6px] h-[262px] w-[420px] [transform-origin:50%_100%] [transform-style:preserve-3d]"
          style={{ transform: lid }}
        >
          {/* lato schermo */}
          <div className="absolute inset-0 rounded-b rounded-t-[14px] border border-white/15 bg-[#07090e] p-[11px] [backface-visibility:hidden] [transform:translateZ(1px)]">
            <motion.div
              className="h-full rounded-md bg-[radial-gradient(ellipse_at_30%_0%,#0f2a40,#0a1020_60%)] px-[18px] py-[14px]"
              style={{ opacity: screenOpacity }}
            >
              <CodeOnScreen />
            </motion.div>
          </div>
          {/* dorso con il logo */}
          <div className="absolute inset-0 flex items-center justify-center rounded-b-[14px] rounded-t border border-white/10 bg-linear-to-b from-[#1a1f2b] to-[#2a3142] [backface-visibility:hidden] [transform:rotateX(180deg)]">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-linear-to-br from-sky-400 to-indigo-500 text-white">
              <Code2 size={24} strokeWidth={2.5} />
            </span>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
