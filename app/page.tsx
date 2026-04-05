
import Link from "next/link";
import { SignedIn, SignedOut } from "@clerk/nextjs";
import { Hero } from "./components/Hero";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#1c1c1c] text-white flex flex-col">
      {/* Top Navbar */}
      <nav className="w-full max-w-7xl mx-auto px-6 md:px-10 py-10 flex items-center justify-between z-20">
        <div className="text-sm md:text-base font-bold tracking-widest">
          BLUE BOARD
        </div>
        <div className="flex items-center gap-6 md:gap-12 text-[11px] md:text-xs font-semibold tracking-widest text-[#a6a6a6]">
          <SignedOut>
            <Link href="/sign-up" className="hover:text-white transition-colors">GET STARTED</Link>
          </SignedOut>
          <SignedIn>
            <Link href="/dashboard" className="hover:text-white transition-colors">DASHBOARD</Link>
          </SignedIn>
          <Link href="/sign-in" className="hover:text-white transition-colors">ACCOUNT</Link>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 w-full relative">
        <Hero />
      </main>
    </div>
  );
}
