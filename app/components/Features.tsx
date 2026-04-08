import { Share2, CodeXml, SaveAll, Maximize } from "lucide-react";

export function Features() {
  const coreFeatures = [
    {
      title: "Save & Access Anywhere",
      description: "Never lose your work. Your boards are (automatically*) saved and accessible across all your devices instantly.",
      icon: <SaveAll className="w-8 h-8 text-white/80" />,
    },
    {
      title: "Share Instantly",
      description: "Generate a link with one click and share your system architectures, plans, or sketches with anyone.",
      icon: <Share2 className="w-8 h-8 text-white/80" />,
    },
    {
      title: "Embed via Iframe",
      description: "Directly embed your system designs or architecture plans right into your own backend, website, or documentation.",
      icon: <CodeXml className="w-8 h-8 text-white/80" />,
    },
    {
      title: "Infinite Canvas",
      description: "Never run out of room for your ideas. A truly limitless, distraction-free environment for deep work.",
      icon: <Maximize className="w-8 h-8 text-white/80" />,
    },
  ];

  return (
    <section id="features" className="w-full pt-32 pb-20 px-6 md:px-10 my-40 max-w-7xl mx-auto flex flex-col md:flex-row gap-16 md:gap-8">
      {/* Title */}
      <div className="w-full md:w-1/3">
        <h2 className="text-[12px] tracking-[0.2em] font-bold uppercase text-white/50 mb-4">(FEATURES)</h2>
        <h3 className="text-4xl md:text-5xl font-medium tracking-tight text-white leading-tight">
          Tools for deep thinking.
        </h3>
      </div>

      {/* Grid */}
      <div className="w-full md:w-2/3 grid grid-cols-1 sm:grid-cols-2 gap-6">
        {coreFeatures.map((feature, idx) => (
          <div key={idx} className="bg-white/5 border border-white/5 hover:border-white/20 transition-all p-8 rounded-2xl flex flex-col gap-6">
            <div className="p-3 bg-white/5 rounded-xl self-start">
              {feature.icon}
            </div>
            <div>
              <h4 className="text-xl font-medium text-white/90 mb-2">{feature.title}</h4>
              <p className="text-sm text-white/50 leading-relaxed">{feature.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
