import Link from "next/link";
import { SignedIn, SignedOut } from "@clerk/nextjs";
import { Nanum_Myeongjo } from "next/font/google";

const displaySerif = Nanum_Myeongjo({
  subsets: ["latin"],
  weight: ["400", "700", "800"],
});

function HandPlaceholder({ side }: { side: "left" | "right" }) {
  const sideClass = side === "left" ? "justify-start" : "justify-end";
  if (side === "left") {
    return (
      <div className={`hidden md:flex w-1/3 ${sideClass}`}>
        <div className="w-full">
          <img
            src="https://framerusercontent.com/images/UFeFs1r66VesObS3Y3NEJzWMSE.png?scale-down-to=1024&width=1494&height=1196"
            alt=""
          />
        </div>
      </div>
    );
  }
  return (
    <div className={`hidden md:flex w-1/3 ${sideClass}`}>
      <div className="w-full  ">
        <img
          className="w-full h-full object-contain"
          src="https://framerusercontent.com/images/ZhelXMPzt5mXyXv98Fnk4fXAI.png?scale-down-to=1024&width=1206&height=1228"
          alt=""
        />
      </div>
    </div>
  );
}

function LaptopPlaceholder() {
  return (
    <div className="">
      <img src="/macbook.png" alt="" />
    </div>
  );
}

function RadiantSeal() {
  return (
    <div className="h-36">
      <img src="/sun.png" className="w-full h-full" />
    </div>
  );
}

export function Hero() {
  return (
    <section className="min-h-screen relative bg-[#E0DFFF]  overflow-hidden flex flex-col items-center justify-center md:px-6 py-10 md:pt-30">
      <div
        className="pointer-events-none absolute inset-0 
             bg-[url(/overlay.png)]
              bg-cover bg-center
              mix-blend-multiply
              opacity-10
              "
      ></div>
      <div className="flex flex-col items-center  text-center  w-screen ">
        {/* Brand line */}
        <div className=" flex flex-wrap justify-center gap-4">
          <SignedOut>
            <Link
              href="/sign-up"
              className="group flex items-center gap-3 px-8 py-1.5 rounded-full border-2 border-[#2f2a45] hover:bg-white/70 transition-all duration-200 text-[#19172a]"
            >
              <span className="text-sm md:text-base">Try it now</span>
            </Link>
          </SignedOut>
          <SignedIn>
            <Link
              href="/dashboard"
              className="group flex items-center gap-3 px-8 py-1.5 rounded-full border-2 border-[#2f2a45] hover:bg-white/70 transition-all duration-200 text-[#19172a]"
            >
              <span className="text-sm md:text-base">Dashboard</span>
            </Link>
          </SignedIn>
        </div>
        {/* TODO: debug background for media container, remove after QA */}
        <div className="mt-1 w-full ">
          <div className="flex items-center  justify-between gap-4 md:gap-0  ">
            <HandPlaceholder side="left" />
            <LaptopPlaceholder />
            <HandPlaceholder side="right" />
          </div>
        </div>

        {/* Headline */}
        <h1
          className={`${displaySerif.className} text-[#201b34] text-[96px] tracking-tighter leading-[1.2] `}
        >
          Starting with paper
          <br />
          is a thing of past
        </h1>

        {/* Subheading */}
        <p className="mt-36 w-[60%] mx-auto text-[20px] leading-7 tracking-wider ">
          <span className="font-semibold">Blue Board</span> is a digital
          whiteboard for thinking, sketching, and building ideas visually. It
          gives your thoughts a space to breathe where rough ideas turn into
          clear structures. and building ideas<br/> visually. It gives your thoughts
          a space
        </p>

        {/* Radial seal */}
        <div className="my-12">
          <RadiantSeal />
        </div>

        {/* CTA buttons */}
        <div className="mt-12 flex flex-wrap justify-center gap-4">
          <SignedOut>
            <Link
              href="/sign-up"
              className="group flex items-center gap-3 px-8 py-1.5 rounded-full border-2 border-[#2f2a45] hover:bg-white/70 transition-all duration-200 text-[#19172a]"
            >
              <span className="text-sm md:text-base">Try it now</span>
            </Link>
          </SignedOut>
          <SignedIn>
            <Link
              href="/dashboard"
              className="group flex items-center gap-3 px-8 py-1.5 rounded-full border-2 border-[#2f2a45] hover:bg-white/70 transition-all duration-200 text-[#19172a]"
            >
              <span className="text-sm md:text-base">Dashboard</span>
            </Link>
          </SignedIn>
        </div>
      </div>
    </section>
  );
}
