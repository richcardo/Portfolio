import { useRef, useState } from "react";
import type { CSSProperties, PointerEvent, ReactNode } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { usePrefersReducedMotion } from "../hooks/hydration";

const spring = { stiffness: 180, damping: 18, mass: 0.6 };

/**
 * Card che si inclina in 3D seguendo il mouse, con un riflesso di luce.
 * Solo con mouse: su touch e con "riduci movimento" resta ferma.
 */
export function TiltCard({
  children,
  className = "",
  max = 8,
  scale = 1.02,
  glare = true,
  radius = "rounded-2xl",
  perspective = 1000,
}: {
  children: ReactNode;
  className?: string;
  /** Inclinazione massima in gradi */
  max?: number;
  scale?: number;
  glare?: boolean;
  /** Classe del border-radius, usata per il riflesso */
  radius?: string;
  perspective?: number;
}) {
  const reduce = usePrefersReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);

  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const sx = useSpring(px, spring);
  const sy = useSpring(py, spring);

  const rotateX = useTransform(sy, [0, 1], [max, -max]);
  const rotateY = useTransform(sx, [0, 1], [-max, max]);
  const gx = useTransform(sx, (v) => `${v * 100}%`);
  const gy = useTransform(sy, (v) => `${v * 100}%`);
  const glareBg = useMotionTemplate`radial-gradient(circle at ${gx} ${gy}, rgba(255,255,255,0.13), transparent 55%)`;

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    px.set((e.clientX - r.left) / r.width);
    py.set((e.clientY - r.top) / r.height);
    if (!active) setActive(true);
  };

  const onLeave = () => {
    px.set(0.5);
    py.set(0.5);
    setActive(false);
  };

  return (
    <div className={className} style={{ perspective }}>
      <motion.div
        ref={ref}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        animate={{ scale: active ? scale : 1 }}
        transition={{ type: "spring", ...spring }}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        className={`relative h-full ${radius}`}
      >
        {children}
        {glare && (
          <motion.div
            aria-hidden
            className={`pointer-events-none absolute inset-0 ${radius} transition-opacity duration-300`}
            style={{ background: glareBg, opacity: active ? 1 : 0 }}
          />
        )}
      </motion.div>
    </div>
  );
}

/**
 * Contenitore che parte inclinato in prospettiva e si "raddrizza"
 * mentre la pagina scorre (effetto presentazione prodotto).
 */
export function ScrollPerspective({
  children,
  className = "",
  from = 20,
}: {
  children: ReactNode;
  className?: string;
  /** Inclinazione iniziale in gradi */
  from?: number;
}) {
  const reduce = usePrefersReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  const rotateX = useTransform(progress, [0, 1], [reduce ? 0 : from, 0]);
  const scale = useTransform(progress, [0, 1], [reduce ? 1 : 0.92, 1]);

  return (
    <div ref={ref} className={className} style={{ perspective: 1600 }}>
      <motion.div style={{ rotateX, scale, transformStyle: "preserve-3d", transformOrigin: "50% 0%" }}>
        {children}
      </motion.div>
    </div>
  );
}

/** Elemento sollevato in profondità (da usare dentro un contenitore 3D). */
export function Layer({
  z,
  children,
  className = "",
  style,
}: {
  z: number;
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <div className={className} style={{ transform: `translateZ(${z}px)`, transformStyle: "preserve-3d", ...style }}>
      {children}
    </div>
  );
}
