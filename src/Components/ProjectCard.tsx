type projectProps = {
  src?: string;
  photo: string;
  title: string;
  framework?: string;
  css? :string;
  caption: string;
  logos? : Array<string>;
};

export default function ProjectCard({
  src,
  photo,
  title,
  framework = "REACTJS",
  css = "TAILWINDCSS",
  caption,
  logos,
}: projectProps) {
  return (
    <a href={src} target="_blank">
      <div className="rounded-md shadow-xl flex flex-col h-full">
        <img src={photo} className="w-full h-3/2 rounded-t-md" />
        <div className="px-1 flex flex-col gap-2 justify-evenly my-1 px-2 border- border-gray-600">
          <h3 className="grey">Tecnologie:</h3>
          <div className="flex gap-2 m-1">
            <div className="bg-rose-500 px-3 py-1  rounded-3xl text-blue-50">
              <p>{framework}</p>
            </div>
            <div className="bg-rose-500 px-3 py-1  rounded-3xl text-blue-50">
              <p>{css}</p>
            </div>
          </div>
          <div>
            <h3 className="grey">{caption}</h3>
          </div>
          <div className="ps-2">
            <h2 className="text-2xl font-bold">{title}</h2>
          </div>
          <div className="p-3 grid grid-cols-4 items-center gap-2">
            {logos?.map((logo) => {
              return <img src={logo} alt="" className="w-1/2 h-auto" />;
            })}
          </div>
        </div>
      </div>
    </a>
  );
}
