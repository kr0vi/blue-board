"use client";
import { Trash2 } from "lucide-react";
import Link from "next/link";
import { getRelativeTime } from "../lib/timeUtils";

interface BoardCardProps {
  id: string;
  title: string;
  lastEdited: string;
}

export function BoardCard({ id, title, lastEdited }: BoardCardProps) {
  ``;
  return (
    <Link
      href={`/board/${id}`}
      className="block rounded-lg hover:border-[#b3afff] border-[#b3afff]/0 transition-all duration-200    border-2 overflow-hidden p-4"
    >
      <div className="relative aspect-4/3 overflow-hidden flex items-center justify-center ">
        <div className="bg-[#b3afff]/30 w-[90%] h-[90%] rounded-lg relative flex items-center justify-center">
          <div className=" mx-auto w-[90%]">
            <h3 className="font-semibold text-center text-gray-900 mb-1">
              {title}
            </h3>
            <p className="text-xs text-gray-800 text-center">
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
