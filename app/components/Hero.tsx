import Link from "next/link";
import { FloatingIcons } from "./FloatingIcons";
import { SignedIn, SignedOut } from "@clerk/nextjs";

export function Hero() {
  return (
    <section className="relative min-h-[50vh] flex flex-col items-center justify-center px-6 py-20 overflow-hidden">
      {/* Floating decorative icons */}
      <FloatingIcons />

      {/* Main content */}
      <div className="relative z-10 text-center max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-4 leading-tight">
          Get Started with the Best{" "}
          <span className="relative inline-block">
            <span className="relative z-10">Whiteboard</span>
            <span className="absolute inset-0 bg-pink-200 -rotate-1 -z-10"></span>
          </span>{" "}
          which exists
        </h1>

        <p className="text-lg md:text-xl text-gray-600  mb-8">
          Ideate, Collaborate, Share
        </p>
        <SignedOut>
          <Link
            href="/sign-up"
            className="inline-block px-8 py-3 bg-yellow-300 hover:bg-yellow-400 text-black font-medium rounded-lg transition-colors shadow-md hover:shadow-lg"
          >
            Get Started
          </Link>
        </SignedOut>
        <SignedIn>
          <Link
            href="/dashboard"
            className="inline-block px-8 py-3 bg-yellow-300 hover:bg-yellow-400 text-black font-medium rounded-lg transition-colors shadow-md hover:shadow-lg"
          >
            Go to Dashboard
          </Link>
        </SignedIn>
        {/* Arrow pointing down */}
        <div className="mt-12">
          <svg
            className="mx-auto w-8 h-8 text-gray-400 animate-bounce"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </div>
      </div>
      <img
      className="w-2/3 mt-20"
        src="https://excalidraw.nyc3.cdn.digitaloceanspaces.com/lp-cms/media/HP_hero_Excalidraw_editor_playground.png"
        alt=""
      />
    </section>
  );
}
