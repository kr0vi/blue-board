"use client";

//@ts-ignore
import "@excalidraw/excalidraw/index.css";
//@ts-ignore
import "@/app/excalidrawEmbed.css";
import dynamic from "next/dynamic";
import axios from "axios";
import { use, useEffect, useState } from "react";
import Link from "next/link";

const Excalidraw = dynamic(
  async () => (await import("@excalidraw/excalidraw")).Excalidraw,
  { ssr: false },
);

function page({ params }: { params: Promise<{ id: string }> }) {
  const [initialData, setInitialData] = useState(null);
  const boardSlug = use(params).id;

  useEffect(() => {
    const fetchData = async () => {
      const { data } = await axios.get(
        `${process.env.NEXT_PUBLIC_BASE_URL}/api/share/${boardSlug}`,
      );
      const init = JSON.parse(data.data.sceneJson);
      setInitialData(init);
    };
    fetchData();
  }, [boardSlug]);

  if (!initialData) {
    return (
      <div className="w-screen h-screen bg-black flex items-center justify-center text-white">
        Loading...
      </div>
    );
  }

  return (
    <div className="relative w-screen h-screen bg-black overflow-hidden">
      {/* Main Excalidraw Canvas */}
      <div className="w-screen h-screen custom-styles">
        <Excalidraw
          initialData={initialData}
          viewModeEnabled
          theme="dark"
          renderTopRightUI={() => null}
        />
      </div>
    </div>
  );
}

export default page;
