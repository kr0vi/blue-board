import { SignedIn, SignedOut } from "@clerk/nextjs";
import Link from "next/link";

export function Pricing() {
  return (
    <section id="pricing" className="w-full py-32 px-6 md:px-10 max-w-7xl mx-auto">
      <div className="p-12 md:p-24 rounded-[2rem] bg-white/5 border border-white/10 hover:border-white/30 transition-all duration-300 text-white flex flex-col md:flex-row items-center justify-between gap-12">
        <div className="flex-1">
          <h2 className="text-[12px] tracking-[0.2em] font-bold uppercase text-white/50 mb-6">(PRICING)</h2>
          <h3 className="text-4xl md:text-5xl text-white/70 font-light tracking-tighter leading-tight mb-6">
            Completely <span className="text-white font-medium">free.</span><br />Forever.
          </h3>
        </div>
        <div className="hidden lg:flex flex-1 justify-end">
          <SignedOut>
                    <Link
              href="/sign-up"
              className="bg-white/85 text-[#1a1a1a] font-semibold px-5 py-2 rounded-md hover:bg-white  hover:-translate-y-2 hover:scale-105 active:scale-95 transition-all duration-200 shadow-md"
            >
              Try it Out
            </Link>
            </SignedOut>
            <SignedIn>
              <Link
              href="/dashboard"
              className="bg-white/85 text-[#1a1a1a] font-semibold px-5 py-2 rounded-md hover:bg-white  hover:-translate-y-2 hover:scale-105 active:scale-95 transition-all duration-200 shadow-md"
            >
              Go to Dashboard
            </Link>
            </SignedIn>
        </div>
      </div>
    </section>
  );
}
