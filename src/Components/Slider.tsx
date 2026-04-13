export default function Slider() {
  const srcPath = [
  "/javascript.png",
  "/html-5--v1.jpg",
  "/Bootstrap_logo.svg.png",
  "/chatgpt.jpg",
  "/Csharp_Logo.png",
  "/Laravel.svg.png",
  "/Node.js_logo.svg.png",
  "/Octicons-mark-github.svg.png",
  "/Tailwind_CSS_Logo.svg.png",
  "/Visual_Studio_Code_1.35_icon.svg.png",
  "/PHP-logo.svg.png",
  "/React-icon.svg.png",
  "/5968242.png",
  "/5968381.png",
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
