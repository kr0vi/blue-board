import Link from "next/link";
import Image from "next/image";

interface BoardCardProps {
  id: string;
  title: string;
  lastEdited: string;
  thumbnailUrl?: string;
}

export function BoardCard({
  id,
  title,
  lastEdited,
  thumbnailUrl,
}: BoardCardProps) {
  return (
    <Link
      href={`/board/${id}`}
      className="block rounded-lg hover:border-2 border-[#b3afff]  overflow-hidden p-4 transition-all duration-20"
    >
      <div className="relative aspect-4/3 overflow-hidden flex items-center justify-center ">
        <div className="bg-black w-[90%] h-[90%] rounded-lg"></div>
      </div>
      <div className=" mx-auto w-[90%]">
        <h3 className="font-semibold text-gray-900 mb-1">{title}</h3>
        <p className="text-xs text-gray-500">Last edited: {lastEdited}</p>
      </div>
    </Link>
  );
}
