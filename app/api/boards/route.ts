import { requireUser } from "@/app/lib/auth";
import { newBoard } from "@/app/lib/newBoard";
import { prisma } from "@/app/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function GET() {
  const { userId } = await requireUser();

  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const boards = await prisma.board.findMany({
    where: {
      ownerId: userId,
    },
    select: {
      id: true,
      sceneJson: true,
      updatedAt: true,
      title: true,
    },
  });
  if (!boards || boards.length === 0) {
    return NextResponse.json({ error: "Boards not found",errorCode:"bnf_001" }, { status: 201 });
  }
  return NextResponse.json(boards);   
}

export async function POST(request: NextRequest) {
  const { userId } = await requireUser();

  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const newBoardRec = await prisma.board.create({
    data: {
      ownerId: userId,
      sceneJson: JSON.stringify({
        ...newBoard,
      }),
      title: "New Board",
    },
  });
  return NextResponse.json({ id: newBoardRec.id });
}
