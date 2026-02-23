"use client";

import axios from "axios";
import { BoardCard } from "../components/BoardCard";
import { useEffect, useState } from "react";

async function fetchBoards() {
  try {
    const response = await axios.get("http://localhost:3000/api/boards");
    console.log("Boards data:", response.data);
    return response.data;
  } catch (error) {
    console.error("Error fetching boards:", error);
  }
}

interface Board {
  id: string;
  sceneJson: string;
  updatedAt: string;
  title: string;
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
    return <div>Loading...</div>;
  }
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {boards.map((board) => (
        <BoardCard
          key={board.id}
          id={board.id}
          title={board.title}
          lastEdited={board.updatedAt}
        />
      ))}
    </div>
  );
}

export default DashboardGrid;
