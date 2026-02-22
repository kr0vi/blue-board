import { prisma } from "@/app/lib/prisma";
import { currentUser } from "@clerk/nextjs/server";
import { NextRequest, NextResponse } from "next/server";

export async function GET() {
  const userId = (await currentUser())?.id;

  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const boards = await prisma.board.findMany({
    where: {
      ownerId: userId,
    },
  });
  if (!boards) {
    return NextResponse.json({ error: "Boards not found" }, { status: 404 });
  }
  return NextResponse.json(boards);
}

export async function POST(request: NextRequest) {
  const userId = (await currentUser())?.id;

  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const newBoard = await prisma.board.create({
    data: {
      ownerId: userId,
      sceneJson: JSON.stringify({
        sampleJson: "This is a sample JSON for the board scene.",
      }),
    },
  });
  return NextResponse.json({ id: newBoard.id, sceneJson: newBoard.sceneJson });
}
