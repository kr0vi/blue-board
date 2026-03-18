"use client";

import axios from "axios";
import { BoardCard } from "../components/BoardCard";
import { useEffect, useState } from "react";

async function fetchBoards() {
  try {
    const response = await axios.get("/api/boards");
    // console.log("Boards data:", response.data);
    if (response.data.errorCode === "bnf_001") {
      return [];
    }
    return response.data;
  } catch (error) {
    // console.error("Error fetching boards:", error);
  }
}

interface Board {
  id: string;
  sceneJson: string;
  updatedAt: string;
  title: string;
  slug: string;
}

function DashboardGrid() {
  const [boards, setBoards] = useState<Board[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    fetchBoards().then((boards) => {
      setBoards(boards);
      setLoading(false);
    });
  }, []);

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 ">
        {[...Array(8)].map((_, index) => (
          <div
            key={index}
            className="block rounded-2xl border border-[#d4d0e6] bg-white/60 overflow-hidden p-4 animate-pulse"
          >
            <div className="relative aspect-4/3 overflow-hidden flex items-center justify-center rounded-xl bg-[#ece9f8]">
              <div className="bg-[#d6d2e7] w-[86%] h-[86%] rounded-lg"></div>
            </div>
            <div className="mx-auto w-[90%] mt-2">
              <div className="h-5 bg-[#d6d2e7] rounded mb-2 w-3/4"></div>
              <div className="h-3 bg-[#e3e0ef] rounded w-1/2"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 bg-[#d4c5ff]/30 border border-white p-6 rounded-2xl">
      {boards.length === 0 ? (
        <div className="col-span-full text-center text-[#3a3550] py-14 rounded-2xl border border-dashed border-[#c8c3dd] bg-white/40">
          No boards yet. Create your first board to get started.
        </div>
      ) : (
        boards.map((board) => (
          <BoardCard
            key={board.id}
            slug={board.slug}
            title={board.title}
            lastEdited={board.updatedAt}
          />
        ))
      )}
    </div>
  );
}

export default DashboardGrid;
