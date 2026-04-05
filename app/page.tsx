import { Hero } from "./components/Hero";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#1c1c1c] text-white flex flex-col">
      {/* Top Navbar */}

      {/* Main Content */}
      <main className="flex-1 w-full relative">
        <Hero />
      </main>
    </div>
  );
}
