import Link from "next/link";
import { SignedIn, SignedOut } from "@clerk/nextjs";

export function Hero() {
  return (
    <section className="relative w-full flex flex-col items-center justify-start pt-16 md:pt-28 pb-0 overflow-hidden">
      {/* Hero Content */}
      <div className="relative w-full max-w-4xl mx-auto flex flex-col items-center z-10 px-6">
        {/* Title & Floating Elements */}
        <div className="relative flex justify-center items-center w-full lg:w-200">
          {/* Left Placeholder Image (Mountain/Paper Shape) */}
          <img
            src={"/paper.png"}
            className="absolute -left-5 -top-30 w-60   "
          ></img>

          <h1 className="text-[40px]  tracking-tighter font-medium text-center leading-[1.2] z-10 text-white">
            Starting with paper <br />
            is a thing of past
          </h1>

          {/* Right Placeholder Image (Sphere Shape) */}
          <img
            src={"/chrome-ball.png"}
            className="absolute right-15 top-5 w-35    "
          ></img>
        </div>

        {/* Subheading */}
        <p className="mt-8 text-center text-white/60 w-2/3 mx-auto text-[16px]">
          Blue Board is a digital whiteboard for thinking, sketching, and
          building ideas visually. It gives your thoughts a space to
          <br />
          breathe where rough ideas tur
        </p>

        {/* CTA Button */}
        <div className="mt-8 flex justify-center">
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
              className="bg-white/85 text-[#1a1a1a] font-semibold px-5 py-2 rounded-lg hover:bg-white  hover:-translate-y-2 hover:scale-105 active:scale-95 transition-all duration-200 shadow-md"
            >
              Dashboard
            </Link>
          </SignedIn>
        </div>
      </div>

      {/* App Interface Visual / Placeholder Container */}
      <div className="mt-20 md:mt-32 w-full max-w-[80vw] mx-auto px-4 md:px-8 z-10 flex flex-col items-center">
        <div className="w-full h-[70vh] rounded-2xl overflow-hidden">
          {/* Wireframe lines placeholder for the App Architecture Image */}
          <img src={"/preview.png"} className="w-full rounded-2xl border-2 border-white"></img>
        </div>
      </div>
    </section>
  );
}
