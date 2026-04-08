"use client";

import { Search, Smile } from "lucide-react";
import DashboardGrid from "../components/DashboardGrid";
import CreateScene from "../components/CreateScene";
import { useState } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default  function DashboardPage() {
  const [activeTab, setActiveTab] = useState("your-boards");
  
  return (
    <>
    <Navbar/>
    <div className="min-h-screen bg-[#1c1c1c] text-white relative flex flex-col">

      <main className="flex-1 max-w-7xl w-full mx-auto px-6 pt-12 pb-20 relative z-10 flex flex-col">
        {/* Title & Action Row */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-10">
          <div>
            <h2 className="text-3xl md:text-4xl font-medium tracking-tight text-white">
              Dashboard
            </h2>
            <p className="text-base text-white/50 mt-1">
              Pick up where you left off or start something new.
            </p>
          </div>
          <div>
            <CreateScene />
          </div>
        </div>

        {/* Filters and Navigation Row (Mock UI) */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
          {/* View Tabs */}
          <div className="flex items-center gap-1 p-1 bg-white/5 rounded-lg w-full lg:w-auto">
            <button 
            onClick={()=>{setActiveTab("your-boards")}}
            className={activeTab === "your-boards" ? "px-4 py-2 rounded-md bg-white/10 text-white text-sm font-medium transition-all shadow-sm" : "px-4 py-2 rounded-md text-white/60 hover:text-white hover:bg-white/5 text-sm font-medium transition-all"}>
              Your Boards
            </button>
            <button 
            onClick={()=>{setActiveTab("recent")}}
            className={activeTab === "recent" ? "px-4 py-2  rounded-md bg-white/10 text-white text-sm font-medium transition-all shadow-sm" : "px-4 py-2 rounded-md text-white/60 hover:text-white hover:bg-white/5 text-sm font-medium transition-all"}>
              Recent
            </button>
            <button 
            onClick={()=>{setActiveTab("shared-with-me")}}
            className={activeTab === "shared-with-me" ? "px-4 py-2 rounded-md bg-white/10 text-white text-sm font-medium transition-all shadow-sm" : "px-4 py-2 rounded-md text-white/60 hover:text-white hover:bg-white/5 text-sm font-medium transition-all"}>
              Shared with me
            </button>
          </div>

          {/* Search & Sort */}
          <div className="flex items-center gap-3 w-full lg:w-auto">
            <div className="relative flex-1 lg:min-w-[280px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
              <input
                type="text"
                placeholder="Search boards..."
                className="w-full bg-white/5 border border-white/10 rounded-lg pl-9 pr-4 py-2 text-sm text-white placeholder-white/40 focus:outline-none focus:border-white/20 focus:ring-1 focus:ring-white/20 transition-all"
                disabled
              />
            </div>
          </div>
        </div>

        {/* Dashboard Grid */}
        {activeTab === "your-boards" && <DashboardGrid />}
        {activeTab === "recent" && <DashboardGrid recent={true} />}
        {activeTab === "shared-with-me" && <p className=" h-40 text-center flex items-center justify-center font-medium text-2xl"> Soon to be added  <Smile className="ml-2" />   </p>}

      </main>
    </div>
    
          <Footer></Footer>
    </>
  );
}
