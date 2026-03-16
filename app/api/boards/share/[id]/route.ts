import { prisma } from "@/app/lib/prisma";
import { currentUser } from "@clerk/nextjs/server";
import { NextRequest, NextResponse } from "next/server";

export async function POST(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { id: boardId } = await params;
  const currenUser = await currentUser();
  if (!currenUser) {
    return NextResponse.json(
      { success: false, message: "Unauthorized" },
      { status: 401 },
    );
  }
  const userId = currenUser.id;
  const getBoard = await prisma.board.findFirst({
    where: {
      id: boardId,
      ownerId: userId,
    },
  });
  if (!getBoard) {
    return NextResponse.json(
      { success: false, message: "board not found" },
      { status: 404 },
    );
  }
  const boardAdded = await prisma.publicBoard.create({
    data: {
      sceneJson: getBoard.sceneJson,
      title: getBoard.title,
    },
  });
  return NextResponse.json({
    success: true,
    message: "board shared successfully",
    data: { link: `${process.env.NEXT_PUBLIC_BASE_URL}/share/${boardAdded.id}` },
  });
}
