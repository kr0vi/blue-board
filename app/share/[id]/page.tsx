"use client";

//@ts-ignore
import "@excalidraw/excalidraw/index.css";
//@ts-ignore
import "@/app/excalidrawOverrides.css";
import dynamic from "next/dynamic";
import axios from "axios";
import { use, useEffect, useState } from "react";
import Link from "next/link";

const Excalidraw = dynamic(
  async () => (await import("@excalidraw/excalidraw")).Excalidraw,
  { ssr: false },
);

const BASE_URL = process.env.NEXT_PUBLIC_BASE_URL || "https://blue.krovi.dev";

function page({ params }: { params: Promise<{ id: string }> }) {
  const [initialData, setInitialData] = useState(null);
  const [title, setTitle] = useState(null);
  const [shareUrl, setShareUrl] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const boardSlug = use(params).id;

  useEffect(() => {
    const fetchData = async () => {
      const { data } = await axios.get(
        `${BASE_URL}/api/share/${boardSlug}`,
      );
      const init = JSON.parse(data.data.sceneJson);
      setInitialData(init);
      setTitle(data.data.title);
      setShareUrl(`${BASE_URL}/share/${boardSlug}`);
    };
    fetchData();
  }, [boardSlug]);

  const handleCopyLink = async () => {
    if (shareUrl) {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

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

      {/* Top Header Bar */}
      <div className="absolute top-0 left-0 right-0 pointer-events-none z-40">
        <div className="px-6 py-4 flex items-center justify-between pointer-events-auto">
          {/* Left Side - Navigation */}
          <Link href="/dashboard">
            <button className="flex bg-white/5   border border-white/5 hover:bg-white/10 hover:border-white/20 transition-all duration-200 items-center cursor-pointer gap-2 bg-[#ffffff00] backdrop-blur-sm border border-[#49494da6] text-white rounded-lg px-4 py-2.5 text-sm transition-all duration-200">
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M10 19l-7-7m0 0l7-7m-7 7h18"
                />
              </svg>
              Back to Dashboard
            </button>
          </Link>

          {/* Right Side - Board Info and Actions */}
          <div className="flex items-center gap-3">
            {/* Board Status Badge */}
            <div className="flex items-center gap-2  backdrop-blur-smrounded-lg px-4 py-2.5  bg-white/5   border border-white/5 hover:bg-white/10 hover:border-white/20 transition-all duration-200">
              <div className="w-2 h-2 bg-white rounded-full"></div>
              <span className="text-sm font-medium">
                Read-only
              </span>
            </div>

            {/* Copy Link Button */}
            <button
              onClick={handleCopyLink}
              className="bg-[#ffffff00] backdrop-blur-sm cursor-pointer border border-[#49494da6] text-white rounded-lg px-4 py-2.5 text-sm font-medium transition-all duration-200 flex items-center gap-2"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.658 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
                />
              </svg>
              {copied ? "Copied!" : "Share"}
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Info Bar */}
      <div className="absolute bottom-0 left-0 right-0 pointer-events-none z-40">
        <div className="px-6 py-6 pointer-events-auto">
          <div className="flex items-end justify-between max-w-5xl">
            {/* Title and Shared Info */}
            <div className="space-y-2">
              <h1 className="text-3xl font-bold text-white tracking-tight">
                {title || "Untitled Board"}
              </h1>
              <p className="text-gray-400 text-sm">
                This is a shared board. You can view but cannot edit.
              </p>
            </div>

            {/* Board Stats or Actions */}
            <div className="flex items-center gap-4 text-white text-sm">
              <div className="flex items-center gap-2 bg-white backdrop-blur-sm border border-[#49494da6] rounded-lg px-3 py-2">
                <svg
                  className="w-4 h-4 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                  />
                </svg>
                <span>View only</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default page;
