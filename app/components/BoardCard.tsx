"use client";
import { Trash2 } from "lucide-react";
import Link from "next/link";
import { getRelativeTime } from "../lib/timeUtils";
import { useState } from "react";

interface BoardCardProps {
  title: string;
  lastEdited: string;
  canvasUrl?: string;
  slug: string;
}

export function BoardCard({  title, lastEdited, canvasUrl,slug }: BoardCardProps) {
  ``;
  return (
    <Link
      href={`/board/${slug}`}
      className="block rounded-lg hover:border-[#b3afff] border-[#b3afff]/0 transition-all duration-200    border-2 overflow-hidden p-4"
    >
      <div className="relative aspect-4/3 overflow-hidden flex items-center justify-between flex-col bg-blue-300 ">
        <div className=" w-full flex-1">
        <img src={canvasUrl || "hello.png"} alt="preview here" />
        </div>
        <div className="bg-[#b3afff]/30 rounded-lg relative  w-full ">
          <div className="px-3">
            <h3 className="font-semibold text- text-gray-900 mb-1">{title}</h3>
            <p className="text-xs text-gray-800 text-">
              Last edited: {getRelativeTime(lastEdited)}
            </p>
          </div>
          {/* <div className="absolute right-5 top-5 rounded-full bg-white z-100 ">
            <Trash2 className="scale-60" />
          </div> */}
        </div>
      </div>
    </Link>
  );
}
