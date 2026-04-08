import Link from "next/link";

export function About() {
  return (
    <section id="about" className="w-full py-32 px-6 md:px-10 max-w-7xl mx-auto my-40">
      <div className="flex flex-col md:flex-row gap-16 md:gap-8 items-start">
        <div className="w-full md:w-1/3">
          <h2 className="text-[12px] tracking-[0.2em] font-bold uppercase text-white/50 mb-4">(ABOUT)</h2>
        </div>
        <div className="w-full md:w-2/3">
          <h3 className="text-3xl md:text-5xl font-medium tracking-tighter text-white/50 leading-tight">
            Inspired by the <span className="font-light text-white ">  simplicity</span> of  <span className="text-violet-500/80">Excalidraw </span>, <Link href="https://krovi.dev">( I )</Link> built <span className="text-white">Blue Board</span> to take digital whiteboarding a step further. 
          </h3>
          <p className="mt-8 text-sm text-white/30 leading-relaxed font-light max-w-2xl">
            We recognized the need for a space where sketches aren't just temporary. Blue Board makes it effortless to save your canvases over time, manage multiple boards, and instantly share them with the world—bringing maximum long-term usability to your raw ideas.
          </p>
        </div>
      </div>
    </section>
  );
}
