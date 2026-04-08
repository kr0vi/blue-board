"use client";

import axios from "axios";
import { Plus } from "lucide-react";
import { useRouter } from "next/navigation";

function CreateScene() {
  const router = useRouter();

  const handleClick = async () => {
    const { data } = await axios.post("/api/boards");
    const boardSlug = data.slug;
    router.push("/board/" + boardSlug);
  };

  return (
    <button
      className="group flex items-center gap-2 px-5 py-2.5 rounded-lg cursor-pointer bg-white/90 hover:bg-white transition-all duration-200 hover:-translate-y-1 hover:scale-105 active:scale-95 shadow-lg text-[#1a1a1a] font-semibold"
      onClick={handleClick}
    >
      <div className="w-6 h-6 rounded-md bg-[#1a1a1a]/10 flex items-center justify-center group-hover:bg-[#1a1a1a]/20 transition-colors">
        <Plus className="w-4 h-4 text-[#1a1a1a]" />
      </div>
      <span className="text-sm md:text-base">New Board</span>
    </button>
  );
}

export default CreateScene;
