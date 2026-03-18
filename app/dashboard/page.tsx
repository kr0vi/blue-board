import Link from "next/link";
import { UserButton } from "@clerk/nextjs";
import { currentUser } from "@clerk/nextjs/server";
import DashboardGrid from "../components/DashboardGrid";
import CreateScene from "../components/CreateScene";


export default async function DashboardPage() {
  const firstName = (await currentUser())?.firstName || "Unknown";
  return (
    <div className="min-h-screen bg-[#e7e4f4] text-[#19172a] relative overflow-hidden">
      <main className="relative max-w-6xl mx-auto px-6 pt-14 pb-20">
        <div className="my-15  flex justify-center items-center gap-2 text-sm text-[#2f2a45]">
          <p>Hi, {firstName}</p>
          <UserButton />
        </div>
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-xl md:text-2xl font-semibold text-[#1f1a35]">
              Your Boards
            </h2>
            <p className="text-sm text-[#423d59] mt-2">
              Open a board to continue where you left off.
            </p>
          </div>
          <div>
            <CreateScene></CreateScene>
          </div>
        </div>
        <DashboardGrid />
        <div className="my-15  flex justify-center items-center gap-2 text-sm text-[#2f2a45]">
          <Link href="/">Back To Home</Link>
        </div>
      </main>
    </div>
  );
}
