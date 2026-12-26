import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CircleAlert, CircleCheck, Loader2, Mail, MessageCircle, Phone, Send } from "lucide-react";
import { FaGithub, FaInstagram, FaLinkedin } from "react-icons/fa";
import { GlassCard, GradientText, PageHero, Reveal } from "../Components/ui";
import PageLink from "../Components/PageLink";
import { contacts } from "../data/portfolio";
import type { Translate } from "../i18n/language";
import { useLanguage } from "../i18n/useLanguage";
import { recordContact } from "../measurement";

type Status = "idle" | "sending" | "success" | "error";

const emptyForm = { name: "", email: "", phone: "", businessType: "", message: "" };

type ContactForm = typeof emptyForm;

/** `value` è il testo che arriva nell'email, sempre in italiano. `label` è quello mostrato a chi compila il form. */
const businessTypes = (t: Translate) => [
  {
    value: "Ristorante, pizzeria o pasticceria",
    label: t("Ristorante, pizzeria o pasticceria", "Restaurant, pizzeria or pastry shop"),
  },
  { value: "Negozio", label: t("Negozio", "Shop") },
  { value: "Studio professionale", label: t("Studio professionale", "Professional office") },
  { value: "Artigiano", label: t("Artigiano", "Artisan") },
  { value: "Altro", label: t("Altro", "Other") },
];

/**
 * Chiave di Web3Forms, il servizio che spedisce via email i messaggi del form.
 * È pubblica: permette solo di scrivere all'indirizzo per cui è stata creata, info@cardiariccardodev.app.
 * Per cambiare destinatario serve una nuova chiave: modificare contacts.email non basta.
 */
const WEB3FORMS_ACCESS_KEY = "018e6521-f3cb-4f47-93df-e5800df29f2f";

/** Invia il messaggio a Web3Forms, che usa il campo email come indirizzo di risposta. Genera un errore se l'invio non riesce. */
async function sendContactMessage(form: ContactForm) {
  // FormData e non JSON: con JSON il browser invia prima una richiesta OPTIONS, e se viene rifiutata il messaggio non parte.
  const body = new FormData();
  body.append("access_key", WEB3FORMS_ACCESS_KEY);
  body.append("subject", `Nuovo messaggio dal sito da ${form.name}`);
  body.append("name", form.name);
  body.append("email", form.email);
  // Web3Forms scrive nell'email il nome dei campi così com'è: per questo quelli facoltativi sono in italiano
  if (form.phone) body.append("telefono", form.phone);
  if (form.businessType) body.append("attività", form.businessType);
  body.append("message", form.message);

  const response = await fetch("https://api.web3forms.com/submit", { method: "POST", body });
  const result: { success?: boolean; message?: string } = await response.json();
  if (!response.ok || !result.success) throw new Error(`Web3Forms ${response.status}: ${result.message}`);
}

const channels = (t: Translate) => [
  {
    icon: Mail,
    label: "Email",
    value: contacts.email,
    href: `mailto:${contacts.email}`,
  },
  {
    icon: Phone,
    label: t("Telefono", "Phone"),
    value: contacts.phone,
    href: contacts.phoneHref,
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: t("Scrivimi su WhatsApp", "Message me on WhatsApp"),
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
  const { t } = useLanguage();
  const [form, setForm] = useState(emptyForm);
  const [status, setStatus] = useState<Status>("idle");

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");

    try {
      await sendContactMessage(form);
      recordContact("form");
      setStatus("success");
      setForm(emptyForm);
    } catch (error) {
      console.error("Invio del form di contatto non riuscito:", error);
      setStatus("error");
    }
  };

  return (
    <>
      <PageHero
        eyebrow={t("Contatti", "Contact")}
        title={
          <>
            {t("Parliamo del tuo", "Let's talk about your")} <GradientText>{t("progetto.", "project.")}</GradientText>
          </>
        }
        subtitle={t(
          "Hai un'idea, un gestionale da realizzare o un sito da rinnovare? Lavoro a Cagliari, in Sardegna. Scrivimi: ti rispondo entro 24 ore nei giorni lavorativi.",
          "Do you have an idea, a program to build or a website to renew? I work in Cagliari, Sardinia. Write to me: I reply within 24 hours on working days.",
        )}
      />

      <section id="contact" className="relative pb-24 md:pb-32">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-6 lg:grid-cols-[1fr_1.4fr]">
          {/* Canali */}
          <div className="flex flex-col gap-4">
            {channels(t).map((c, i) => (
              <Reveal key={c.href} delay={i * 0.08}>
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
                <p className="text-xs text-slate-500">{t("Seguimi sui social", "Follow me on social media")}</p>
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
              <h2 className="text-xl font-semibold text-white">{t("Inviami un messaggio", "Send me a message")}</h2>
              <p className="mt-1 text-sm text-slate-500">
                {t("Ti rispondo entro 24 ore nei giorni lavorativi.", "I reply within 24 hours on working days.")}
              </p>

              <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-2 block text-xs font-medium text-slate-400">{t("Nome", "Name")}</span>
                    <input
                      type="text"
                      name="name"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder={t("Mario Rossi", "John Smith")}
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
                      placeholder={t("mario@email.it", "john@email.com")}
                      className={inputCls}
                    />
                  </label>
                  <label className="block">
                    <span className="mb-2 block text-xs font-medium text-slate-400">
                      {t("Telefono (facoltativo)", "Phone (optional)")}
                    </span>
                    <input
                      type="tel"
                      name="phone"
                      autoComplete="tel"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder={t("333 123 4567", "+39 333 123 4567")}
                      className={inputCls}
                    />
                  </label>
                  <label className="block">
                    <span className="mb-2 block text-xs font-medium text-slate-400">
                      {t("Tipo di attività (facoltativo)", "Type of business (optional)")}
                    </span>
                    <select
                      name="businessType"
                      value={form.businessType}
                      onChange={handleChange}
                      className={`${inputCls} h-[46px] ${form.businessType ? "" : "text-slate-500!"}`}
                    >
                      <option value="">{t("Scegli", "Choose")}</option>
                      {businessTypes(t).map(({ value, label }) => (
                        <option key={value} value={value} className="bg-[#0b0f1a] text-white">
                          {label}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>
                <label className="block">
                  <span className="mb-2 block text-xs font-medium text-slate-400">{t("Messaggio", "Message")}</span>
                  <textarea
                    name="message"
                    required
                    rows={6}
                    value={form.message}
                    onChange={handleChange}
                    placeholder={t("Raccontami il tuo progetto...", "Tell me about your project...")}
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
                      <Loader2 size={16} className="animate-spin" /> {t("Invio in corso...", "Sending...")}
                    </>
                  ) : (
                    <>
                      <Send size={16} /> {t("Invia messaggio", "Send message")}
                    </>
                  )}
                </button>
                <p className="text-xs leading-relaxed text-slate-400">
                  {t(
                    "Uso questi dati solo per risponderti. Leggi l'",
                    "I only use this information to reply to you. Read the ",
                  )}
                  <PageLink
                    to="/privacy"
                    className="text-sky-300 underline underline-offset-4 transition hover:text-white"
                  >
                    {t("informativa privacy", "privacy policy")}
                  </PageLink>
                  .
                </p>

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
                      <CircleCheck size={16} />{" "}
                      {t(
                        "Messaggio inviato! Ti rispondo entro 24 ore nei giorni lavorativi.",
                        "Message sent! I will reply within 24 hours on working days.",
                      )}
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
                      <CircleAlert size={16} />{" "}
                      {t(
                        "Errore nell'invio. Riprova o scrivimi direttamente via email.",
                        "The message was not sent. Try again or email me directly.",
                      )}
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
