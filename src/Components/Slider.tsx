import { skills } from "../data/portfolio";
import { useLanguage } from "../i18n/useLanguage";
import { SectionHeader } from "./ui";

/** Nastro infinito con i loghi delle tecnologie. */
export default function Slider({ withHeader = true }: { withHeader?: boolean }) {
  const { t } = useLanguage();
  const loop = [...skills, ...skills];

  return (
    <section className="relative border-t border-white/5 py-20 md:py-24">
      {withHeader && (
        <div className="px-6">
          <SectionHeader
            eyebrow="Skills"
            title={t("Le tecnologie che uso ogni giorno.", "The technologies I use every day.")}
          />
        </div>
      )}
      <div className="relative mt-12 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_12%,black_88%,transparent)]">
        <ul className="marquee flex w-max gap-4 py-2">
          {loop.map((s, i) => (
            <li
              key={`${s.name}-${i}`}
              aria-hidden={i >= skills.length}
              className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.03] py-2.5 pl-2.5 pr-5 transition hover:border-sky-400/30 hover:bg-white/[0.06]"
            >
              <span className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-xl bg-white p-1.5">
                <img src={s.logo} alt="" className="h-full w-full object-contain" />
              </span>
              <span className="whitespace-nowrap text-sm font-medium text-slate-200">{s.name}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
