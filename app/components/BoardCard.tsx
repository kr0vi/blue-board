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
  return (
    <Link
      href={`/board/${slug}`}
      className="block rounded-2xl border border-white/5 bg-white/5 hover:bg-white/10 hover:border-white/20 transition-all duration-300 overflow-hidden p-3 group"
    >
      <div className="relative aspect-4/3 overflow-hidden flex items-center justify-between flex-col rounded-xl bg-[#1c1c1c] border border-white/5 group-hover:border-white/10 transition-colors">
        <div className="w-full flex-1 grid place-items-center p-3">
          {/* <img
            className="max-h-full w-full rounded-lg border border-white/10 object-cover opacity-80 group-hover:opacity-100 transition-opacity"
            src={canvasUrl || "hello.png"}
            alt="Board preview"
          /> */}
        </div>
        <div className="bg-white/5 backdrop-blur-sm rounded-lg relative w-full border-t border-white/5">
          <div className="p-3">
            <h3 className="font-medium text-white/90 mb-1 truncate group-hover:text-white transition-colors">
              {title}
            </h3>
            <p className="text-xs text-white/50 group-hover:text-white/60 transition-colors">
              Last edited: {getRelativeTime(lastEdited)}
            </p>
          </div>
          {/* <div className="absolute right-3 top-3 rounded-full bg-black/50 p-1.5 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-500/80 z-10">
            <Trash2 className="w-4 h-4 text-white" />
          </div> */}
        </div>
      </div>
    </Link>
  );
}
