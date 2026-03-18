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
      className="group flex items-center gap-3 px-7 py-2 rounded-full cursor-pointer border border-[#2f2a45] bg-white/35 hover:bg-white/75 transition-all duration-200 text-[#19172a]"
      onClick={handleClick}
    >
      <div className="w-7 h-7 rounded-full bg-[#d8d4ef] group-hover:bg-[#c9c4e9] transition-colors flex items-center justify-center">
        <Plus className="w-5 h-5 text-black" />
      </div>
      <span className="text-sm md:text-base">Try it now</span>
    </button>
  );
}

export default CreateScene;
