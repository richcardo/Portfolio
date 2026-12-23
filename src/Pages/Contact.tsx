import emailjs from "emailjs-com";
import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CircleAlert, CircleCheck, Loader2, Mail, MessageCircle, Phone, Send } from "lucide-react";
import { FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";
import { GlassCard, GradientText, PageHero, Reveal } from "../Components/ui";
import { contacts } from "../data/portfolio";

type Status = "idle" | "sending" | "success" | "error";

const emptyForm = { name: "", email: "", message: "" };

const channels = [
  {
    icon: Mail,
    label: "Email",
    value: contacts.email,
    href: `mailto:${contacts.email}`,
  },
  {
    icon: Phone,
    label: "Telefono",
    value: contacts.phone,
    href: contacts.phoneHref,
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: "Scrivimi su WhatsApp",
    href: contacts.whatsapp,
    external: true,
  },
];

const socials = [
  { href: contacts.github, label: "GitHub", icon: FaGithub },
  { href: contacts.linkedin, label: "LinkedIn", icon: FaLinkedin },
  { href: contacts.instagram, label: "Instagram", icon: FaInstagram },
];

const inputCls =
  "w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none transition focus:border-sky-400/50 focus:bg-white/[0.05] focus:ring-4 focus:ring-sky-400/10";

function Contact() {
  const [form, setForm] = useState(emptyForm);
  const [status, setStatus] = useState<Status>("idle");

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");

    // Destinatario e indirizzo di risposta si impostano nel template su EmailJS, non qui.
    // EmailJS usa to_email solo se il campo "To Email" del template contiene {{to_email}},
    // e reply_to (l'indirizzo di chi compila il form) solo se "Reply To" contiene {{reply_to}}.
    const params = { ...form, to_email: contacts.email, reply_to: form.email };

    emailjs.send("service_0oda5oj", "template_q3c7svp", params, "NhDMx_jwolRkZa2Uo").then(
      () => {
        setStatus("success");
        setForm(emptyForm);
      },
      () => setStatus("error"),
    );
  };

  return (
    <>
      <PageHero
        eyebrow="Contatti"
        title={
          <>
            Parliamo del tuo <GradientText>progetto.</GradientText>
          </>
        }
        subtitle="Hai un'idea, un gestionale da realizzare o un sito da rinnovare? Lavoro a Cagliari, in Sardegna. Scrivimi: ti rispondo il prima possibile."
      />

      <section id="contact" className="relative pb-24 md:pb-32">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-6 lg:grid-cols-[1fr_1.4fr]">
          {/* Canali */}
          <div className="flex flex-col gap-4">
            {channels.map((c, i) => (
              <Reveal key={c.label} delay={i * 0.08}>
                <a
                  href={c.href}
                  target={c.external ? "_blank" : undefined}
                  rel={c.external ? "noreferrer" : undefined}
                  className="group flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.02] p-5 transition hover:border-sky-400/30 hover:bg-white/[0.04]"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-linear-to-b from-white/10 to-white/[0.02] text-sky-300">
                    <c.icon size={19} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs text-slate-500">{c.label}</p>
                    <p className="truncate text-sm font-medium text-white">{c.value}</p>
                  </div>
                  <ArrowUpRight
                    size={17}
                    className="text-slate-500 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-sky-300"
                  />
                </a>
              </Reveal>
            ))}

            <Reveal delay={0.24}>
              <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5">
                <p className="text-xs text-slate-500">Seguimi sui social</p>
                <div className="mt-3 flex gap-3">
                  {socials.map((s) => (
                    <a
                      key={s.label}
                      href={s.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={s.label}
                      className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.03] text-lg text-slate-300 transition hover:border-sky-400/40 hover:text-white"
                    >
                      <s.icon />
                    </a>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          {/* Form */}
          <Reveal delay={0.1}>
            <GlassCard className="p-6 md:p-8">
              <h2 className="text-xl font-semibold text-white">Inviami un messaggio</h2>
              <p className="mt-1 text-sm text-slate-500">Compila il modulo e ti ricontatterò via email.</p>

              <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-2 block text-xs font-medium text-slate-400">Nome</span>
                    <input
                      type="text"
                      name="name"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Mario Rossi"
                      className={inputCls}
                    />
                  </label>
                  <label className="block">
                    <span className="mb-2 block text-xs font-medium text-slate-400">Email</span>
                    <input
                      type="email"
                      name="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="mario@email.it"
                      className={inputCls}
                    />
                  </label>
                </div>
                <label className="block">
                  <span className="mb-2 block text-xs font-medium text-slate-400">Messaggio</span>
                  <textarea
                    name="message"
                    required
                    rows={6}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Raccontami il tuo progetto..."
                    className={`${inputCls} resize-none`}
                  />
                </label>

                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white py-3.5 text-sm font-semibold text-slate-900 transition hover:bg-slate-200 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {status === "sending" ? (
                    <>
                      <Loader2 size={16} className="animate-spin" /> Invio in corso...
                    </>
                  ) : (
                    <>
                      <Send size={16} /> Invia messaggio
                    </>
                  )}
                </button>

                <AnimatePresence mode="wait">
                  {status === "success" && (
                    <motion.p
                      key="success"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      role="status"
                      className="flex items-center gap-2 rounded-xl border border-emerald-400/20 bg-emerald-400/10 px-4 py-3 text-sm text-emerald-300"
                    >
                      <CircleCheck size={16} /> Messaggio inviato! Ti risponderò al più presto.
                    </motion.p>
                  )}
                  {status === "error" && (
                    <motion.p
                      key="error"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      role="alert"
                      className="flex items-center gap-2 rounded-xl border border-red-400/20 bg-red-400/10 px-4 py-3 text-sm text-red-300"
                    >
                      <CircleAlert size={16} /> Errore nell'invio. Riprova o scrivimi direttamente via email.
                    </motion.p>
                  )}
                </AnimatePresence>
              </form>
            </GlassCard>
          </Reveal>
        </div>
      </section>
    </>
  );
}

export default Contact;
