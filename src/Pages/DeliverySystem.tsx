import { useRef, useState } from "react";
import type { CSSProperties, PointerEvent } from "react";
import { motion, MotionConfig, useMotionValue, useSpring, useTransform } from "framer-motion";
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
import { whatsappLink } from "../data/portfolio";
import { usePrefersReducedMotion } from "../hooks/hydration";
import { useEntranceOnScroll } from "../hooks/useEntranceOnScroll";
import { useLanguage } from "../i18n/useLanguage";
import logo from "../assets/projects/pizzatrack-logo.webp";

/**
 * Video dimostrativo.
 * - File locale (dentro /public, .mp4/.webm/.mov) → viene mostrato con <video>
 * - YouTube/Vimeo → usa l'URL di embed (es. "https://www.youtube.com/embed/ID")
 * Se è null viene mostrato il segnaposto "in arrivo".
 */
const DEMO_VIDEO_URL: string | null = "/pizzatrack-demo.mp4";
/** Fotogramma mostrato prima della riproduzione (solo per video locali). */
const DEMO_VIDEO_POSTER = "/pizzatrack-demo-poster.jpg";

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
  {
    id: 1041,
    address: "Corso Vittorio 8",
    rider: "Giulia",
    status: "consegnata",
    payment: "contanti",
    amount: "18,00",
  },
  { id: 1040, address: "Via Dante 45", rider: "Luca", status: "consegnata", payment: "pos", amount: "24,00" },
  {
    id: 1039,
    address: "Piazza Garibaldi 3",
    rider: "Marco",
    status: "preparazione",
    payment: "da-pagare",
    amount: "41,00",
  },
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

/**
 * Importi e testi dei dati demo nella lingua della pagina.
 * Gli importi sono scritti all'italiana: `euro("32,50")` dà "€ 32,50" in italiano e "€32.50" in inglese.
 */
function useDemoTexts() {
  const { t } = useLanguage();
  return {
    t,
    euro: (amount: string) => t(`€ ${amount}`, `€${amount.replace(",", ".")}`),
    deliveryCount: (count: number) => t(`${count} consegne`, `${count} deliveries`),
  };
}

/* -------------------------------------------------------------------------- */
/*                               Componenti di base                           */
/* -------------------------------------------------------------------------- */

function StatusPill({ status }: { status: DeliveryStatus }) {
  const { t } = useLanguage();
  const map = {
    preparazione: {
      label: t("In preparazione", "Being prepared"),
      cls: "bg-amber-400/10 text-amber-300 ring-amber-400/20",
    },
    "in-consegna": { label: t("In consegna", "Out for delivery"), cls: "bg-sky-400/10 text-sky-300 ring-sky-400/20" },
    consegnata: { label: t("Consegnata", "Delivered"), cls: "bg-emerald-400/10 text-emerald-300 ring-emerald-400/20" },
  }[status];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium ring-1 ring-inset ${map.cls}`}
    >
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

const NO_HEIGHT = { height: "0%" };
const NO_WIDTH = { width: "0%" };

/** Barra di un grafico che cresce fino a `size` (es. "80%") quando entra nello schermo. */
function GrowingBar({
  dimension,
  size,
  duration,
  delay,
  color,
  className,
}: {
  dimension: "height" | "width";
  size: string;
  /** Durata e ritardo in secondi */
  duration: number;
  delay: number;
  color?: string;
  className: string;
}) {
  const ref = useEntranceOnScroll<HTMLDivElement>({
    hidden: dimension === "height" ? NO_HEIGHT : NO_WIDTH,
    duration,
    delay,
  });
  return <div ref={ref} className={className} style={{ [dimension]: size, backgroundColor: color }} />;
}

function PaymentPill({ payment }: { payment: Payment }) {
  const { t } = useLanguage();
  if (payment === "pos")
    return (
      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-violet-300">
        <CreditCard size={13} /> {t("POS", "Card")}
      </span>
    );
  if (payment === "contanti")
    return (
      <span className="inline-flex items-center gap-1 text-[11px] font-medium text-emerald-300">
        <Banknote size={13} /> {t("Contanti", "Cash")}
      </span>
    );
  return (
    <span className="inline-flex items-center gap-1 text-[11px] font-medium text-slate-500">
      <Clock size={13} /> {t("Da pagare", "Unpaid")}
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
  const { t } = useLanguage();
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
        {depth && (
          <span className="absolute left-1/2 top-full h-2 w-10 -translate-x-1/2 -translate-y-1/2 rounded-full bg-black/70 blur-[4px]" />
        )}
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
            <span
              className="absolute inset-0 -m-2 animate-ping rounded-full opacity-30"
              style={{ backgroundColor: r.color }}
            />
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
          LIVE · {t("3 rider attivi", "3 active riders")}
        </div>
      )}
    </div>
  );
}

/** Mappa live su un piano 3D inclinato che ruota leggermente seguendo il mouse. */
function LiveMap3D() {
  const { t } = useLanguage();
  const reduce = usePrefersReducedMotion();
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
        LIVE · {t("3 rider attivi", "3 active riders")}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                                  Video demo                                */
/* -------------------------------------------------------------------------- */

/** Video locale con pulsante play in sovrimpressione; dopo il primo avvio usa i controlli nativi. */
function DemoVideo({ src, poster }: { src: string; poster: string }) {
  const { t } = useLanguage();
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
        {t("Il tuo browser non supporta la riproduzione del video.", "Your browser does not support video playback.")}
      </video>
      {!started && (
        <button
          type="button"
          onClick={start}
          aria-label={t("Riproduci il video dimostrativo", "Play the demo video")}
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
            <span className="text-xs font-medium text-white md:text-base">
              {t("Guarda la demo · 4:03", "Watch the demo · 4:03")}
            </span>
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
  const { t } = useLanguage();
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
      aria-label={t("Gira il coupon per vedere i dettagli", "Flip the coupon to see the details")}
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
          <p className="text-[11px] font-medium uppercase tracking-wider text-white/80">
            {t("Coupon fedeltà", "Loyalty coupon")}
          </p>
          <p className="mt-1 text-3xl font-bold">-10%</p>
          <p className="text-xs text-white/90">{t("sul prossimo ordine", "off your next order")}</p>
          <div className="mt-4 flex items-center justify-between border-t border-dashed border-white/40 pt-3">
            <span className="font-mono text-sm font-semibold tracking-widest">FEDELE10</span>
            <span className="text-[10px] text-white/80">{t("per Francesca R.", "for Francesca R.")}</span>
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
              [t("Cliente", "Customer"), "Francesca R."],
              [t("Ordini", "Orders"), "28"],
              [t("Sconto", "Discount"), "10%"],
              [t("Valido fino al", "Valid until"), t("31/01", "31 Jan")],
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
  const { t, euro } = useDemoTexts();
  const kpis = [
    { label: t("Consegne oggi", "Deliveries today"), value: "34", trend: "+12%" },
    { label: t("Incasso serata", "Tonight's takings"), value: euro("974"), trend: "+8%" },
    { label: t("Rider attivi", "Active riders"), value: "3", trend: "live" },
    { label: t("Tempo medio", "Average time"), value: "21 min", trend: "-3 min" },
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
              <p className="text-xs font-medium text-white">{t("Consegne di stasera", "Tonight's deliveries")}</p>
              <span className="text-[10px] text-slate-500">{t("Aggiornato ora", "Updated just now")}</span>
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
                  <p className="w-14 text-right text-xs font-semibold text-white">{euro(d.amount)}</p>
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
  const { t, euro, deliveryCount } = useDemoTexts();
  const features = [
    {
      icon: Receipt,
      title: t("Gestione consegne", "Delivery management"),
      text: t(
        "Crea gli ordini e assegnali ai rider in pochi tocchi. Ogni consegna ha il suo stato: in preparazione, in consegna, consegnata.",
        "Create orders and assign them to riders in a few taps. Every delivery has its own status: being prepared, out for delivery, delivered.",
      ),
      className: "md:col-span-2",
    },
    {
      icon: CreditCard,
      title: t("Pagamenti tracciati", "Tracked payments"),
      text: t(
        "Sai sempre se una consegna è stata pagata, a che ora e se con POS o in contanti.",
        "You always know whether a delivery has been paid for, at what time, and whether by card or in cash.",
      ),
      className: "",
    },
    {
      icon: Navigation,
      title: t("Mappa live dei rider", "Live rider map"),
      text: t(
        "La posizione di ogni rider in tempo reale, direttamente dal bancone.",
        "The position of every rider in real time, right from the counter.",
      ),
      className: "",
    },
    {
      icon: Calculator,
      title: t("Cassa automatica per rider", "Automatic totals for each rider"),
      text: t(
        "Il gestionale calcola l'incassato di ogni rider, separando contanti e POS. A fine serata niente più conti a mano sulle comande.",
        "The software adds up what each rider has collected, keeping cash and card payments separate. No more working out totals by hand from order slips at the end of the night.",
      ),
      className: "md:col-span-2",
    },
    {
      icon: ChartColumnBig,
      title: t("Statistiche rider e consegne", "Rider and delivery statistics"),
      text: t(
        "Consegne effettuate, chilometri percorsi, incassi e tempi medi per ogni rider e per ogni serata.",
        "Deliveries made, kilometers traveled, takings and average times for every rider and every night.",
      ),
      className: "",
    },
    {
      icon: Ticket,
      title: t("Clienti e coupon fedeltà", "Customers and loyalty coupons"),
      text: t(
        "Scopri chi sono i clienti più affezionati e premiali con coupon dedicati.",
        "Find out who your most loyal customers are and reward them with their own coupons.",
      ),
      className: "",
    },
    {
      icon: Clock,
      title: t("Carico per fascia oraria", "Workload by time slot"),
      text: t(
        "Visualizza i picchi della serata e organizza forno e rider di conseguenza.",
        "See the peaks of the night and organize the oven and the riders around them.",
      ),
      className: "",
    },
  ];

  const steps = [
    {
      icon: Users,
      title: t("Registra i rider", "Add your riders"),
      text: t(
        "Aggiungi la tua squadra una volta sola: ogni rider ha il suo profilo e il suo storico.",
        "Add your team just once: every rider has their own profile and history.",
      ),
    },
    {
      icon: Receipt,
      title: t("Crea e assegna le consegne", "Create and assign deliveries"),
      text: t(
        "Inserisci l'ordine con indirizzo e importo e affidalo al rider disponibile.",
        "Enter the order with its address and amount and give it to the rider who is available.",
      ),
    },
    {
      icon: Navigation,
      title: t("Segui tutto in tempo reale", "Follow everything in real time"),
      text: t(
        "Stato della consegna, pagamento e posizione del rider, aggiornati al secondo.",
        "Delivery status, payment and rider position, updated to the second.",
      ),
    },
    {
      icon: CircleCheck,
      title: t("Chiudi la serata", "Close the night"),
      text: t(
        "Il riepilogo per rider è già pronto: contanti, POS e totale, senza errori.",
        "The summary for each rider is already there: cash, card and total, without mistakes.",
      ),
    },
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
            <div className="enter-up [--enter-distance:16px] [animation-duration:0.6s] inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/[0.04] py-1.5 pl-1.5 pr-4 text-sm text-slate-300 backdrop-blur">
              <img
                src={logo}
                alt={t("Logo PizzaTrack", "PizzaTrack logo")}
                className="h-7 w-7 rounded-full object-cover"
              />
              {t("Il gestionale per pizzerie con consegna a domicilio", "Software for pizzerias that deliver")}
            </div>

            <h1 className="enter-up [animation-delay:0.1s] mx-auto mt-8 max-w-4xl text-4xl sm:text-5xl md:text-7xl font-semibold tracking-tight text-white leading-[1.05]">
              {t("Ogni consegna,", "Every delivery,")}{" "}
              <span className="bg-linear-to-r from-sky-300 via-sky-400 to-indigo-400 bg-clip-text text-transparent">
                {t("sotto controllo.", "under control.")}
              </span>
            </h1>

            <p className="enter-up [animation-delay:0.2s] mx-auto mt-6 max-w-2xl text-lg md:text-xl text-slate-400 leading-relaxed">
              <span className="text-white font-medium">PizzaTrack</span>{" "}
              {t(
                "traccia le consegne della tua pizzeria in tempo reale: assegni gli ordini ai rider, segui ogni spostamento sulla mappa e a fine serata la cassa è già fatta.",
                "tracks your pizzeria's deliveries in real time: assign orders to riders, follow every move on the map, and at the end of the night the till is already done.",
              )}
            </p>

            <div className="enter-up [animation-delay:0.3s] mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
              <a
                href="#demo"
                className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-200"
              >
                <Play size={16} className="fill-slate-900" />
                {t("Guarda la demo", "Watch the demo")}
              </a>
              <a
                href="#funzionalita"
                className="group inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/[0.08]"
              >
                {t("Scopri le funzionalità", "See the features")}
                <ArrowRight size={16} className="transition group-hover:translate-x-0.5" />
              </a>
            </div>

            <ul className="enter-up [--enter-distance:0px] [animation-delay:0.45s] mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-slate-500">
              {[
                t("Tracciamento in tempo reale", "Real-time tracking"),
                t("POS e contanti", "Card and cash"),
                t("Report automatici", "Automatic reports"),
              ].map((item) => (
                <li key={item} className="inline-flex items-center gap-2">
                  <CircleCheck size={15} className="text-sky-400" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="enter-up [--enter-distance:60px] [--enter-scale:0.97] [animation-duration:1s] [animation-delay:0.4s] relative mx-auto max-w-5xl px-4 md:px-6 pb-24">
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
                      <span className="block text-xs font-medium text-white">
                        {t("Consegna #1041 consegnata", "Delivery #1041 delivered")}
                      </span>
                      <span className="block text-[11px] text-slate-400">
                        Giulia · {t("contanti", "cash")} {euro("18,00")}
                      </span>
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
                      <span className="block text-xs font-medium text-white">
                        {t("Marco è in consegna", "Marco is out for delivery")}
                      </span>
                      <span className="block text-[11px] text-slate-400">
                        {t("Via Roma 12 · arrivo tra 4 min", "Via Roma 12 · arriving in 4 min")}
                      </span>
                    </span>
                  </motion.div>
                </Layer>
              </TiltCard>
            </ScrollPerspective>
          </div>
        </section>

        {/* --------------------------------------------------------- PROBLEMA */}
        <section className="relative border-t border-white/5 py-24 md:py-32">
          <div className="mx-auto max-w-6xl px-6">
            <SectionHeader
              eyebrow={t("Il problema", "The problem")}
              title={
                <>
                  {t("La serata non dovrebbe finire", "The night shouldn't end")}
                  <br className="hidden md:block" />{" "}
                  {t("con una calcolatrice in mano.", "with a calculator in your hand.")}
                </>
              }
              subtitle={t(
                "Comande di carta, rider che rientrano con contanti e scontrini POS mescolati, conti rifatti a mano alla cassa. PizzaTrack sostituisce tutto questo con un unico pannello di controllo.",
                "Paper order slips, riders coming back with cash and card receipts mixed together, totals worked out by hand at the till. PizzaTrack replaces all of this with a single dashboard.",
              )}
            />

            <div className="mt-16 grid md:grid-cols-2 gap-5">
              <Reveal>
                <GlassCard className="h-full p-8">
                  <p className="text-sm font-semibold uppercase tracking-wider text-slate-500">
                    {t("Senza PizzaTrack", "Without PizzaTrack")}
                  </p>
                  <ul className="mt-6 space-y-4">
                    {[
                      t(
                        "Conti a mano rider per rider a fine serata",
                        "Totals worked out by hand, rider by rider, at the end of the night",
                      ),
                      t("Errori tra pagamenti POS e contanti", "Mix-ups between card and cash payments"),
                      t("Nessuna idea di dove siano i rider", "No idea where the riders are"),
                      t(
                        "Ordini pagati e non pagati da ricostruire sulle comande",
                        "Paid and unpaid orders to piece together from order slips",
                      ),
                      t("Nessun dato su clienti e orari di punta", "No data on customers and peak hours"),
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-3 text-slate-400">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-red-500/10 text-red-400">
                          <X size={12} strokeWidth={3} />
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </GlassCard>
              </Reveal>
              <Reveal delay={0.1}>
                <GlassCard className="h-full p-8 border-sky-400/20 bg-linear-to-b from-sky-500/[0.08] to-transparent">
                  <p className="text-sm font-semibold uppercase tracking-wider text-sky-400">
                    {t("Con PizzaTrack", "With PizzaTrack")}
                  </p>
                  <ul className="mt-6 space-y-4">
                    {[
                      t(
                        "Riepilogo per rider calcolato in automatico",
                        "Summary for each rider calculated automatically",
                      ),
                      t("Ogni pagamento registrato con metodo e orario", "Every payment recorded with method and time"),
                      t("Posizione dei rider in tempo reale sulla mappa", "Rider positions on the map in real time"),
                      t("Stato di ogni consegna sempre aggiornato", "Status of every delivery always up to date"),
                      t(
                        "Statistiche su clienti, rider e fasce orarie",
                        "Statistics on customers, riders and time slots",
                      ),
                    ].map((item) => (
                      <li key={item} className="flex items-start gap-3 text-slate-200">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-sky-400/15 text-sky-300">
                          <CircleCheck size={12} strokeWidth={3} />
                        </span>
                        {item}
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
              eyebrow={t("Funzionalità", "Features")}
              title={t("Tutto quello che serve per gestire le consegne.", "Everything you need to manage deliveries.")}
              subtitle={t(
                "Dal momento in cui l'ordine esce dal forno fino all'ultimo euro in cassa, PizzaTrack tiene traccia di ogni passaggio.",
                "From the moment the order leaves the oven to the last euro in the till, PizzaTrack keeps track of every step.",
              )}
            />

            <div className="mt-16 grid md:grid-cols-3 gap-4">
              {features.map((f, i) => (
                <Reveal key={i} delay={(i % 3) * 0.08} className={f.className}>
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
                eyebrow={t("Tracciamento live", "Live tracking")}
                title={t("Sai sempre dove sono i tuoi rider.", "Always know where your riders are.")}
                subtitle={t(
                  "Ogni rider appare sulla mappa con la sua posizione in tempo reale. Quando un cliente chiama per chiedere dov'è la sua pizza, hai la risposta sotto gli occhi.",
                  "Every rider appears on the map with their position in real time. When a customer calls to ask where their pizza is, the answer is right in front of you.",
                )}
              />
              <Reveal delay={0.1}>
                <ul className="mt-8 space-y-4">
                  {[
                    {
                      icon: Navigation,
                      text: t("Posizione aggiornata in tempo reale", "Position updated in real time"),
                    },
                    {
                      icon: Bike,
                      text: t(
                        "Stato di ogni consegna: in preparazione, in consegna, consegnata",
                        "Status of every delivery: being prepared, out for delivery, delivered",
                      ),
                    },
                    {
                      icon: CircleCheck,
                      text: t(
                        "Conferma di consegna e pagamento con orario",
                        "Delivery and payment confirmed with the time",
                      ),
                    },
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
                      <p className="text-sm font-medium text-white">{t("Chiusura serata", "End of the night")}</p>
                      <p className="text-[11px] text-slate-500">
                        {t("Calcolata automaticamente · 23:47", "Calculated automatically · 23:47")}
                      </p>
                    </div>
                    <span className="rounded-full bg-emerald-400/10 px-3 py-1 text-[11px] font-medium text-emerald-300 ring-1 ring-inset ring-emerald-400/20">
                      {t("Quadrata", "Balanced")}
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
                          <span className="text-xs text-slate-500">{deliveryCount(s.deliveries)}</span>
                        </div>
                        <dl className="mt-3 grid grid-cols-3 gap-2 text-[13px] min-[360px]:text-sm">
                          <div className="rounded-lg bg-white/[0.03] px-2 py-2 min-[360px]:px-2.5">
                            <dt className="text-[10px] uppercase tracking-wider text-slate-500">
                              {t("Contanti", "Cash")}
                            </dt>
                            <dd className="mt-0.5 whitespace-nowrap text-emerald-300">{euro(s.cash)}</dd>
                          </div>
                          <div className="rounded-lg bg-white/[0.03] px-2 py-2 min-[360px]:px-2.5">
                            <dt className="text-[10px] uppercase tracking-wider text-slate-500">{t("POS", "Card")}</dt>
                            <dd className="mt-0.5 whitespace-nowrap text-violet-300">{euro(s.pos)}</dd>
                          </div>
                          <div className="rounded-lg bg-white/[0.06] px-2 py-2 min-[360px]:px-2.5">
                            <dt className="text-[10px] uppercase tracking-wider text-slate-500">
                              {t("Totale", "Total")}
                            </dt>
                            <dd className="mt-0.5 whitespace-nowrap font-semibold text-white">{euro(s.total)}</dd>
                          </div>
                        </dl>
                      </li>
                    ))}
                    <li className="bg-white/[0.03] px-5 py-4">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <p className="font-medium text-white">{t("Totale serata", "Total for the night")}</p>
                          <p className="text-xs text-slate-500">{deliveryCount(34)}</p>
                        </div>
                        <span className="whitespace-nowrap text-lg font-semibold text-white">{euro("974,00")}</span>
                      </div>
                      <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs">
                        <span className="whitespace-nowrap text-emerald-300">
                          {t("Contanti", "Cash")} {euro("453,50")}
                        </span>
                        <span className="whitespace-nowrap text-violet-300">
                          {t("POS", "Card")} {euro("520,50")}
                        </span>
                      </div>
                    </li>
                  </ul>

                  {/* Da tablet in su: tabella completa */}
                  <div className="hidden overflow-x-auto sm:block">
                    <table className="w-full whitespace-nowrap text-sm">
                      <thead>
                        <tr className="text-left text-[11px] uppercase tracking-wider text-slate-500">
                          <th className="px-5 py-3 font-medium">Rider</th>
                          <th className="px-3 py-3 font-medium text-right">{t("Consegne", "Deliveries")}</th>
                          <th className="px-3 py-3 font-medium text-right">{t("Contanti", "Cash")}</th>
                          <th className="px-3 py-3 font-medium text-right">{t("POS", "Card")}</th>
                          <th className="px-5 py-3 font-medium text-right">{t("Totale", "Total")}</th>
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
                            <td className="px-3 py-3.5 text-right text-emerald-300">{euro(s.cash)}</td>
                            <td className="px-3 py-3.5 text-right text-violet-300">{euro(s.pos)}</td>
                            <td className="px-5 py-3.5 text-right font-semibold text-white">{euro(s.total)}</td>
                          </tr>
                        ))}
                      </tbody>
                      <tfoot>
                        <tr className="border-t border-white/10 bg-white/[0.03]">
                          <td className="px-5 py-4 font-medium text-white">{t("Totale", "Total")}</td>
                          <td className="px-3 py-4 text-right text-slate-300">34</td>
                          <td className="px-3 py-4 text-right font-medium text-emerald-300">{euro("453,50")}</td>
                          <td className="px-3 py-4 text-right font-medium text-violet-300">{euro("520,50")}</td>
                          <td className="px-5 py-4 text-right text-base font-semibold text-white">{euro("974,00")}</td>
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
                eyebrow={t("Cassa automatica", "Automatic till")}
                title={t("La cassa si chiude da sola.", "The till closes itself.")}
                subtitle={t(
                  "Ogni pagamento viene registrato al momento della consegna. PizzaTrack calcola l'incassato di ogni rider, separando contanti e POS: il cassiere sa subito quanto deve versare ciascuno, senza ricontare le comande.",
                  "Every payment is recorded at the moment of delivery. PizzaTrack adds up what each rider has collected, keeping cash and card separate: the cashier knows right away how much each one has to hand in, without going through the order slips again.",
                )}
              />
              <Reveal delay={0.1}>
                <div className="mt-8 grid grid-cols-2 gap-4">
                  <div className="rounded-xl border border-white/10 bg-white/[0.02] p-5">
                    <Banknote className="text-emerald-300" size={20} />
                    <p className="mt-3 text-sm font-medium text-white">{t("Contanti da versare", "Cash to hand in")}</p>
                    <p className="mt-1 text-xs text-slate-500">
                      {t("Calcolati per ogni rider", "Calculated for each rider")}
                    </p>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-white/[0.02] p-5">
                    <CreditCard className="text-violet-300" size={20} />
                    <p className="mt-3 text-sm font-medium text-white">{t("Incassi POS", "Card payments")}</p>
                    <p className="mt-1 text-xs text-slate-500">
                      {t("Separati e verificabili", "Separate and easy to check")}
                    </p>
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
              eyebrow={t("Statistiche", "Statistics")}
              title={t(
                "Decisioni basate sui dati, non sulle sensazioni.",
                "Decisions based on data, not on gut feeling.",
              )}
              subtitle={t(
                "Statistiche sui rider, sulle consegne e sui clienti, per capire come lavora davvero la tua pizzeria.",
                "Statistics on riders, deliveries and customers, to understand how your pizzeria really works.",
              )}
            />

            <div className="mt-16 grid grid-cols-1 gap-4 lg:grid-cols-5">
              {/* fasce orarie */}
              <Reveal className="lg:col-span-3">
                <GlassCard className="h-full p-6 md:p-8">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="flex items-center gap-2 text-sm font-medium text-white">
                        <Clock size={16} className="text-sky-300" />{" "}
                        {t("Carico per fascia oraria", "Workload by time slot")}
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        {t("Consegne medie del sabato sera", "Average deliveries on a Saturday night")}
                      </p>
                    </div>
                    <span className="rounded-full bg-orange-400/10 px-3 py-1 text-[11px] font-medium text-orange-300 ring-1 ring-inset ring-orange-400/20">
                      {t("Picco 20:30", "Peak 20:30")}
                    </span>
                  </div>
                  <div className="mt-8 flex h-56 items-end gap-2 md:gap-3">
                    {hourlyLoad.map((h, i) => {
                      const peak = h.value === maxLoad;
                      return (
                        <div key={h.slot} className="flex h-full flex-1 flex-col items-center justify-end gap-2">
                          <GrowingBar
                            dimension="height"
                            size={`${(h.value / maxLoad) * 100}%`}
                            duration={0.8}
                            delay={i * 0.05}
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
                    <Bike size={16} className="text-sky-300" /> {t("Rendimento rider", "Rider performance")}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">{t("Ultimi 30 giorni", "Last 30 days")}</p>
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
                            {deliveryCount(r.deliveries)} · {r.km} km
                          </span>
                        </div>
                        <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/5">
                          <GrowingBar
                            dimension="width"
                            size={`${r.pct}%`}
                            duration={1}
                            delay={0.2 + i * 0.1}
                            className="h-full rounded-full"
                            color={riders[i].color}
                          />
                        </div>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-8 grid grid-cols-2 gap-3">
                    <div className="rounded-xl bg-white/[0.03] p-4">
                      <p className="text-[11px] text-slate-500">{t("Consegne totali", "Total deliveries")}</p>
                      <p className="mt-1 text-xl font-semibold text-white">817</p>
                    </div>
                    <div className="rounded-xl bg-white/[0.03] p-4">
                      <p className="text-[11px] text-slate-500">{t("Km percorsi", "Km traveled")}</p>
                      <p className="mt-1 text-xl font-semibold text-white">{t("1.249", "1,249")}</p>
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
                eyebrow={t("Clienti fedeli", "Loyal customers")}
                title={t("Premia chi ti sceglie ogni settimana.", "Reward the people who choose you every week.")}
                subtitle={t(
                  "PizzaTrack tiene lo storico degli ordini di ogni cliente: scopri chi ordina più spesso, quanto spende e crea coupon dedicati ai clienti più affezionati per farli tornare ancora.",
                  "PizzaTrack keeps every customer's order history: find out who orders most often and how much they spend, and create coupons for your most loyal customers to bring them back again.",
                )}
              />
              <Reveal delay={0.1}>
                <ul className="mt-8 space-y-4">
                  {[
                    {
                      icon: TrendingUp,
                      text: t("Classifica dei clienti per ordini e spesa", "Customer ranking by orders and spending"),
                    },
                    {
                      icon: Gift,
                      text: t("Coupon fedeltà per i clienti migliori", "Loyalty coupons for your best customers"),
                    },
                    {
                      icon: Sparkles,
                      text: t("Più ordini ripetuti, più fatturato", "More repeat orders, more revenue"),
                    },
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
                    <Users size={16} className="text-orange-300" /> {t("Clienti più fedeli", "Most loyal customers")}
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
                          <p className="text-[11px] text-slate-500">
                            {c.orders} {t("ordini", "orders")}
                          </p>
                        </div>
                        <p className="text-sm font-medium text-slate-300">{euro(c.spent)}</p>
                      </li>
                    ))}
                  </ul>
                </GlassCard>

                <Reveal delay={0.4} className="absolute -bottom-16 right-2 w-60 -rotate-4 md:-right-8">
                  <CouponFlip />
                </Reveal>
              </div>
            </Reveal>
          </div>
        </section>

        {/* ---------------------------------------------------- COME FUNZIONA */}
        <section className="relative border-t border-white/5 py-24 md:py-32">
          <div className="mx-auto max-w-6xl px-6">
            <SectionHeader
              eyebrow={t("Come funziona", "How it works")}
              title={t("Operativo in quattro passaggi.", "Up and running in four steps.")}
              subtitle={t(
                "Nessuna configurazione complicata: PizzaTrack si adatta al modo in cui lavora già la tua pizzeria.",
                "No complicated setup: PizzaTrack adapts to the way your pizzeria already works.",
              )}
            />
            <div className="relative mt-16 grid gap-4 md:grid-cols-4">
              <div className="pointer-events-none absolute left-0 right-0 top-[38px] hidden h-px bg-linear-to-r from-transparent via-sky-400/30 to-transparent md:block" />
              {steps.map((s, i) => (
                <Reveal key={i} delay={i * 0.1}>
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
              title={t("Guardalo in azione.", "See it in action.")}
              subtitle={t(
                "Quattro minuti per seguire un venerdì sera di lavoro con PizzaTrack: ordini, cucina, consegne, rider e chiusura della cassa.",
                "Four minutes to follow a Friday night at work with PizzaTrack: orders, kitchen, deliveries, riders and closing the till. The video is in Italian.",
              )}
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
                        title={t("Video dimostrativo PizzaTrack", "PizzaTrack demo video")}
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
                        <p className="mt-6 text-lg font-medium text-white">
                          {t("Video dimostrativo in arrivo", "Demo video coming soon")}
                        </p>
                        <p className="mt-1 text-sm text-slate-500">
                          {t(
                            "Stiamo preparando un tour completo del gestionale.",
                            "We are preparing a full tour of the software.",
                          )}
                        </p>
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
                  {t("Porta la tua pizzeria nel tempo reale.", "Bring your pizzeria into real time.")}
                </h2>
                <p className="relative mx-auto mt-5 max-w-xl text-slate-300">
                  {t(
                    "Vuoi sapere se PizzaTrack è adatto alla tua attività? Scrivimi e ti mostro come funziona.",
                    "Want to know if PizzaTrack is right for your business? Write to me and I'll show you how it works.",
                  )}
                </p>
                <div className="relative mt-10 flex flex-col sm:flex-row items-center justify-center gap-3">
                  <a
                    href={whatsappLink(
                      t(
                        "Salve sono interessato a PizzaTrack e vorrei richiedere maggiori informazioni",
                        "Hi, I'm interested in PizzaTrack and I'd like more information",
                      ),
                    )}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-white px-7 py-3.5 text-sm font-semibold text-slate-900 transition hover:bg-slate-200"
                  >
                    <MessageCircle size={16} />
                    {t("Richiedi informazioni", "Ask for information")}
                  </a>
                  <a
                    href="#demo"
                    className="inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
                  >
                    <Play size={16} />
                    {t("Guarda la demo", "Watch the demo")}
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
