export default function Slider() {
  const srcPath = [
    "../../public/javascript.png",
    "../../public/html-5--v1.jpg",
    "../../public/Bootstrap_logo.svg.png",
    "../../public/chatgpt.jpg",
    "../../public/Csharp_Logo.png",
    "../../public/Laravel.svg.png",
    "../../public/Node.js_logo.svg.png",
    "../../public/Octicons-mark-github.svg.png",
    "../../public/Tailwind_CSS_Logo.svg.png",
    "../../public/Visual_Studio_Code_1.35_icon.svg.png",
    "../../public/PHP-logo.svg.png",
    "../../public/React-icon.svg.png",
    "../../public/5968242.png",
    "../../public/5968381.png",
  ];
  return (
    <div className="bg-white/10 m-4">
      <div className="flex gap-4 items-center justify-center py-3 scroll">
        {srcPath.map((src) => {
          return (
            <div
              className="w-[100px] h-[100px] border border-white flex items-center justify-center p-3 rounded-md shadow-lg"
            >
              <img src={src} alt="Skill" />
            </div>
          );
        })}
      </div>
    </div>
  );
}
