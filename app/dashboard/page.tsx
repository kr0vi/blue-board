import { Lock } from "lucide-react";
import { UserButton } from "@clerk/nextjs";
import { currentUser } from "@clerk/nextjs/server";
import DashboardGrid from "../components/DashboardGrid";
import CreateScene from "../components/CreateScene";

export default async function DashboardPage() {
  const firstName = (await currentUser())?.firstName || "Unknown";
  return (
    <div className="min-h-screen bg-[#f2f2f9] text-black">
      {/* Main Content */}
      <main className="p-8 max-w-7xl mx-auto">
        <div className="">
          <div className=" flex items-start justify-between mb-8 p-6 rounded-lg">
            {/* Private Header */}
            <div className="mb-8 ">
              {/* <PrivateHeader /> */}
              <div className="mb-8">
                <div className="flex items-center gap-2 mb-2">
                  <Lock className="w-6 h-6 text-gray-700" />
                  <h1 className="text-3xl font-bold text-gray-900">Private</h1>
                </div>
                <p className="text-gray-600 text-sm">
                  Only you can access these boards, no one else in the world can
                  see them :)
                  <br />
                  Create by clicking the Add button, in top Right
                </p>
              </div>
              {/* Create Scene Button */}
             <CreateScene></CreateScene>
            </div>
            <div className="flex items-center gap-2 mb-2">
              <h3 className="text-lg font-semibold">Hi, {firstName}</h3>
              <UserButton></UserButton>
            </div>
          </div>
          {/* Boards Grid */}
          <DashboardGrid></DashboardGrid>
        </div>
      </main>
    </div>
  );
}
