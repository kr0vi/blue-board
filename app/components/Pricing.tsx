export function Pricing() {
  return (
    <section id="pricing" className="w-full py-32 px-6 md:px-10 max-w-7xl mx-auto">
      <div className="p-12 md:p-24 rounded-[2rem] bg-white/10 text-white flex flex-col md:flex-row items-center justify-between gap-12">
        <div className="flex-1">
          <h2 className="text-[12px] tracking-[0.2em] font-bold uppercase text-white/50 mb-6">(PRICING)</h2>
          <h3 className="text-4xl md:text-6xl font-medium tracking-tighter leading-tight mb-6">
            Completely free.<br />Forever.
          </h3>
          <p className="text-lg md:text-xl text-black/60 max-w-md font-medium leading-relaxed">
            We believe tools for thinking should be accessible to absolutely everyone. Blue Board will remain completely free to use—no premium tiers, no hidden costs.
          </p>
        </div>
        <div className="hidden lg:flex flex-1 justify-end">
          <div className="w-64 h-64 border-4 border-[#1c1c1c] rounded-full flex items-center justify-center -rotate-12 hover:rotate-0 transition-transform duration-500">
             <span className="text-6xl font-bold tracking-tighter">FREE</span>
          </div>
        </div>
      </div>
    </section>
  );
}
