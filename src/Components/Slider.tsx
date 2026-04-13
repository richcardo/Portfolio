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
export default function Slider() {
  const srcPath = [
    javascript,
    html,
    bootstrap,
    chatgpt,
    csharp,
    laravel,
    nodejs,
    github,
    tailwind,
    vscode,
    php,
    react,
    figma,
    postman,
  ];
  const allLogos = [...srcPath, ...srcPath, ...srcPath];
  return (
    <div className="bg-white/10 text-center overflow-x-hidden">
      <h3 className="text-3xl font-bold">SKILLS</h3>
      <div className="flex gap-4 items-center justify-center py-3 scroll overflow-x-hidden scrollbar-hide">
        {allLogos.map((src) => {
          return (
            <div className="w-[100px] h-[100px] border border-white flex items-center justify-center p-3 rounded-md shadow-lg">
              <img src={src} alt="Skill" />
            </div>
          );
        })}
      </div>
    </div>
  );
}
