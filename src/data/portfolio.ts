import javascript from "../../public/javascript.png";
import html from "../../public/html-5--v1.jpg";
import bootstrap from "../../public/Bootstrap_logo.svg.png";
import chatgpt from "../../public/chatgpt.jpg";
import csharp from "../../public/Csharp_Logo.png";
import laravel from "../../public/Laravel.svg.png";
import nodejs from "../../public/Node.js_logo.svg.png";
import github from "../../public/Octicons-mark-github.svg.png";
import tailwind from "../../public/Tailwind_CSS_Logo.svg.png";
import vscode from "../../public/Visual_Studio_Code_1.35_icon.svg.png";
import php from "../../public/PHP-logo.svg.png";
import react from "../../public/React-icon.svg.png";
import figma from "../../public/5968242.png";
import postman from "../../public/5968381.png";
import supabase from "../../public/supabase.png";

import { inEachLanguage } from "../i18n/language";
import { profileLinks } from "./seo";
import fullStackCert from "../../public/riccardo-cardia-1.png";
import reactCert from "../../public/riccardo-cardia_pages-to-jpg-0001.jpg";

/* ------------------------------------------------------------------ Contatti */

export const contacts = {
  email: "info@cardiariccardodev.app",
  phone: "+39 351 667 9592",
  phoneHref: "tel:+393516679592",
  whatsapp: "https://wa.me/393516679592",
  ...profileLinks,
};

/** Link che apre la chat WhatsApp con il messaggio già scritto. */
export const whatsappLink = (message: string) => `${contacts.whatsapp}?text=${encodeURIComponent(message)}`;

/* -------------------------------------------------------------------- Skills */

export type Skill = { name: string; logo: string };

export const skills = [
  { name: "JavaScript", logo: javascript },
  { name: "HTML5", logo: html },
  { name: "React", logo: react },
  { name: "Tailwind CSS", logo: tailwind },
  { name: "Bootstrap", logo: bootstrap },
  { name: "Laravel", logo: laravel },
  { name: "PHP", logo: php },
  { name: "Node.js", logo: nodejs },
  { name: "C#", logo: csharp },
  { name: "Supabase", logo: supabase },
  { name: "GitHub", logo: github },
  { name: "VS Code", logo: vscode },
  { name: "Figma", logo: figma },
  { name: "Postman", logo: postman },
  { name: "ChatGPT", logo: chatgpt },
] as const satisfies readonly Skill[];

/** Nomi delle tecnologie che hanno un logo. */
export type SkillName = (typeof skills)[number]["name"];

/* --------------------------------------------------------------- Formazione */

export const certifications = inEachLanguage((t) => [
  {
    title: "Full Stack Web Developer",
    issuer: "Aulab Hackademy",
    detail: t("Corso di 400 ore", "400-hour course"),
    date: t("Giugno 2024", "June 2024"),
    topics: ["HTML", "CSS", "JavaScript", "PHP", "Laravel", t("Metodologie Agili", "Agile methodologies")],
    image: fullStackCert,
  },
  {
    title: t("Specializzazione React JS", "React JS specialization"),
    issuer: "Aulab Hackademy",
    detail: t("Corso di 36 ore", "36-hour course"),
    date: t("Maggio 2026", "May 2026"),
    topics: ["React", "Atomic Design", t("Gestione dello stato", "State management"), "Tailwind CSS", "API & Async"],
    image: reactCert,
  },
]);
