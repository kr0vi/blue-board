"use client";

import axios from "axios";
import { BoardCard } from "../components/BoardCard";
import { useEffect, useState } from "react";

async function fetchBoards(recent:boolean) {

  if (recent){
      try {
    const response = await axios.get("/api/boards?recent=true");
    // console.log("Boards data:", response.data);
    if (response.data.errorCode === "bnf_001") {
      return [];
    }
    return response.data;
  } catch (error) {
    // console.error("Error fetching boards:", error);
  }
  }
  else{
  try {
    const response = await axios.get("/api/boards");
    // console.log("Boards data:", response.data);
    if (response.data.errorCode === "bnf_001") {
      return [];
    }
    return response.data;
  } catch (error) {
    // console.error("Error fetching boards:", error);
  }}
}

interface Board {
  id: string;
  sceneJson: string;
  updatedAt: string;
  title: string;
  slug: string;
}

function DashboardGrid({recent=false}:{recent?:boolean}) {
  const [boards, setBoards] = useState<Board[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    fetchBoards(recent).then((boards) => {
      setBoards(boards || []);
      setLoading(false);
    });
  }, []);

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {[...Array(8)].map((_, index) => (
          <div
            key={index}
            className="block rounded-2xl border border-white/10 bg-white/5 overflow-hidden p-4 animate-pulse"
          >
            <div className="relative aspect-4/3 overflow-hidden flex items-center justify-center rounded-xl bg-white/5">
              <div className="bg-white/10 w-[86%] h-[86%] rounded-lg"></div>
            </div>
            <div className="mx-auto w-[90%] mt-3">
              <div className="h-5 bg-white/10 rounded mb-2 w-3/4"></div>
              <div className="h-3 bg-white/5 rounded w-1/2"></div>
            </div>
          </div>
        ))}
      </div>
    );
  }
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {boards.length === 0 ? (
        <div className="col-span-full text-center text-white/50 py-16 rounded-2xl border border-dashed border-white/10 bg-white/5 flex flex-col items-center justify-center">
          <div className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center mb-4">
            <div className="w-6 h-6 border-2 border-white/20 rounded-md"></div>
          </div>
          <p className="text-lg font-medium text-white/80">No boards yet</p>
          <p className="text-sm mt-1">Create your first board to get started.</p>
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
