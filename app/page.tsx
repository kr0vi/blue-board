import { Hero } from "./components/Hero";
import { Features } from "./components/Features";
import { About } from "./components/About";
import { Pricing } from "./components/Pricing";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#1c1c1c] text-white flex flex-col">
      <main className="flex-1 w-full relative">
        <Hero />
        <Features />
        <About />
        <Pricing />
      </main>
    </div>
  );
}
