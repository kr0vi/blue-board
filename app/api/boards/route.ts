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
