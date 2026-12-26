import { useEffect, useRef } from "react";
import { useMotionValue, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { usePrefersReducedMotion } from "../hooks/hydration";
import { useLanguage } from "../i18n/useLanguage";
import Laptop3D from "./Laptop3D";
import PageLink from "./PageLink";
import { GradientText, GridBackground } from "./ui";

/** Apertura del portatile al caricamento della pagina: 0 = chiuso, 1 = aperto. */
const INITIAL_OPENING = 0.35;

/**
 * Hero della Home. Titolo, testo e pulsanti sono HTML statico, visibile senza scorrere:
 * lo scroll muove solo il portatile.
 *
 * Il portatile finisce di aprirsi dopo un certo numero di pixel di scroll:
 * - dove vale la variante `hero-sticky` (vedi index.css) la hero resta ferma mentre il portatile si apre,
 *   e la distanza è la differenza di altezza tra la sezione e il suo contenuto;
 * - altrove la pagina scorre normalmente e la distanza è il 40% dell'altezza della finestra.
 * Se l'utente ha chiesto di ridurre le animazioni, il portatile è già aperto e resta fermo.
 */
export default function Hero() {
  const { t } = useLanguage();
  const sectionRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const reduceMotion = usePrefersReducedMotion();

  const scrollToOpen = useMotionValue(400);
  useEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;
    if (!section || !content) return;
    const measure = () => {
      const stickyDistance = section.offsetHeight - content.offsetHeight;
      scrollToOpen.set(stickyDistance > 0 ? stickyDistance : document.documentElement.clientHeight * 0.4);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [scrollToOpen]);

  const { scrollY } = useScroll();
  const scrollOpening = useTransform(() => {
    const progress = Math.min(1, Math.max(0, scrollY.get() / scrollToOpen.get()));
    return INITIAL_OPENING + (1 - INITIAL_OPENING) * progress;
  });
  const smoothOpening = useSpring(scrollOpening, { stiffness: 140, damping: 26, mass: 0.4 });
  const alwaysOpen = useMotionValue(1);

  return (
    <section ref={sectionRef} className="relative hero-sticky:h-[calc(160svh-4rem)]">
      <div
        ref={contentRef}
        className="relative overflow-hidden hero-sticky:sticky hero-sticky:top-16 lg:flex lg:min-h-[calc(100svh-4rem)] lg:items-center"
      >
        <GridBackground />
        <div className="pointer-events-none absolute left-1/2 top-[-220px] h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-sky-500/20 blur-[140px]" />
        <div className="pointer-events-none absolute bottom-[-120px] right-[60px] h-[400px] w-[700px] rounded-full bg-indigo-500/15 blur-[120px]" />

        <div className="relative mx-auto grid w-full max-w-6xl grid-cols-1 justify-items-center px-6 pb-16 pt-8 md:pt-16 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:items-center lg:gap-14 lg:py-10">
          <div className="w-full text-center lg:text-left">
            <span className="mb-8 hidden items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 text-xs text-slate-300 md:inline-flex">
              <span className="h-1.5 w-1.5 rounded-full bg-sky-400" />
              {t("Per le attività locali", "For local businesses")}
            </span>

            <h1 className="text-balance text-4xl font-semibold leading-[1.05] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-5xl xl:text-[56px]">
              {t("Siti web e gestionali su misura", "Custom websites and software")}{" "}
              <span className="sm:whitespace-nowrap">
                <GradientText>{t("per la tua attività", "for your business")}</GradientText>
              </span>
            </h1>

            <p className="mx-auto mt-4 max-w-[580px] text-pretty text-base text-slate-400 md:mt-6 md:text-lg md:leading-relaxed lg:mx-0 lg:max-w-[540px]">
              {t(
                <>
                  Sono <strong className="font-semibold text-white">Riccardo Cardia</strong>, sviluppatore web a
                  Cagliari. Realizzo siti, <span className="whitespace-nowrap">e-commerce</span> e gestionali che ti
                  fanno risparmiare tempo e trovare clienti.
                </>,
                <>
                  I'm <strong className="font-semibold text-white">Riccardo Cardia</strong>, a web developer in
                  Cagliari, Sardinia. I build websites, online stores and business software that save you time and bring
                  in customers.
                </>,
              )}
            </p>

            <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row md:mt-10 lg:justify-start">
              <PageLink
                to="/contact"
                className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-white px-6 text-sm font-semibold text-slate-900 transition hover:bg-slate-200"
              >
                {t("Parliamo del tuo progetto", "Let's talk about your project")}
                <ArrowRight size={16} className="transition group-hover:translate-x-0.5" />
              </PageLink>
              <PageLink
                to="/projects"
                className="group inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-6 text-sm font-semibold text-white transition hover:bg-white/[0.08]"
              >
                {t("Guarda i progetti", "See my projects")}
                <ArrowRight size={16} className="transition group-hover:translate-x-0.5" />
              </PageLink>
            </div>
          </div>

          {/* Altezza = 380px (altezza del modello) per la scala usata sotto lg, dove il portatile cresce dall'alto */}
          <div className="mt-7 flex h-[274px] justify-center md:mt-14 md:h-[475px] lg:mt-0 lg:h-[380px]">
            <Laptop3D
              opening={reduceMotion ? alwaysOpen : smoothOpening}
              className="origin-top scale-[0.72] max-[359px]:scale-[0.6] [--laptop-rise:150px] md:scale-125 md:[--laptop-rise:118px] lg:origin-center lg:scale-[0.8] lg:[--laptop-rise:70px] xl:scale-110"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
