"use client";
import { Eraser, SquareArrowOutUpRight, Trash } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

function DashboardButton({props}:{props:{handleClearScene:()=>void,handleDeleteScene:()=>void,handleShareScene:()=>void}}) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <div className="absolute flex items-center justify-center gap-3 top-5 left-5 select-none z-100 ">
        <div
          className="bg-[#ffffff00] backdrop-blur-sm border border-[#49494da6] cursor-pointer p-2 rounded-lg text-[#8c8c95] text-sm hover:bg-[#36363f] transition-colors duration-100"
          onClick={() => {
            setIsOpen(!isOpen);
          }}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M4 5h16" />
            <path d="M4 12h16" />
            <path d="M4 19h16" />
          </svg>
        </div>

        <Link href="/dashboard">
          <button className=" bg-[#ffffff00] backdrop-blur-sm border border-[#49494da6] cursor-pointer  text-gray-100 rounded-lg px-4 py-2.5 text-sm hover:bg-[#36363f] transition-colors duration-100">
            Dashboard
          </button>
        </Link>
      </div>
      {isOpen && (
        <div className="absolute top-18 rounded-lg left-5 z-100 bg-[#ffffff00] backdrop-blur-sm border border-[#49494da6]  flex flex-col items-start py-3 px-3 w-38 justify-evenly   gap-2">
          <div
            className="flex items-center gap-2 cursor-pointer  w-full pb-2"
            onClick={props?.handleClearScene}
          >
            <Eraser className="text-[#8c8c95]" size={16} />
            <p className="text-[14px] text-white">Clear Board</p>
          </div>
          <div
            className="flex items-center gap-2  w-full pb-2 cursor-pointer"
            onClick={() => {
              console.log("delete board");
              props.handleDeleteScene();
            }}
          >
            <Trash className="text-[#8c8c95]" size={16} />
            <p className="text-[14px] text-white select-none">Delete Board</p>
          </div>
          <div
            className="flex items-center gap-2 cursor-pointer  w-full"
            onClick={props?.handleShareScene}
          >
            <SquareArrowOutUpRight className="text-[#8c8c95]" size={16} />
            <p className="text-[14px] text-white">Share</p>
          </div>
        </div>
      )}
    </>
  );
}

export default DashboardButton;
