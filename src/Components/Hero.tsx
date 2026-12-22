import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowRight, MessageCircle } from "lucide-react";
import { contacts } from "../data/portfolio";
import { GlassCard, GradientText, GridBackground } from "./ui";

/** Finto editor di codice mostrato a destra dell'hero. */
export function CodeWindow() {
  const k = "text-violet-300"; // keyword
  const p = "text-sky-300"; // property
  const s = "text-emerald-300"; // string
  const c = "text-slate-500"; // punctuation

  return (
    <GlassCard className="overflow-hidden">
      <div className="flex items-center gap-2 border-b border-white/10 bg-white/[0.02] px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber-400/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/70" />
        <span className="ml-3 text-[11px] text-slate-500">developer.ts</span>
      </div>
      <pre className="overflow-x-auto p-5 text-[13px] leading-7 font-mono text-slate-300">
        <code>
          <span className={k}>const</span> developer <span className={c}>=</span> {"{"}
          {"\n"}  <span className={p}>name</span>
          <span className={c}>:</span> <span className={s}>"Riccardo Cardia"</span>
          <span className={c}>,</span>
          {"\n"}  <span className={p}>role</span>
          <span className={c}>:</span> <span className={s}>"Full Stack Web Developer"</span>
          <span className={c}>,</span>
          {"\n"}  <span className={p}>frontend</span>
          <span className={c}>:</span> [<span className={s}>"React"</span>
          <span className={c}>,</span> <span className={s}>"Tailwind"</span>
          <span className={c}>,</span> <span className={s}>"Bootstrap"</span>]
          <span className={c}>,</span>
          {"\n"}  <span className={p}>backend</span>
          <span className={c}>:</span> [<span className={s}>"Laravel"</span>
          <span className={c}>,</span> <span className={s}>"PHP"</span>
          <span className={c}>,</span> <span className={s}>"Node.js"</span>]
          <span className={c}>,</span>
          {"\n"}  <span className={p}>focus</span>
          <span className={c}>:</span> <span className={s}>"web app & API scalabili"</span>
          <span className={c}>,</span>
          {"\n"}{"}"}
          <span className={c}>;</span>
          {"\n\n"}
          <span className={k}>export default</span> developer
          <span className={c}>;</span>
          <motion.span
            animate={{ opacity: [1, 0, 1] }}
            transition={{ duration: 1.1, repeat: Infinity }}
            className="ml-0.5 inline-block h-4 w-2 translate-y-0.5 bg-sky-400"
          />
        </code>
      </pre>
    </GlassCard>
  );
}

function Hero() {
  return (
    <section className="relative">
      <GridBackground />
      <div className="pointer-events-none absolute left-1/2 top-[-220px] h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-sky-500/20 blur-[140px]" />
      <div className="pointer-events-none absolute right-[-200px] top-[260px] h-[400px] w-[400px] rounded-full bg-indigo-500/15 blur-[120px]" />

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 items-center gap-14 px-6 pt-20 pb-24 md:pt-28 md:pb-32 lg:grid-cols-[1.1fr_1fr]">
        <div className="text-center lg:text-left">
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            viewport={{ once: true }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-4 py-1.5 text-sm text-slate-300 backdrop-blur"
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sky-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-sky-400" />
            </span>
            Full Stack Web Developer
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            viewport={{ once: true }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="mt-8 text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-semibold tracking-tight text-white leading-[1.05]"
          >
            Trasformo idee in <GradientText>web app moderne.</GradientText>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            viewport={{ once: true }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mx-auto lg:mx-0 mt-6 max-w-xl text-lg text-slate-400 leading-relaxed"
          >
            Sono <span className="font-medium text-white">Riccardo Cardia</span>, sviluppatore Full Stack a Cagliari,
            specializzato in React, Laravel, Tailwind CSS e Bootstrap per la creazione di web app moderne e API scalabili.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            viewport={{ once: true }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-10 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3"
          >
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
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.97 }}
          viewport={{ once: true }}
          whileInView={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, delay: 0.35, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="relative"
        >
          <div className="absolute inset-6 rounded-3xl bg-sky-500/20 blur-3xl" />
          <div className="relative">
            <CodeWindow />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default Hero;
