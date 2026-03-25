import Navbar from "../../../components/Navbar";
import { SignIn } from "@clerk/nextjs";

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
      <main className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-20">
        <section className="mx-auto max-w-md rounded-3xl border-2 border-[#2f2a45] bg-white/70 backdrop-blur-sm shadow-[0_20px_60px_rgba(47,42,69,0.2)] p-4 sm:p-6 md:p-8">
          <div className="mb-6 text-center">
            <h1 className="text-2xl md:text-3xl font-semibold text-[#201b34]">
              Welcome back
            </h1>
            <p className="mt-2 text-sm text-[#423d59]">
              Sign in to continue to your boards.
            </p>
          </div>
          <SignIn />
        </section>
      </main>
    </div>
  );
}
