import Navbar from "../../../components/Navbar";
import { SignUp } from "@clerk/nextjs";

export default function Page() {
  return (
    <div className="min-h-screen bg-[#E0DFFF] text-[#19172a] relative overflow-hidden">
      <div
        className="pointer-events-none absolute inset-0 bg-[url(/overlay.png)] bg-cover bg-center mix-blend-multiply opacity-10"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -top-24 -left-20 h-72 w-72 rounded-full bg-white/30 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-28 -right-16 h-80 w-80 rounded-full bg-[#c8c2ef]/60 blur-3xl"
        aria-hidden="true"
      />
      <Navbar />
      <main className="relative max-w-6xl flex items-center justify-center mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20">

          <SignUp />
      </main>
    </div>
  );
}
