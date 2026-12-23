import { useRef, useState } from "react";
import type { CSSProperties, PointerEvent } from "react";
import { motion, MotionConfig, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import {
  ArrowRight,
  Banknote,
  Bike,
  Calculator,
  ChartColumnBig,
  CircleCheck,
  Clock,
  CreditCard,
  Gift,
  MapPin,
  MessageCircle,
  Navigation,
  Play,
  Receipt,
  RotateCw,
  Sparkles,
  Store,
  Ticket,
  TrendingUp,
  Users,
  X,
} from "lucide-react";

import { GlassCard, Reveal, SectionHeader } from "../Components/ui";
import { Layer, ScrollPerspective, TiltCard } from "../Components/effects3d";
import logo from "../../public/WhatsApp Image 2026-04-07 at 8.56.52 AM.jpeg";

/**
 * Video dimostrativo.
 * - File locale (dentro /public, .mp4/.webm/.mov) → viene mostrato con <video>
 * - YouTube/Vimeo → usa l'URL di embed (es. "https://www.youtube.com/embed/ID")
 * Se è null viene mostrato il segnaposto "in arrivo".
 */
const DEMO_VIDEO_URL: string | null = "/pizzatrack-demo.mp4";
/** Fotogramma mostrato prima della riproduzione (solo per video locali). */
const DEMO_VIDEO_POSTER = "/pizzatrack-demo-poster.jpg";

const WHATSAPP_URL =
  "https://wa.me/393516679592?text=Salve%20sono%20interessato%20a%20PizzaTrack%20e%20vorrei%20richiedere%20maggiori%20informazioni";

/* -------------------------------------------------------------------------- */
/*                                   Dati demo                                */
/* -------------------------------------------------------------------------- */

type DeliveryStatus = "preparazione" | "in-consegna" | "consegnata";
type Payment = "pos" | "contanti" | "da-pagare";

const deliveries: {
  id: number;
  address: string;
  rider: string;
  status: DeliveryStatus;
  payment: Payment;
  amount: string;
}[] = [
  { id: 1042, address: "Via Roma 12", rider: "Marco", status: "in-consegna", payment: "pos", amount: "32,50" },
  { id: 1041, address: "Corso Vittorio 8", rider: "Giulia", status: "consegnata", payment: "contanti", amount: "18,00" },
  { id: 1040, address: "Via Dante 45", rider: "Luca", status: "consegnata", payment: "pos", amount: "24,00" },
  { id: 1039, address: "Piazza Garibaldi 3", rider: "Marco", status: "preparazione", payment: "da-pagare", amount: "41,00" },
];

const riders = [
  { name: "Marco", color: "#38bdf8", xs: [50, 50, 72, 72, 86], ys: [52, 30, 30, 18, 18], duration: 9 },
  { name: "Giulia", color: "#fb923c", xs: [50, 28, 28, 14], ys: [52, 52, 74, 74], duration: 7 },
  { name: "Luca", color: "#a78bfa", xs: [50, 66, 66, 84], ys: [52, 52, 80, 80], duration: 8 },
];

const settlement = [
  { rider: "Marco", deliveries: 14, cash: "212,50", pos: "168,00", total: "380,50" },
  { rider: "Giulia", deliveries: 11, cash: "145,00", pos: "198,50", total: "343,50" },
  { rider: "Luca", deliveries: 9, cash: "96,00", pos: "154,00", total: "250,00" },
];

const hourlyLoad = [
  { slot: "18:00", value: 12 },
  { slot: "18:30", value: 20 },
  { slot: "19:00", value: 38 },
  { slot: "19:30", value: 62 },
  { slot: "20:00", value: 88 },
  { slot: "20:30", value: 100 },
  { slot: "21:00", value: 84 },
  { slot: "21:30", value: 58 },
  { slot: "22:00", value: 34 },
  { slot: "22:30", value: 18 },
];

const loyalCustomers = [
  { name: "Francesca R.", orders: 28, spent: "742" },
  { name: "Andrea M.", orders: 23, spent: "615" },
  { name: "Sara L.", orders: 19, spent: "498" },
  { name: "Paolo B.", orders: 17, spent: "455" },
];

/* -------------------------------------------------------------------------- */
/*                               Componenti di base                           */
/* -------------------------------------------------------------------------- */

function StatusPill({ status }: { status: DeliveryStatus }) {
  const map = {
    preparazione: { label: "In preparazione", cls: "bg-amber-400/10 text-amber-300 ring-amber-400/20" },
    "in-consegna": { label: "In consegna", cls: "bg-sky-400/10 text-sky-300 ring-sky-400/20" },
    consegnata: { label: "Consegnata", cls: "bg-emerald-400/10 text-emerald-300 ring-emerald-400/20" },
  }[status];
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium ring-1 ring-inset ${map.cls}`}>
      {status === "in-consegna" && (
        <span className="relative flex h-1.5 w-1.5">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sky-400 opacity-75" />
          <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-sky-400" />
        </span>
      )}
      {map.label}
    </span>
  );
}

function PaymentPill({ payment }: { payment: Payment }) {
  if (payment === "pos")
    return (
      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-violet-300">
        <CreditCard size={13} /> POS
      </span>
    );
  if (payment === "contanti")
    return (
      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-300">
        <Banknote size={13} /> Contanti
      </span>
    );
  return (
    <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500">
      <Clock size={13} /> Da pagare
    </span>
  );
}

/* -------------------------------------------------------------------------- */
/*                                Mappa live (mock)                           */
/* -------------------------------------------------------------------------- */

/** Inclinazione del piano della mappa nella versione 3D (gradi). */
const MAP_TILT = 38;

function LiveMap({
  showLabels = true,
  depth = false,
  className = "",
}: {
  showLabels?: boolean;
  /** Versione 3D: i marker "stanno in piedi" sopra il piano inclinato */
  depth?: boolean;
  className?: string;
}) {
  // In 3D ogni marker viene sollevato e controruotato per restare rivolto verso chi guarda
  const stand = (z: number): CSSProperties | undefined =>
    depth ? { transform: `translateZ(${z}px) rotateX(-${MAP_TILT}deg)`, transformOrigin: "50% 100%" } : undefined;
  const keep3d: CSSProperties | undefined = depth ? { transformStyle: "preserve-3d" } : undefined;

  return (
    <div className={`relative rounded-xl ${depth ? "" : "overflow-hidden"} ${className}`} style={keep3d}>
      {/* piano della mappa */}
      <div
        className={`absolute inset-0 overflow-hidden rounded-xl bg-[#0a1020] ${
          depth ? "border border-white/10 shadow-[0_60px_120px_-30px_rgba(56,189,248,0.45)]" : ""
        }`}
      >
        <div
          className="absolute inset-0 opacity-[0.35]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(148,163,184,0.12) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.12) 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
        <div className="absolute -left-10 top-1/3 h-40 w-40 rounded-full bg-sky-500/10 blur-3xl" />
        <div className="absolute right-0 bottom-0 h-40 w-40 rounded-full bg-indigo-500/10 blur-3xl" />

        {/* percorsi */}
        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          {riders.map((r) => (
            <polyline
              key={r.name}
              points={r.xs.map((x, i) => `${x},${r.ys[i]}`).join(" ")}
              fill="none"
              stroke={r.color}
              strokeOpacity={depth ? 0.7 : 0.45}
              strokeWidth={depth ? 1.4 : 0.6}
              strokeDasharray="1.5 1.5"
              vectorEffect="non-scaling-stroke"
            />
          ))}
        </svg>
      </div>

      {/* destinazioni */}
      {riders.map((r) => (
        <div
          key={`dest-${r.name}`}
          className="absolute -translate-x-1/2 -translate-y-full"
          style={{ left: `${r.xs[r.xs.length - 1]}%`, top: `${r.ys[r.ys.length - 1]}%`, ...keep3d }}
        >
          <div style={stand(0)}>
            <MapPin size={depth ? 22 : 16} style={{ color: r.color }} fill={r.color} fillOpacity={0.25} />
          </div>
        </div>
      ))}

      {/* pizzeria */}
      <div className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: "50%", top: "52%", ...keep3d }}>
        {depth && <span className="absolute left-1/2 top-full h-2 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full bg-black/70 blur-[4px]" />}
        <div style={stand(4)}>
          <div className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-white text-slate-900 shadow-lg shadow-sky-500/20">
            <Store size={16} />
          </div>
        </div>
      </div>

      {/* rider in movimento */}
      {riders.map((r) => (
        <motion.div
          key={r.name}
          className="absolute -translate-x-1/2 -translate-y-1/2"
          style={keep3d}
          initial={{ left: `${r.xs[0]}%`, top: `${r.ys[0]}%` }}
          animate={{ left: r.xs.map((x) => `${x}%`), top: r.ys.map((y) => `${y}%`) }}
          transition={{ duration: r.duration, repeat: Infinity, repeatType: "reverse", ease: "linear" }}
        >
          {depth && (
            <span className="absolute left-1/2 top-1/2 h-2 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full bg-black/70 blur-[3px]" />
          )}
          <div className="relative" style={stand(14)}>
            <span className="absolute inset-0 -m-2 animate-ping rounded-full opacity-30" style={{ backgroundColor: r.color }} />
            <span
              className="relative flex h-6 w-6 items-center justify-center rounded-full border-2 border-[#0a1020] text-[#0a1020]"
              style={{ backgroundColor: r.color }}
            >
              <Bike size={12} strokeWidth={2.5} />
            </span>
            {showLabels && (
              <span className="absolute left-7 top-1/2 -translate-y-1/2 whitespace-nowrap rounded-md border border-white/10 bg-slate-900/90 px-2 py-0.5 text-[10px] font-medium text-white">
                {r.name}
              </span>
            )}
          </div>
        </motion.div>
      ))}

      {!depth && (
        <div className="absolute left-3 top-3 flex items-center gap-2 rounded-full border border-white/10 bg-slate-900/80 px-3 py-1 text-[10px] font-medium text-slate-300 backdrop-blur">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
          LIVE · 3 rider attivi
        </div>
      )}
    </div>
  );
}

/** Mappa live su un piano 3D inclinato che ruota leggermente seguendo il mouse. */
function LiveMap3D() {
  const reduce = useReducedMotion();
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const sx = useSpring(px, { stiffness: 90, damping: 20 });
  const sy = useSpring(py, { stiffness: 90, damping: 20 });
  const rotateX = useTransform(sy, (v) => MAP_TILT - v * 6);
  const rotateZ = useTransform(sx, (v) => v * 8);

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    px.set(((e.clientX - r.left) / r.width) * 2 - 1);
    py.set(((e.clientY - r.top) / r.height) * 2 - 1);
  };
  const onLeave = () => {
    px.set(0);
    py.set(0);
  };

  return (
    <div
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className="relative h-[340px] md:h-[420px]"
      style={{ perspective: 1300 }}
    >
      <motion.div
        className="absolute inset-x-6 -inset-y-4 md:inset-x-8"
        style={{ rotateX, rotateZ, transformStyle: "preserve-3d", transformOrigin: "50% 50%" }}
      >
        <LiveMap depth className="h-full" />
      </motion.div>
      <div className="absolute bottom-0 left-1/2 flex -translate-x-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-white/10 bg-slate-900/80 px-3 py-1 text-[11px] font-medium text-slate-300 backdrop-blur">
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
        LIVE · 3 rider attivi
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                                  Video demo                                */
/* -------------------------------------------------------------------------- */

/** Video locale con pulsante play in sovrimpressione; dopo il primo avvio usa i controlli nativi. */
function DemoVideo({ src, poster }: { src: string; poster: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  const start = () => {
    setStarted(true);
    void videoRef.current?.play();
  };

  return (
    <>
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        controls={started}
        playsInline
        preload="none"
        onPlay={() => setStarted(true)}
        className="h-full w-full object-contain"
      >
        Il tuo browser non supporta la riproduzione del video.
      </video>
      {!started && (
        <button
          type="button"
          onClick={start}
          aria-label="Riproduci il video dimostrativo"
          className="group absolute inset-0 flex items-end justify-center bg-[#05070d]/15 pb-3 transition hover:bg-transparent md:pb-12"
        >
          {/* In basso: il centro della copertina contiene il titolo del video. */}
          <span className="flex items-center gap-2.5 rounded-full border border-white/25 bg-black/50 py-1 pl-1 pr-4 shadow-2xl backdrop-blur-md transition group-hover:scale-105 group-hover:bg-black/60 md:gap-4 md:py-2 md:pl-2 md:pr-7">
            <span className="relative flex">
              <span className="absolute inset-0 animate-ping rounded-full bg-sky-400/30" />
              <span className="relative flex h-7 w-7 items-center justify-center rounded-full bg-white/20 md:h-14 md:w-14">
                <Play className="ml-0.5 h-3 w-3 fill-white text-white md:h-6 md:w-6" />
              </span>
            </span>
            <span className="text-xs font-medium text-white md:text-base">Guarda la demo · 4:03</span>
          </span>
        </button>
      )}
    </>
  );
}

/* -------------------------------------------------------------------------- */
/*                                Coupon 3D                                   */
/* -------------------------------------------------------------------------- */

/** Coupon che si gira in 3D: hover col mouse, tap su touch. */
function CouponFlip() {
  const [flipped, setFlipped] = useState(false);
  const pointerType = useRef("mouse");
  const face: CSSProperties = { backfaceVisibility: "hidden", WebkitBackfaceVisibility: "hidden" };

  return (
    <div
      style={{ perspective: 1000 }}
      className="cursor-pointer select-none"
      role="button"
      tabIndex={0}
      aria-pressed={flipped}
      aria-label="Gira il coupon per vedere i dettagli"
      onPointerDown={(e) => (pointerType.current = e.pointerType)}
      onPointerEnter={(e) => e.pointerType === "mouse" && setFlipped(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setFlipped(false)}
      onClick={() => pointerType.current !== "mouse" && setFlipped((v) => !v)}
      onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), setFlipped((v) => !v))}
    >
      <motion.div
        animate={{ rotateY: flipped ? 180 : 0 }}
        transition={{ duration: 0.8, ease: [0.2, 0.8, 0.2, 1] }}
        style={{ transformStyle: "preserve-3d" }}
        className="relative"
      >
        {/* fronte */}
        <div
          style={face}
          className="relative overflow-hidden rounded-2xl border border-orange-300/30 bg-linear-to-br from-orange-400 to-rose-500 p-5 text-white shadow-2xl shadow-orange-500/30"
        >
          <div className="absolute -right-6 -top-6 h-20 w-20 rounded-full bg-white/20" />
          <RotateCw size={14} className="absolute right-3 top-3 text-white/80" />
          <p className="text-[11px] font-medium uppercase tracking-wider text-white/80">Coupon fedeltà</p>
          <p className="mt-1 text-3xl font-bold">-10%</p>
          <p className="text-xs text-white/90">sul prossimo ordine</p>
          <div className="mt-4 flex items-center justify-between border-t border-dashed border-white/40 pt-3">
            <span className="font-mono text-sm font-semibold tracking-widest">FEDELE10</span>
            <span className="text-[10px] text-white/80">per Francesca R.</span>
          </div>
        </div>

        {/* retro */}
        <div
          style={{ ...face, transform: "rotateY(180deg)" }}
          className="absolute inset-0 flex flex-col justify-between rounded-2xl border border-orange-300/40 bg-[#140d0b] p-5 text-white shadow-2xl shadow-orange-500/20"
        >
          <div className="flex items-center justify-between">
            <span className="font-mono text-sm font-semibold tracking-widest text-orange-300">FEDELE10</span>
            <Gift size={16} className="text-orange-300" />
          </div>
          <dl className="space-y-1.5 text-[11px]">
            {[
              ["Cliente", "Francesca R."],
              ["Ordini", "28"],
              ["Sconto", "10%"],
              ["Valido fino al", "31/01"],
            ].map(([k, v]) => (
              <div key={k} className="flex justify-between">
                <dt className="text-white/50">{k}</dt>
                <dd className="font-medium">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </motion.div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                              Mockup dashboard hero                         */
/* -------------------------------------------------------------------------- */

function DashboardMockup() {
  const kpis = [
    { label: "Consegne oggi", value: "34", trend: "+12%" },
    { label: "Incasso serata", value: "€ 974", trend: "+8%" },
    { label: "Rider attivi", value: "3", trend: "live" },
    { label: "Tempo medio", value: "21 min", trend: "-3 min" },
  ];

  return (
    <GlassCard className="overflow-hidden p-0">
      {/* barra finestra */}
      <div className="flex items-center gap-2 border-b border-white/10 bg-white/[0.02] px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
        <div className="mx-auto rounded-md border border-white/10 bg-black/30 px-4 py-1 text-[11px] text-slate-500">
          pizzatrack.app/dashboard
        </div>
      </div>

      <div className="p-4 md:p-5">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {kpis.map((k) => (
            <div key={k.label} className="rounded-xl border border-white/5 bg-white/[0.03] p-3">
              <p className="text-[11px] text-slate-500">{k.label}</p>
              <div className="mt-1 flex items-end justify-between">
                <p className="text-lg md:text-xl font-semibold text-white">{k.value}</p>
                <span className="text-[10px] font-medium text-emerald-400">{k.trend}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-3 grid grid-cols-1 lg:grid-cols-5 gap-3">
          <div className="lg:col-span-3 rounded-xl border border-white/5 bg-white/[0.02]">
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/5">
              <p className="text-xs font-medium text-white">Consegne di stasera</p>
              <span className="text-[10px] text-slate-500">Aggiornato ora</span>
            </div>
            <ul className="divide-y divide-white/5">
              {deliveries.map((d) => (
                <li key={d.id} className="flex items-center gap-3 px-4 py-2.5">
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-medium text-slate-200">{d.address}</p>
                    <p className="text-[10px] text-slate-500">
                      #{d.id} · {d.rider}
                    </p>
                  </div>
                  <div className="hidden sm:block">
                    <StatusPill status={d.status} />
                  </div>
                  <div className="w-20 text-right">
                    <PaymentPill payment={d.payment} />
                  </div>
                  <p className="w-14 text-right text-xs font-semibold text-white">€ {d.amount}</p>
                </li>
              ))}
            </ul>
          </div>
          <LiveMap showLabels={false} className="lg:col-span-2 min-h-[200px] border border-white/5" />
        </div>
      </div>
    </GlassCard>
  );
}

/* -------------------------------------------------------------------------- */
/*                                   Pagina                                   */
/* -------------------------------------------------------------------------- */

export default function DeliverySystem() {
  const features = [
    {
      icon: Receipt,
      title: "Gestione consegne",
      text: "Crea gli ordini e assegnali ai rider in pochi tocchi. Ogni consegna ha il suo stato: in preparazione, in consegna, consegnata.",
      className: "md:col-span-2",
    },
    {
      icon: CreditCard,
      title: "Pagamenti tracciati",
      text: "Sai sempre se una consegna è stata pagata, a che ora e se con POS o in contanti.",
      className: "",
    },
    {
      icon: Navigation,
      title: "Mappa live dei rider",
      text: "La posizione di ogni rider in tempo reale, direttamente dal bancone.",
      className: "",
    },
    {
      icon: Calculator,
      title: "Cassa automatica per rider",
      text: "Il gestionale calcola l'incassato di ogni rider, separando contanti e POS. A fine serata niente più conti a mano sulle comande.",
      className: "md:col-span-2",
    },
    {
      icon: ChartColumnBig,
      title: "Statistiche rider e consegne",
      text: "Consegne effettuate, chilometri percorsi, incassi e tempi medi per ogni rider e per ogni serata.",
      className: "",
    },
    {
      icon: Ticket,
      title: "Clienti e coupon fedeltà",
      text: "Scopri chi sono i clienti più affezionati e premiali con coupon dedicati.",
      className: "",
    },
    {
      icon: Clock,
      title: "Carico per fascia oraria",
      text: "Visualizza i picchi della serata e organizza forno e rider di conseguenza.",
      className: "",
    },
  ];

  const steps = [
    { icon: Users, title: "Registra i rider", text: "Aggiungi la tua squadra una volta sola: ogni rider ha il suo profilo e il suo storico." },
    { icon: Receipt, title: "Crea e assegna le consegne", text: "Inserisci l'ordine con indirizzo e importo e affidalo al rider disponibile." },
    { icon: Navigation, title: "Segui tutto in tempo reale", text: "Stato della consegna, pagamento e posizione del rider, aggiornati al secondo." },
    { icon: CircleCheck, title: "Chiudi la serata", text: "Il riepilogo per rider è già pronto: contanti, POS e totale, senza errori." },
  ];

  const maxLoad = Math.max(...hourlyLoad.map((h) => h.value));

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative overflow-hidden bg-[#05070d] text-slate-300 antialiased">
        {/* ------------------------------------------------------------ HERO */}
        <section className="relative">
          <div
            className="pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]"
            style={{
              backgroundImage:
                "linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)",
              backgroundSize: "56px 56px",
            }}
          />
          <div className="pointer-events-none absolute left-1/2 top-[-200px] h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-sky-500/20 blur-[140px]" />
          <div className="pointer-events-none absolute right-[-200px] top-[200px] h-[400px] w-[400px] rounded-full bg-orange-500/10 blur-[120px]" />

          <div className="relative mx-auto max-w-6xl px-6 pt-20 md:pt-28 pb-16 text-center">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.04] py-1.5 pl-1.5 pr-4 text-sm text-slate-300 backdrop-blur"
            >
              <img src={logo} alt="Logo PizzaTrack" className="h-7 w-7 rounded-full object-cover" />
              Il gestionale per pizzerie con consegna a domicilio
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="mx-auto mt-8 max-w-4xl text-4xl sm:text-5xl md:text-7xl font-semibold tracking-tight text-white leading-[1.05]"
            >
              Ogni consegna,{" "}
              <span className="bg-linear-to-r from-sky-300 via-sky-400 to-indigo-400 bg-clip-text text-transparent">
                sotto controllo.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mx-auto mt-6 max-w-2xl text-lg md:text-xl text-slate-400 leading-relaxed"
            >
              <span className="text-white font-medium">PizzaTrack</span> traccia le consegne della tua pizzeria in tempo
              reale: assegni gli ordini ai rider, segui ogni spostamento sulla mappa e a fine serata la cassa è già fatta.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3"
            >
              <a
                href="#demo"
                className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-200"
              >
                <Play size={16} className="fill-slate-900" />
                Guarda la demo
              </a>
              <a
                href="#funzionalita"
                className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/[0.08]"
              >
                Scopri le funzionalità
                <ArrowRight size={16} className="transition group-hover:translate-x-0.5" />
              </a>
            </motion.div>

            <motion.ul
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.45 }}
              className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-slate-500"
            >
              {["Tracciamento in tempo reale", "POS e contanti", "Report automatici"].map((t) => (
                <li key={t} className="inline-flex items-center gap-2">
                  <CircleCheck size={15} className="text-sky-400" />
                  {t}
                </li>
              ))}
            </motion.ul>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 60, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1, delay: 0.4, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="relative mx-auto max-w-5xl px-4 md:px-6 pb-24"
          >
            <ScrollPerspective from={18}>
              <TiltCard max={5} scale={1} glare={false} perspective={2000}>
                <div className="absolute inset-x-10 top-10 bottom-0 rounded-3xl bg-sky-500/20 blur-3xl" />
                <div className="relative">
                  <DashboardMockup />
                </div>
                <Layer z={70} className="pointer-events-none absolute -left-3 top-28 hidden sm:block lg:-left-12">
                  <motion.div
                    animate={{ y: [0, -8, 0] }}
                    transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                    className="flex items-center gap-3 rounded-2xl border border-white/15 bg-slate-900/90 py-2.5 pl-2.5 pr-4 shadow-2xl shadow-black/50 backdrop-blur-xl"
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-400/15 text-emerald-300">
                      <CircleCheck size={16} />
                    </span>
                    <span>
                      <span className="block text-xs font-medium text-white">Consegna #1041 consegnata</span>
                      <span className="block text-[11px] text-slate-400">Giulia · contanti € 18,00</span>
                    </span>
                  </motion.div>
                </Layer>
                <Layer z={90} className="pointer-events-none absolute -right-3 bottom-10 hidden sm:block lg:-right-10">
                  <motion.div
                    animate={{ y: [0, 8, 0] }}
                    transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                    className="flex items-center gap-3 rounded-2xl border border-white/15 bg-slate-900/90 py-2.5 pl-2.5 pr-4 shadow-2xl shadow-black/50 backdrop-blur-xl"
                  >
                    <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-sky-400/15 text-sky-300">
                      <Bike size={16} />
                    </span>
                    <span>
                      <span className="block text-xs font-medium text-white">Marco è in consegna</span>
                      <span className="block text-[11px] text-slate-400">Via Roma 12 · arrivo tra 4 min</span>
                    </span>
                  </motion.div>
                </Layer>
              </TiltCard>
            </ScrollPerspective>
          </motion.div>
        </section>

        {/* --------------------------------------------------------- PROBLEMA */}
        <section className="relative border-t border-white/5 py-24 md:py-32">
          <div className="mx-auto max-w-6xl px-6">
            <SectionHeader
              eyebrow="Il problema"
              title={
                <>
                  La serata non dovrebbe finire
                  <br className="hidden md:block" /> con una calcolatrice in mano.
                </>
              }
              subtitle="Comande di carta, rider che rientrano con contanti e scontrini POS mescolati, conti rifatti a mano alla cassa. PizzaTrack sostituisce tutto questo con un unico pannello di controllo."
            />

            <div className="mt-16 grid md:grid-cols-2 gap-5">
              <Reveal>
                <GlassCard className="h-full p-8">
                  <p className="text-sm font-semibold uppercase tracking-wider text-slate-500">Senza PizzaTrack</p>
                  <ul className="mt-6 space-y-4">
                    {[
                      "Conti a mano rider per rider a fine serata",
                      "Errori tra pagamenti POS e contanti",
                      "Nessuna idea di dove siano i rider",
                      "Ordini pagati e non pagati da ricostruire sulle comande",
                      "Nessun dato su clienti e orari di punta",
                    ].map((t) => (
                      <li key={t} className="flex items-start gap-3 text-slate-400">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-red-500/10 text-red-400">
                          <X size={12} strokeWidth={3} />
                        </span>
                        {t}
                      </li>
                    ))}
                  </ul>
                </GlassCard>
              </Reveal>
              <Reveal delay={0.1}>
                <GlassCard className="h-full p-8 border-sky-400/20 bg-linear-to-b from-sky-500/[0.08] to-transparent">
                  <p className="text-sm font-semibold uppercase tracking-wider text-sky-400">Con PizzaTrack</p>
                  <ul className="mt-6 space-y-4">
                    {[
                      "Riepilogo per rider calcolato in automatico",
                      "Ogni pagamento registrato con metodo e orario",
                      "Posizione dei rider in tempo reale sulla mappa",
                      "Stato di ogni consegna sempre aggiornato",
                      "Statistiche su clienti, rider e fasce orarie",
                    ].map((t) => (
                      <li key={t} className="flex items-start gap-3 text-slate-200">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-sky-400/15 text-sky-300">
                          <CircleCheck size={12} strokeWidth={3} />
                        </span>
                        {t}
                      </li>
                    ))}
                  </ul>
                </GlassCard>
              </Reveal>
            </div>
          </div>
        </section>

        {/* ---------------------------------------------------- FUNZIONALITÀ */}
        <section id="funzionalita" className="relative border-t border-white/5 py-24 md:py-32 scroll-mt-20">
          <div className="mx-auto max-w-6xl px-6">
            <SectionHeader
              eyebrow="Funzionalità"
              title="Tutto quello che serve per gestire le consegne."
              subtitle="Dal momento in cui l'ordine esce dal forno fino all'ultimo euro in cassa, PizzaTrack tiene traccia di ogni passaggio."
            />

            <div className="mt-16 grid md:grid-cols-3 gap-4">
              {features.map((f, i) => (
                <Reveal key={f.title} delay={(i % 3) * 0.08} className={f.className}>
                  <TiltCard className="h-full" max={7}>
                    <div className="group relative h-full overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] p-7 transition duration-300 hover:border-sky-400/30 hover:bg-white/[0.04]">
                      <div className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-sky-500/0 blur-3xl transition duration-500 group-hover:bg-sky-500/15" />
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-linear-to-b from-white/10 to-white/[0.02] text-sky-300">
                        <f.icon size={20} />
                      </div>
                      <h3 className="mt-6 text-lg font-semibold text-white">{f.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-400">{f.text}</p>
                    </div>
                  </TiltCard>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------ MAPPA LIVE */}
        <section className="relative border-t border-white/5 py-24 md:py-32">
          <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-14 px-6 lg:grid-cols-2">
            <div>
              <SectionHeader
                center={false}
                eyebrow="Tracciamento live"
                title="Sai sempre dove sono i tuoi rider."
                subtitle="Ogni rider appare sulla mappa con la sua posizione in tempo reale. Quando un cliente chiama per chiedere dov'è la sua pizza, hai la risposta sotto gli occhi."
              />
              <Reveal delay={0.1}>
                <ul className="mt-8 space-y-4">
                  {[
                    { icon: Navigation, text: "Posizione aggiornata in tempo reale" },
                    { icon: Bike, text: "Stato di ogni consegna: in preparazione, in consegna, consegnata" },
                    { icon: CircleCheck, text: "Conferma di consegna e pagamento con orario" },
                  ].map((p) => (
                    <li key={p.text} className="flex items-center gap-3 text-slate-300">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-sky-400/10 text-sky-300">
                        <p.icon size={16} />
                      </span>
                      {p.text}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
            <Reveal delay={0.15}>
              <LiveMap3D />
            </Reveal>
          </div>
        </section>

        {/* ------------------------------------------------- CASSA AUTOMATICA */}
        <section className="relative border-t border-white/5 py-24 md:py-32">
          <div className="pointer-events-none absolute left-[-200px] top-1/3 h-[400px] w-[400px] rounded-full bg-indigo-500/10 blur-[120px]" />
          <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-14 px-6 lg:grid-cols-2">
            <Reveal className="order-2 lg:order-1">
              <TiltCard max={4} scale={1.01}>
              <GlassCard className="overflow-hidden">
                <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
                  <div>
                    <p className="text-sm font-medium text-white">Chiusura serata</p>
                    <p className="text-[11px] text-slate-500">Calcolata automaticamente · 23:47</p>
                  </div>
                  <span className="rounded-full bg-emerald-400/10 px-3 py-1 text-[11px] font-medium text-emerald-300 ring-1 ring-inset ring-emerald-400/20">
                    Quadrata
                  </span>
                </div>
                {/* Mobile: una card per rider */}
                <ul className="divide-y divide-white/5 sm:hidden">
                  {settlement.map((s, i) => (
                    <li key={s.rider} className="px-5 py-4">
                      <div className="flex items-center justify-between">
                        <span className="flex items-center gap-2.5 font-medium text-white">
                          <span className="h-2 w-2 rounded-full" style={{ backgroundColor: riders[i].color }} />
                          {s.rider}
                        </span>
                        <span className="text-xs text-slate-500">{s.deliveries} consegne</span>
                      </div>
                      <dl className="mt-3 grid grid-cols-3 gap-2 text-[13px] min-[360px]:text-sm">
                        <div className="rounded-lg bg-white/[0.03] px-2 py-2 min-[360px]:px-2.5">
                          <dt className="text-[10px] uppercase tracking-wider text-slate-500">Contanti</dt>
                          <dd className="mt-0.5 whitespace-nowrap text-emerald-300">€ {s.cash}</dd>
                        </div>
                        <div className="rounded-lg bg-white/[0.03] px-2 py-2 min-[360px]:px-2.5">
                          <dt className="text-[10px] uppercase tracking-wider text-slate-500">POS</dt>
                          <dd className="mt-0.5 whitespace-nowrap text-violet-300">€ {s.pos}</dd>
                        </div>
                        <div className="rounded-lg bg-white/[0.06] px-2 py-2 min-[360px]:px-2.5">
                          <dt className="text-[10px] uppercase tracking-wider text-slate-500">Totale</dt>
                          <dd className="mt-0.5 whitespace-nowrap font-semibold text-white">€ {s.total}</dd>
                        </div>
                      </dl>
                    </li>
                  ))}
                  <li className="bg-white/[0.03] px-5 py-4">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-medium text-white">Totale serata</p>
                        <p className="text-xs text-slate-500">34 consegne</p>
                      </div>
                      <span className="whitespace-nowrap text-lg font-semibold text-white">€ 974,00</span>
                    </div>
                    <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs">
                      <span className="whitespace-nowrap text-emerald-300">Contanti € 453,50</span>
                      <span className="whitespace-nowrap text-violet-300">POS € 520,50</span>
                    </div>
                  </li>
                </ul>

                {/* Da tablet in su: tabella completa */}
                <div className="hidden overflow-x-auto sm:block">
                  <table className="w-full whitespace-nowrap text-sm">
                    <thead>
                      <tr className="text-left text-[11px] uppercase tracking-wider text-slate-500">
                        <th className="px-5 py-3 font-medium">Rider</th>
                        <th className="px-3 py-3 font-medium text-right">Consegne</th>
                        <th className="px-3 py-3 font-medium text-right">Contanti</th>
                        <th className="px-3 py-3 font-medium text-right">POS</th>
                        <th className="px-5 py-3 font-medium text-right">Totale</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {settlement.map((s, i) => (
                        <tr key={s.rider}>
                          <td className="px-5 py-3.5">
                            <span className="flex items-center gap-2.5 text-white">
                              <span className="h-2 w-2 rounded-full" style={{ backgroundColor: riders[i].color }} />
                              {s.rider}
                            </span>
                          </td>
                          <td className="px-3 py-3.5 text-right text-slate-400">{s.deliveries}</td>
                          <td className="px-3 py-3.5 text-right text-emerald-300">€ {s.cash}</td>
                          <td className="px-3 py-3.5 text-right text-violet-300">€ {s.pos}</td>
                          <td className="px-5 py-3.5 text-right font-semibold text-white">€ {s.total}</td>
                        </tr>
                      ))}
                    </tbody>
                    <tfoot>
                      <tr className="border-t border-white/10 bg-white/[0.03]">
                        <td className="px-5 py-4 font-medium text-white">Totale</td>
                        <td className="px-3 py-4 text-right text-slate-300">34</td>
                        <td className="px-3 py-4 text-right font-medium text-emerald-300">€ 453,50</td>
                        <td className="px-3 py-4 text-right font-medium text-violet-300">€ 520,50</td>
                        <td className="px-5 py-4 text-right text-base font-semibold text-white">€ 974,00</td>
                      </tr>
                    </tfoot>
                  </table>
                </div>
              </GlassCard>
              </TiltCard>
            </Reveal>
            <div className="order-1 lg:order-2">
              <SectionHeader
                center={false}
                eyebrow="Cassa automatica"
                title="La cassa si chiude da sola."
                subtitle="Ogni pagamento viene registrato al momento della consegna. PizzaTrack calcola l'incassato di ogni rider, separando contanti e POS: il cassiere sa subito quanto deve versare ciascuno, senza ricontare le comande."
              />
              <Reveal delay={0.1}>
                <div className="mt-8 grid grid-cols-2 gap-4">
                  <div className="rounded-xl border border-white/10 bg-white/[0.02] p-5">
                    <Banknote className="text-emerald-300" size={20} />
                    <p className="mt-3 text-sm font-medium text-white">Contanti da versare</p>
                    <p className="mt-1 text-xs text-slate-500">Calcolati per ogni rider</p>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-white/[0.02] p-5">
                    <CreditCard className="text-violet-300" size={20} />
                    <p className="mt-3 text-sm font-medium text-white">Incassi POS</p>
                    <p className="mt-1 text-xs text-slate-500">Separati e verificabili</p>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* -------------------------------------------------- STATISTICHE */}
        <section className="relative border-t border-white/5 py-24 md:py-32">
          <div className="mx-auto max-w-6xl px-6">
            <SectionHeader
              eyebrow="Statistiche"
              title="Decisioni basate sui dati, non sulle sensazioni."
              subtitle="Statistiche sui rider, sulle consegne e sui clienti, per capire come lavora davvero la tua pizzeria."
            />

            <div className="mt-16 grid grid-cols-1 gap-4 lg:grid-cols-5">
              {/* fasce orarie */}
              <Reveal className="lg:col-span-3">
                <GlassCard className="h-full p-6 md:p-8">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="flex items-center gap-2 text-sm font-medium text-white">
                        <Clock size={16} className="text-sky-300" /> Carico per fascia oraria
                      </p>
                      <p className="mt-1 text-xs text-slate-500">Consegne medie del sabato sera</p>
                    </div>
                    <span className="rounded-full bg-orange-400/10 px-3 py-1 text-[11px] font-medium text-orange-300 ring-1 ring-inset ring-orange-400/20">
                      Picco 20:30
                    </span>
                  </div>
                  <div className="mt-8 flex h-56 items-end gap-2 md:gap-3">
                    {hourlyLoad.map((h, i) => {
                      const peak = h.value === maxLoad;
                      return (
                        <div key={h.slot} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
                          <motion.div
                            initial={{ height: 0 }}
                            whileInView={{ height: `${(h.value / maxLoad) * 100}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: i * 0.05, ease: "easeOut" }}
                            className={`w-full rounded-t-md ${
                              peak
                                ? "bg-linear-to-t from-orange-500/60 to-orange-300"
                                : "bg-linear-to-t from-sky-500/30 to-sky-400/80"
                            }`}
                          />
                          <span className="text-[9px] md:text-[10px] text-slate-500">{h.slot}</span>
                        </div>
                      );
                    })}
                  </div>
                </GlassCard>
              </Reveal>

              {/* statistiche rider */}
              <Reveal delay={0.1} className="lg:col-span-2">
                <GlassCard className="h-full p-6 md:p-8">
                  <p className="flex items-center gap-2 text-sm font-medium text-white">
                    <Bike size={16} className="text-sky-300" /> Rendimento rider
                  </p>
                  <p className="mt-1 text-xs text-slate-500">Ultimi 30 giorni</p>
                  <ul className="mt-6 space-y-5">
                    {[
                      { name: "Marco", deliveries: 312, km: 486, pct: 100 },
                      { name: "Giulia", deliveries: 274, km: 401, pct: 88 },
                      { name: "Luca", deliveries: 231, km: 362, pct: 74 },
                    ].map((r, i) => (
                      <li key={r.name}>
                        <div className="flex items-center justify-between text-sm">
                          <span className="flex items-center gap-2 text-white">
                            <span className="h-2 w-2 rounded-full" style={{ backgroundColor: riders[i].color }} />
                            {r.name}
                          </span>
                          <span className="text-xs text-slate-500">
                            {r.deliveries} consegne · {r.km} km
                          </span>
                        </div>
                        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/5">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${r.pct}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, delay: 0.2 + i * 0.1, ease: "easeOut" }}
                            className="h-full rounded-full"
                            style={{ backgroundColor: riders[i].color }}
                          />
                        </div>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 grid grid-cols-2 gap-3">
                    <div className="rounded-xl bg-white/[0.03] p-4">
                      <p className="text-[11px] text-slate-500">Consegne totali</p>
                      <p className="mt-1 text-xl font-semibold text-white">817</p>
                    </div>
                    <div className="rounded-xl bg-white/[0.03] p-4">
                      <p className="text-[11px] text-slate-500">Km percorsi</p>
                      <p className="mt-1 text-xl font-semibold text-white">1.249</p>
                    </div>
                  </div>
                </GlassCard>
              </Reveal>
            </div>
          </div>
        </section>

        {/* -------------------------------------------- CLIENTI E COUPON */}
        <section className="relative border-t border-white/5 py-24 md:py-32">
          <div className="pointer-events-none absolute right-[-150px] top-1/4 h-[400px] w-[400px] rounded-full bg-orange-500/10 blur-[120px]" />
          <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-14 px-6 lg:grid-cols-2">
            <div>
              <SectionHeader
                center={false}
                eyebrow="Clienti fedeli"
                title="Premia chi ti sceglie ogni settimana."
                subtitle="PizzaTrack tiene lo storico degli ordini di ogni cliente: scopri chi ordina più spesso, quanto spende e crea coupon dedicati ai clienti più affezionati per farli tornare ancora."
              />
              <Reveal delay={0.1}>
                <ul className="mt-8 space-y-4">
                  {[
                    { icon: TrendingUp, text: "Classifica dei clienti per ordini e spesa" },
                    { icon: Gift, text: "Coupon fedeltà per i clienti migliori" },
                    { icon: Sparkles, text: "Più ordini ripetuti, più fatturato" },
                  ].map((p) => (
                    <li key={p.text} className="flex items-center gap-3 text-slate-300">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-orange-400/10 text-orange-300">
                        <p.icon size={16} />
                      </span>
                      {p.text}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>

            <Reveal delay={0.15}>
              <div className="relative pb-20">
                <GlassCard className="p-6">
                  <p className="flex items-center gap-2 text-sm font-medium text-white">
                    <Users size={16} className="text-orange-300" /> Clienti più fedeli
                  </p>
                  <ul className="mt-5 divide-y divide-white/5">
                    {loyalCustomers.map((c, i) => (
                      <li key={c.name} className="flex items-center gap-4 py-3">
                        <span className="w-4 text-xs text-slate-600">{i + 1}</span>
                        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-linear-to-br from-slate-700 to-slate-800 text-xs font-semibold text-white">
                          {c.name
                            .split(" ")
                            .map((p) => p[0])
                            .join("")}
                        </span>
                        <div className="flex-1">
                          <p className="text-sm text-white">{c.name}</p>
                          <p className="text-[11px] text-slate-500">{c.orders} ordini</p>
                        </div>
                        <p className="text-sm font-medium text-slate-300">€ {c.spent}</p>
                      </li>
                    ))}
                  </ul>
                </GlassCard>

                <motion.div
                  initial={{ opacity: 0, y: 20, rotate: -4 }}
                  whileInView={{ opacity: 1, y: 0, rotate: -4 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: 0.4 }}
                  className="absolute -bottom-16 right-2 md:-right-8 w-60"
                >
                  <CouponFlip />
                </motion.div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ---------------------------------------------------- COME FUNZIONA */}
        <section className="relative border-t border-white/5 py-24 md:py-32">
          <div className="mx-auto max-w-6xl px-6">
            <SectionHeader
              eyebrow="Come funziona"
              title="Operativo in quattro passaggi."
              subtitle="Nessuna configurazione complicata: PizzaTrack si adatta al modo in cui lavora già la tua pizzeria."
            />
            <div className="relative mt-16 grid gap-4 md:grid-cols-4">
              <div className="pointer-events-none absolute left-0 right-0 top-[38px] hidden h-px bg-linear-to-r from-transparent via-sky-400/30 to-transparent md:block" />
              {steps.map((s, i) => (
                <Reveal key={s.title} delay={i * 0.1}>
                  <TiltCard className="h-full" max={8}>
                  <div className="relative h-full rounded-2xl border border-white/10 bg-[#070a12] p-6">
                    <div className="flex items-center justify-between">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-sky-400/10 text-sky-300 ring-1 ring-inset ring-sky-400/20">
                        <s.icon size={18} />
                      </span>
                      <span className="text-3xl font-semibold text-white/10">0{i + 1}</span>
                    </div>
                    <h3 className="mt-6 font-semibold text-white">{s.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">{s.text}</p>
                  </div>
                  </TiltCard>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ------------------------------------------------------------ DEMO */}
        <section id="demo" className="relative border-t border-white/5 py-24 md:py-32 scroll-mt-20">
          <div className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-sky-500/10 blur-[140px]" />
          <div className="relative mx-auto max-w-5xl px-6">
            <SectionHeader
              eyebrow="Demo"
              title="Guardalo in azione."
              subtitle="Quattro minuti per seguire un venerdì sera di lavoro con PizzaTrack: ordini, cucina, consegne, rider e chiusura della cassa."
            />
            <Reveal delay={0.1} className="mt-14">
              <div className="relative rounded-3xl border border-white/10 bg-white/[0.02] p-2 md:p-3">
                <div className="relative aspect-video overflow-hidden rounded-2xl bg-[#080c17]">
                  {DEMO_VIDEO_URL ? (
                    /\.(mp4|webm|mov)$/i.test(DEMO_VIDEO_URL) ? (
                      <DemoVideo src={DEMO_VIDEO_URL} poster={DEMO_VIDEO_POSTER} />
                    ) : (
                      <iframe
                        src={DEMO_VIDEO_URL}
                        title="Video dimostrativo PizzaTrack"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="h-full w-full"
                      />
                    )
                  ) : (
                    <>
                      <div
                        className="absolute inset-0 opacity-40"
                        style={{
                          backgroundImage:
                            "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
                          backgroundSize: "40px 40px",
                        }}
                      />
                      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                        <div className="relative">
                          <span className="absolute inset-0 animate-ping rounded-full bg-sky-400/20" />
                          <div className="relative flex h-20 w-20 md:h-24 md:w-24 items-center justify-center rounded-full border border-white/20 bg-white/10 backdrop-blur">
                            <Play size={30} className="ml-1 fill-white text-white" />
                          </div>
                        </div>
                        <p className="mt-6 text-lg font-medium text-white">Video dimostrativo in arrivo</p>
                        <p className="mt-1 text-sm text-slate-500">Stiamo preparando un tour completo del gestionale.</p>
                      </div>
                    </>
                  )}
                </div>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ------------------------------------------------------------- CTA */}
        <section className="relative border-t border-white/5 py-24 md:py-32">
          <div className="mx-auto max-w-5xl px-6">
            <Reveal>
              <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-linear-to-br from-sky-500/20 via-[#0a1020] to-indigo-500/20 px-8 py-16 md:px-16 md:py-20 text-center">
                <div className="pointer-events-none absolute -top-24 left-1/2 h-60 w-[600px] -translate-x-1/2 rounded-full bg-sky-400/30 blur-[100px]" />
                <img src={logo} alt="" className="relative mx-auto h-16 w-16 rounded-2xl shadow-lg shadow-sky-500/30" />
                <h2 className="relative mt-8 text-3xl md:text-5xl font-semibold tracking-tight text-white">
                  Porta la tua pizzeria nel tempo reale.
                </h2>
                <p className="relative mx-auto mt-5 max-w-xl text-slate-300">
                  Vuoi sapere se PizzaTrack è adatto alla tua attività? Scrivimi e ti mostro come funziona.
                </p>
                <div className="relative mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-slate-900 transition hover:bg-slate-200"
                  >
                    <MessageCircle size={16} />
                    Richiedi informazioni
                  </a>
                  <a
                    href="#demo"
                    className="inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
                  >
                    <Play size={16} />
                    Guarda la demo
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </section>
      </div>
    </MotionConfig>
  );
}
