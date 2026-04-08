import { requireUser } from "@/app/lib/auth";
import { newBoard } from "@/app/lib/newBoard";
import { prisma } from "@/app/lib/prisma";
import slugGenerator from "@/app/lib/slugs";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
   const searchParams = request.nextUrl.searchParams;
  const recent = searchParams.get('recent')
  const { userId } = await requireUser();

  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  let boards = []
  if (recent){
      boards = await prisma.board.findMany({
    where: {
      ownerId: userId,
    },
    select: {
      id: true,
      sceneJson: true,
      updatedAt: true,
      title: true,
      slug: true,
    },
    orderBy:{
      updatedAt: "desc"
    }
  });
  }
  else{
   boards = await prisma.board.findMany({
    where: {
      ownerId: userId,
    },
    select: {
      id: true,
      sceneJson: true,
      updatedAt: true,
      title: true,
      slug: true,
    }
  });
}
  if (!boards || boards.length === 0) {
    return NextResponse.json(
      { error: "Boards not found", errorCode: "bnf_001" },
      { status: 201 },
    );
  }
  return NextResponse.json(boards);
}

export async function POST(request: NextRequest) {
  const { userId } = await requireUser();

  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  let flag = false;
  let slug = "";
  while (!flag) {
    slug = slugGenerator();
    const alreadyExists = await prisma.slugs.findFirst({
      where: {
        slug,
      },
    });
    if (!alreadyExists) {
      flag = true;
      await prisma.slugs.create({
        data: {
          slug,
        },
      });
    }
  }

  const newBoardRec = await prisma.board.create({
    data: {
      ownerId: userId,
      sceneJson: JSON.stringify({
        ...newBoard,
      }),
      title: "New Board",
      slug,
    },
  });
  return NextResponse.json({ slug: newBoardRec.slug });
}
