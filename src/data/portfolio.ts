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

import todoListShot from "../../public/Screenshot 2026-03-25 220854.png";
import pizzaTrackLogo from "../../public/WhatsApp Image 2026-04-07 at 8.56.52 AM.jpeg";
import rehacktorShot from "../../public/rehacktor-preview.jpg";

import fullStackCert from "../../public/riccardo-cardia-1.png";
import reactCert from "../../public/riccardo-cardia_pages-to-jpg-0001.jpg";

/* ------------------------------------------------------------------ Contatti */

export const contacts = {
  email: "cardiariccardo.dev@gmail.com",
  phone: "+39 351 667 9592",
  phoneHref: "tel:+393516679592",
  whatsapp: "https://wa.me/393516679592",
  github: "https://github.com/richcardo",
  linkedin: "https://www.linkedin.com/in/riccardo-cardia-webdeveloper/",
  instagram: "https://www.instagram.com/riccardocardia1/",
};

/* -------------------------------------------------------------------- Skills */

export type Skill = { name: string; logo: string };

export const skills: Skill[] = [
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
];

/* ------------------------------------------------------------------ Progetti */

export type Project = {
  title: string;
  description: string;
  image: string;
  /**
   * "screenshot": anteprima del sito in una cornice browser (default)
   * "logo": logo centrato su sfondo sfumato
   */
  cover?: "screenshot" | "logo";
  /** Punto di ancoraggio dello screenshot quando viene ritagliato */
  imagePosition?: "top" | "center" | "left-top";
  /** Indirizzo mostrato nella barra della cornice browser */
  url?: string;
  tags: string[];
  logos: string[];
  /** Link esterno al progetto online */
  href?: string;
  /** Rotta interna del sito */
  to?: string;
};

export const projects: Project[] = [
  {
    title: "PizzaTrack",
    description:
      "Gestionale per pizzerie che traccia le consegne in tempo reale, calcola gli incassi di ogni rider e offre statistiche su rider, clienti e fasce orarie.",
    image: pizzaTrackLogo,
    cover: "logo",
    tags: ["Laravel", "Bootstrap"],
    logos: [laravel, php, bootstrap, javascript, html, github, figma, vscode],
    to: "/delivery-system",
  },
  {
    title: "Rehacktor",
    description:
      "Sito web per la classificazione dei giochi, realizzato con React e Tailwind CSS e integrato con Supabase.",
    image: rehacktorShot,
    imagePosition: "left-top",
    tags: ["React", "Tailwind CSS"],
    logos: [react, tailwind, javascript, supabase, nodejs, github, figma, postman],
  },
  {
    title: "TodoList",
    description:
      "App per aggiungere task, contrassegnarli come svolti, eliminare quelli completati e filtrarli per Tutti, Completati e In corso.",
    image: todoListShot,
    imagePosition: "center",
    url: "todo-list-five-plum-14.vercel.app",
    tags: ["React", "Tailwind CSS"],
    logos: [react, tailwind, javascript, html, nodejs, github, figma, postman],
    href: "https://todo-list-five-plum-14.vercel.app/",
  },
];

/* --------------------------------------------------------------- Formazione */

export const certifications = [
  {
    title: "Full Stack Web Developer",
    issuer: "Aulab Hackademy",
    detail: "Corso di 400 ore",
    date: "Giugno 2024",
    topics: ["HTML", "CSS", "JavaScript", "PHP", "Laravel", "Metodologie Agili"],
    image: fullStackCert,
  },
  {
    title: "Specializzazione React JS",
    issuer: "Aulab Hackademy",
    detail: "Corso di 36 ore",
    date: "Maggio 2026",
    topics: ["React", "Atomic Design", "Gestione dello stato", "Tailwind CSS", "API & Async"],
    image: reactCert,
  },
];
