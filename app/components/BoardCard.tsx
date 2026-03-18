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

export function BoardCard({
  title,
  lastEdited,
  canvasUrl,
  slug,
}: BoardCardProps) {
  ``;
  return (
    <Link
      href={`/board/${slug}`}
      className="block rounded-2xl border border-transparent hover:border-[#a798ee] transition-all duration-200 overflow-hidden p-3"
    >
      <div className="relative aspect-4/3 overflow-hidden flex items-center justify-between flex-col rounded-xl bg-[#edeaf8]">
        <div className="w-full flex-1 grid place-items-center p-3">
          {/* <img
            className="max-h-full w-full rounded-lg border border-[#ddd8ec] object-cover"
            src={canvasUrl || "hello.png"}
            alt="Board preview"
          /> */}
        </div>
        <div className="bg-[#ddd8ef]/70 rounded-lg relative w-full">
          <div className="px-3">
            <h3 className="font-semibold text-[#211d33] mb-1 truncate">
              {title}
            </h3>
            <p className="text-xs text-[#3b3552]">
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
