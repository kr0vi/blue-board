import Link from "next/link";
import { SignedIn, SignedOut } from "@clerk/nextjs";
import { Nanum_Myeongjo } from "next/font/google";

const displaySerif = Nanum_Myeongjo({
  subsets: ["latin"],
  weight: ["400", "700","800"],
});

function HandPlaceholder({ side }: { side: "left" | "right" }) {
  const sideClass = side === "left" ? "justify-start" : "justify-end";
  return (
    <div className={`hidden md:flex w-1/3 ${sideClass}`}>
      <div className="h-28 w-56 rounded-2xl border border-[#4a435f] bg-[#f0c4db] flex items-center justify-center text-xs tracking-widest uppercase text-[#252036] font-medium">
        {side} hand
      </div>
    </div>
  );
}

function LaptopPlaceholder() {
  return (
    <div className="w-full max-w-97.5">
      <div className="rounded-t-xl border border-[#2f2a45] bg-[#fff6b5] h-55">
        <div className="h-8 border-b border-[#c9c1df] bg-white/45 rounded-t-xl" />
        <div className="p-6 h-[calc(100%-2rem)]">
          <div className="h-full rounded-lg border border-[#cfc7e4] bg-white/75 flex items-center justify-center text-xs uppercase tracking-widest text-[#3f3858] font-medium">
            laptop screen
          </div>
        </div>
      </div>
      <div className="mx-auto h-2 w-[92%] rounded-full bg-[#655e77]" />
    </div>
  );
}

function RadiantSeal() {
  return (
    <div className="relative h-16 w-16 rounded-full border border-[#312c45] bg-white/70">
      <div className="absolute inset-3.75 rounded-full bg-white" />
      <div className="absolute inset-0 rounded-full [background:repeating-radial-gradient(circle,#393353_0_1px,transparent_2px_4px)] opacity-70" />
    </div>
  );
}

export function Hero() {
  return (
    <section className="min-h-screen  overflow-hidden flex flex-col items-center justify-center px-4 md:px-6 py-10 md:pt-30">
      <div className="w-full flex flex-col items-center  text-center">
        {/* Brand line */}
        <p className="text-2xl tracking-widest  text-[#29243a]">
         kanvas.com
        </p>

        {/* TODO: debug background for media container, remove after QA */}
        <div className="mt-30 bg-[#] w-full">
          <div className="flex items-center justify-center gap-4 md:gap-6">
            <HandPlaceholder side="left" />
            <LaptopPlaceholder />
            <HandPlaceholder side="right" />
          </div>
        </div>

        {/* Headline */}
        <h1
          className={`${displaySerif.className} mt-34 text-[#201b34] text-[96px] tracking-tighter leading-[1.2] `}
        >
          Starting with paper
          <br />
          is a thing of past
        </h1>

        {/* Subheading */}
        <p className="mt-36 max-w-2/3 mx-auto text-[20px] leading-7 tracking-wider ">
          <span className="font-semibold">Blue Board</span> is a digital
          whiteboard for thinking, sketching, and building ideas visually. It
          gives your thoughts a space to breathe where rough ideas turn into
          clear structures.
        </p>

        {/* Radial seal */}
        <div className="mt-12 flex justify-center my-40">
          <RadiantSeal />
        </div>

        {/* CTA buttons */}
        <div className="mt-12 flex flex-wrap justify-center gap-4">
          <SignedOut>
            <Link
              href="/sign-up"
              className="group flex items-center gap-3 px-8 py-1.5 rounded-full border border-[#2f2a45] bg-white/45 hover:bg-white/70 transition-all duration-200 text-[#19172a]"
            >
              <div className="w-7 h-7 rounded-full bg-[#d8d4ef] group-hover:bg-[#c9c4e9] transition-colors flex items-center justify-center">
                <span className="text-lg leading-none">+</span>
              </div>
              <span className="text-sm md:text-base">Try it now</span>
            </Link>
          </SignedOut>
          <SignedIn>
            <Link
              href="/dashboard"
              className="group flex items-center gap-3 px-8 py-1.5 rounded-full border border-[#2f2a45] bg-white/45 hover:bg-white/70 transition-all duration-200 text-[#19172a]"
            >
              <div className="w-7 h-7 rounded-full bg-[#d8d4ef] group-hover:bg-[#c9c4e9] transition-colors flex items-center justify-center">
                <span className="text-lg leading-none">→</span>
              </div>
              <span className="text-sm md:text-base">Go to Dashboard</span>
            </Link>
          </SignedIn>
        </div>
      </div>
    </section>
  );
}
