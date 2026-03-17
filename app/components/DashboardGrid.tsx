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
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[...Array(8)].map((_, index) => (
          <div
            key={index}
            className="block rounded-lg border border-gray-200 overflow-hidden p-4 animate-pulse"
          >
            <div className="relative aspect-4/3 overflow-hidden flex items-center justify-center">
              <div className="bg-gray-300 w-[90%] h-[90%] rounded-lg"></div>
            </div>
            <div className="mx-auto w-[90%] mt-2">
              <div className="h-5 bg-gray-300 rounded mb-2 w-3/4"></div>
              <div className="h-3 bg-gray-200 rounded w-1/2"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {boards.length === 0 ? (
        <div className="col-span-full text-center text-gray-500 py-12">
          No boards available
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
