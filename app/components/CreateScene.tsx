"use client";

import axios from "axios";
import { Plus } from "lucide-react";
import { useRouter } from "next/navigation";

function CreateScene() {

    const router = useRouter();

  const handleClick = async () => {
    const { data } = await axios.post("/api/boards");
    const boardSlug = data.slug;
    router.push("/board/"+boardSlug);
  };

  return (
    <button
      className="flex items-center gap-3 px-6 py-3 bg-white  rounded-lg cursor-pointer border border-amber-50/0 hover:border-[#b3afff] transition-all duration-200  text-black"
      onClick={handleClick}
    >
      <div className="w-8 h-8 rounded-full bg-[#b3afff] flex items-center justify-center">
        <Plus className="w-5 h-5 text-black" />
      </div>
      <span>Create Scene</span>
    </button>
  );
}

export default CreateScene;
