import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  motion,
  transform,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowRight, ChevronDown, Code2, MessageCircle } from "lucide-react";
import Hero, { CodeWindow } from "./Hero";
import { GradientText, GridBackground } from "./ui";
import { contacts } from "../data/portfolio";

/* -------------------------------------------------------------------------- */
/*                         Misure del portatile (px)                          */
/* -------------------------------------------------------------------------- */

// Il modello è disegnato a 960px e ingrandito di K: così a fine animazione lo
// schermo è circa in scala 1:1 e il testo resta nitido (niente upscaling del layer 3D).
const K = 1.35;
const W = Math.round(960 * K); // larghezza coperchio e base
const H = Math.round(620 * K); // altezza coperchio
const D = Math.round(600 * K); // profondità base
const BEZEL_X = Math.round(18 * K);
const BEZEL_TOP = Math.round(18 * K);
const BEZEL_BOTTOM = Math.round(26 * K);
const SW = W - BEZEL_X * 2; // larghezza schermo
const SH = H - BEZEL_TOP - BEZEL_BOTTOM; // altezza schermo

// Il contenuto dello schermo è disegnato a 1280px e poi scalato
const DESIGN_W = 1280;
const CONTENT_SCALE = SW / DESIGN_W;
const DESIGN_H = SH / CONTENT_SCALE;

const NAVBAR = 64;

type Timeline = {
  /** fine apertura coperchio, fine zoom */
  open: number;
  zoom: number;
  scale: [number, number, number];
  y: [number, number, number];
  camera: [number, number, number];
};

function computeTimeline(vw: number, vh: number): Timeline {
  const avail = vh - NAVBAR;
  const desktop = vw >= 768;
  const mid = Math.min((vw * (desktop ? 0.78 : 0.86)) / W, (avail * 0.52) / H);
  const start = mid * 0.92;
  // Su desktop lo schermo arriva a riempire la finestra
  const end = desktop ? Math.min((vw * 0.96) / SW, (avail * 0.94) / SH) : mid;

  return {
    open: desktop ? 0.45 : 0.7,
    zoom: desktop ? 0.82 : 0.9,
    scale: [start, mid, end],
    // centra il portatile chiuso, poi quello aperto, infine lo schermo
    y: [-0.62 * H * start, -0.18 * H * mid, desktop ? 0 : -0.18 * H * mid],
    camera: [-40, -24, desktop ? -15 : -22],
  };
}

function useViewport() {
  const [vp, setVp] = useState(() => ({ w: window.innerWidth, h: window.innerHeight }));
  useEffect(() => {
    const onResize = () =>
      setVp((prev) => {
        const w = window.innerWidth;
        const h = window.innerHeight;
        // ignora i piccoli cambi di altezza della barra del browser su mobile
        if (w === prev.w && Math.abs(h - prev.h) < 120) return prev;
        return { w, h };
      });
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);
  return vp;
}

/* -------------------------------------------------------------------------- */
/*                 Contenuto dello schermo: la hero del sito                  */
/* -------------------------------------------------------------------------- */

/** Stessa hero della Home, impaginata a dimensione fissa per stare nello schermo. */
function HeroScreen({ asHeading }: { asHeading: boolean }) {
  const Title = asHeading ? "h1" : "p";
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#05070d]">
      <GridBackground />
      <div className="pointer-events-none absolute left-1/2 top-[-220px] h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-sky-500/20 blur-[140px]" />
      <div className="pointer-events-none absolute right-[-200px] top-[260px] h-[400px] w-[400px] rounded-full bg-indigo-500/15 blur-[120px]" />

      <div className="relative grid h-full grid-cols-[1.1fr_1fr] items-center gap-14 px-24">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 text-sm text-slate-300 backdrop-blur">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sky-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-sky-400" />
            </span>
            Full Stack Web Developer
          </span>

          <Title className="mt-8 text-7xl font-semibold leading-[1.05] tracking-tight text-white">
            Trasformo idee in <GradientText>web app moderne.</GradientText>
          </Title>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-400">
            Sono <span className="font-medium text-white">Riccardo Cardia</span>, sviluppatore Full Stack a Cagliari,
            specializzato in React, Laravel, Tailwind CSS e Bootstrap per la creazione di web app moderne e API scalabili.
          </p>

          <div className="mt-10 flex items-center gap-3">
            <Link
              to="/projects"
              className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-200"
            >
              Vedi i progetti
              <ArrowRight size={16} className="transition group-hover:translate-x-0.5" />
            </Link>
            <a
              href={contacts.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/[0.08]"
            >
              <MessageCircle size={16} />
              Contattami
            </a>
          </div>
        </div>

        <div className="relative">
          <div className="absolute inset-6 rounded-3xl bg-sky-500/20 blur-3xl" />
          <div className="relative">
            <CodeWindow />
          </div>
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                               Parti del laptop                             */
/* -------------------------------------------------------------------------- */

const keyRows = [14, 14, 13, 12, 11, 7];

function Keyboard() {
  return (
    <div className="absolute left-[60px] right-[60px] top-[34px] flex flex-col gap-[7px] rounded-2xl bg-black/35 p-[12px] shadow-[inset_0_2px_6px_rgba(0,0,0,0.6)]">
      {keyRows.map((n, r) => (
        <div key={r} className="flex justify-center gap-[7px]">
          {Array.from({ length: n }).map((_, k) => (
            <span
              key={k}
              className={`h-[38px] rounded-[7px] border-b-2 border-black/50 bg-linear-to-b from-[#232a38] to-[#1a1f2b] ${
                r === 5 && k === 3 ? "w-[300px]" : r > 1 && (k === 0 || k === n - 1) ? "w-[82px]" : "w-[50px]"
              }`}
            />
          ))}
        </div>
      ))}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                                Componente                                  */
/* -------------------------------------------------------------------------- */

function LaptopScroll() {
  const ref = useRef<HTMLElement>(null);
  const { w, h } = useViewport();
  const desktop = w >= 768;
  const [interactive, setInteractive] = useState(false);

  const timeline = useMotionValue<Timeline>(computeTimeline(w, h));
  useEffect(() => timeline.set(computeTimeline(w, h)), [w, h, timeline]);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const p = useSpring(scrollYProgress, { stiffness: 140, damping: 26, mass: 0.4 });

  const lid = useTransform(() => transform(p.get(), [0, timeline.get().open], [-90, 15]));
  const camera = useTransform(() => {
    const t = timeline.get();
    return transform(p.get(), [0, t.open, t.zoom], t.camera);
  });
  const scale = useTransform(() => {
    const t = timeline.get();
    return transform(p.get(), [0, t.open, t.zoom], t.scale);
  });
  const y = useTransform(() => {
    const t = timeline.get();
    return transform(p.get(), [0, t.open, t.zoom], t.y);
  });
  const screenOn = useTransform(() => {
    const t = timeline.get();
    return transform(p.get(), [t.open * 0.6, t.open], [0, 1]);
  });
  const glare = useTransform(() => {
    const t = timeline.get();
    return transform(p.get(), [t.open, t.zoom], [1, 0]);
  });
  const hint = useTransform(p, [0, 0.06], [1, 0]);

  useMotionValueEvent(p, "change", (v) => {
    const next = desktop && v > timeline.get().zoom - 0.04;
    if (next !== interactive) setInteractive(next);
  });

  return (
    <>
      <section ref={ref} className="relative" style={{ height: desktop ? "320vh" : "200vh" }}>
        <div className="sticky top-16 h-[calc(100svh-4rem)] overflow-hidden">
          <GridBackground />
          <div className="pointer-events-none absolute left-1/2 top-[-220px] h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-sky-500/20 blur-[140px]" />
          <div className="pointer-events-none absolute bottom-[-200px] left-1/2 h-[400px] w-[800px] -translate-x-1/2 rounded-full bg-indigo-500/15 blur-[120px]" />

          <div className="absolute inset-0" style={{ perspective: 2400 }}>
            {/* pointer-events-none: nello spazio 3D i contenitori vuoti starebbero davanti allo schermo */}
            <motion.div
              className="pointer-events-none absolute left-1/2 top-1/2"
              style={{
                width: W,
                height: H,
                marginLeft: -W / 2,
                marginTop: -H / 2,
                y,
                scale,
                rotateX: camera,
                transformStyle: "preserve-3d",
              }}
            >
              {/* ---------------------------------------------------- base */}
              <div
                className="absolute left-0"
                style={{
                  top: H,
                  width: W,
                  height: D,
                  transformOrigin: "50% 0%",
                  transform: "rotateX(90deg) translateZ(-16px)",
                  transformStyle: "preserve-3d",
                }}
              >
                <div className="absolute inset-0 rounded-b-[46px] rounded-t-[14px] border border-white/10 bg-linear-to-b from-[#2a3142] via-[#1c2230] to-[#151a25] shadow-[0_0_120px_rgba(56,189,248,0.15)]">
                  <div className="absolute left-0 top-0" style={{ width: 960, height: 600, transform: `scale(${K})`, transformOrigin: "0 0" }}>
                    <Keyboard />
                    <div className="absolute left-1/2 top-[378px] h-[190px] w-[380px] -translate-x-1/2 rounded-2xl border border-white/10 bg-white/[0.04] shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]" />
                  </div>
                </div>
                {/* spessore frontale */}
                <div
                  className="absolute left-0 rounded-b-[14px] bg-linear-to-b from-[#20263300] via-[#141922] to-[#0c0f16]"
                  style={{ top: D, width: W, height: 22, transformOrigin: "50% 0%", transform: "rotateX(-90deg)" }}
                >
                  <div className="mx-auto h-[6px] w-[140px] rounded-b-lg bg-black/50" />
                </div>
              </div>

              {/* ------------------------------------------------- coperchio */}
              <motion.div
                className="absolute inset-0"
                style={{ rotateX: lid, transformOrigin: "50% 100%", transformStyle: "preserve-3d" }}
              >
                {/* lato schermo */}
                <div
                  className="absolute inset-0 rounded-[34px] border border-white/15 bg-[#07090e] shadow-[0_0_0_1px_rgba(0,0,0,0.8)]"
                  style={{ backfaceVisibility: "hidden", transform: "translateZ(1px)" }}
                >
                  <span className="absolute left-1/2 top-[9px] h-[7px] w-[7px] -translate-x-1/2 rounded-full bg-slate-700" />
                  <div
                    className="absolute overflow-hidden rounded-[14px] bg-black"
                    style={{ left: BEZEL_X, top: BEZEL_TOP, width: SW, height: SH }}
                  >
                    <motion.div style={{ opacity: screenOn }} className="h-full w-full">
                      <div
                        inert={!interactive}
                        aria-hidden={!desktop}
                        style={{
                          pointerEvents: interactive ? "auto" : "none",
                          width: DESIGN_W,
                          height: DESIGN_H,
                          transform: `scale(${CONTENT_SCALE})`,
                          transformOrigin: "0 0",
                        }}
                      >
                        <HeroScreen asHeading={desktop} />
                      </div>
                    </motion.div>
                    {/* riflesso del vetro */}
                    <motion.div
                      style={{ opacity: glare }}
                      className="pointer-events-none absolute inset-0 bg-linear-to-br from-white/[0.08] via-transparent to-transparent"
                    />
                  </div>
                </div>

                {/* dorso del coperchio */}
                <div
                  className="absolute inset-0 flex items-center justify-center rounded-[34px] border border-white/10 bg-linear-to-br from-[#303849] via-[#1f2533] to-[#141822]"
                  style={{ backfaceVisibility: "hidden", transform: "rotateY(180deg) translateZ(1px)" }}
                >
                  <span className="flex h-36 w-36 items-center justify-center rounded-[36px] bg-linear-to-br from-sky-400 to-indigo-500 text-white shadow-[0_0_80px_rgba(56,189,248,0.55)]">
                    <Code2 size={72} strokeWidth={2.5} />
                  </span>
                </div>
              </motion.div>
            </motion.div>
          </div>

          {/* invito a scorrere */}
          <motion.div
            style={{ opacity: hint }}
            className="pointer-events-none absolute bottom-8 left-1/2 flex -translate-x-1/2 flex-col items-center gap-2 text-sm text-slate-400"
          >
            Scorri per aprire
            <motion.span animate={{ y: [0, 6, 0] }} transition={{ duration: 1.6, repeat: Infinity }}>
              <ChevronDown size={18} />
            </motion.span>
          </motion.div>
        </div>
      </section>

      {/* Su mobile lo schermo è troppo piccolo per leggere: la hero segue sotto */}
      {!desktop && <Hero />}
    </>
  );
}

/** Hero della Home con portatile 3D che si apre allo scroll. */
export default function LaptopHero() {
  const reduce = useReducedMotion();
  return reduce ? <Hero /> : <LaptopScroll />;
}
