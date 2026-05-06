import { Link } from "react-router-dom";
import photo from "../../public/Screenshot 2026-03-25 220854.png";
import Delivery from "../../public/Screenshot 2026-04-07 035651.png";
import ProjectCard from "../Components/ProjectCard";
import attestato from "../../public/riccardo-cardia-1.png";
import Slider from "../Components/Slider";
import javascript from "../../public/javascript.png";
import html from "../../public/html-5--v1.jpg";
import bootstrap from "../../public/Bootstrap_logo.svg.png";
import chatgpt from "../../public/chatgpt.jpg";
import laravel from "../../public/Laravel.svg.png";
import nodejs from "../../public/Node.js_logo.svg.png";
import github from "../../public/Octicons-mark-github.svg.png";
import tailwind from "../../public/Tailwind_CSS_Logo.svg.png";
import vscode from "../../public/Visual_Studio_Code_1.35_icon.svg.png";
import php from "../../public/PHP-logo.svg.png";
import react from "../../public/React-icon.svg.png";
import figma from "../../public/5968242.png";
import postman from "../../public/5968381.png";
import rehacktor from "../../public/Screenshot 2026-05-06 alle 18.01.40.png";
import supabase from "../../public/supabase.png";
import reactjs from "../../public/riccardo-cardia_pages-to-jpg-0001.jpg";

const rehacktorLogos = [
  javascript,
  html,
  chatgpt,
  nodejs,
  github,
  tailwind,
  vscode,
  react,
  figma,
  postman,
  supabase,
];

const toDoListLogos = [
  javascript,
  html,
  chatgpt,
  nodejs,
  github,
  tailwind,
  vscode,
  react,
  figma,
  postman,
];
const deliverySystemLogos = [
  laravel,
  bootstrap,
  php,
  github,
  vscode,
  figma,
  html,
  javascript,
];

export default function Projects() {
  return (
    <div className=" mt-3">
      <h1 className="text-3xl font-bold ps-5">Progetti</h1>
      <div className="grid xs:grid-cols-1 md:grid-cols-4 gap-4 px-5 py-5 items-stretch overflow-hidden">
        <ProjectCard
          src="https://todo-list-five-plum-14.vercel.app/"
          photo={photo}
          title="TodoList"
          caption="Un'App toDoList che ti permette di aggiungere task e contrassegnarle come già svolte, possibilità di eliminare i task completati e di filtrare i task per tutti, Completati, In Corso."
          logos={toDoListLogos}
        />
        <Link to="/delivery-system">
          <ProjectCard
            photo={Delivery}
            title="PizzaTrack"
            framework="LARAVEL"
            css="BOOTSTRAP"
            caption="Il gestionale per pizzerie che traccia le consegne, calcola i ricavi dei rider e ti fa risparmiare tempo!"
            logos={deliverySystemLogos}
          />
        </Link>
        <ProjectCard
          photo={rehacktor}
          title="Rehacktor"
          caption="Sito web per la classificazione dei Giochi. Il sito è stato realizzato con React e Tailwind CSS."
          logos={rehacktorLogos}
        />
      </div>
      <div className="flex flex-col items-center gap-5 py-10">
        <h2 className="text-2xl font-bold">Attestato web developer</h2>
        <img
          src={attestato}
          alt="Attestato web developer"
          className="w-1/2 h-auto"
        />
        <h2 className="text-2xl font-bold">Specializzazione ReactJS</h2>
        <img
          src={reactjs}
          alt="specializzazione react js"
          className="w-1/2 h-auto"
        />
      </div>
      <Slider />
    </div>
  );
}
