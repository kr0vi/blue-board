import { prisma } from "@/app/lib/prisma";
import { currentUser } from "@clerk/nextjs/server";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req: NextRequest) {
  const userId = (await currentUser())?.id;
  const { id } = await req.json();
  if (!userId) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }
  const foundBoard = await prisma.board.findFirst({
    where: {
      ownerId: userId,
      id: id,
    },
  });
  if (!foundBoard) {
    return NextResponse.json({ message: "board not found" }, { status: 404 });
  }
  return NextResponse.json(
    { sceneJson: foundBoard.sceneJson },
    { status: 200 },
  );
}

export async function PUT(req: NextRequest) {
  const { title, newSceneJson } = await req.json();
  const userId = (await currentUser())?.id;
  const { id } = await req.json();
  if (!userId) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  } else if (!title || !newSceneJson) {
    return NextResponse.json(
      { message: "invalid board data" },
      { status: 402 },
    );
  }
  await prisma.board.update({
    where: {
      ownerId: userId,
      id: id,
    },
    data:{
        sceneJson:newSceneJson,
        title
    }
  });
}
