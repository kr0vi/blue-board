import { requireUser } from "@/app/lib/auth";
import { prisma } from "@/app/lib/prisma";
import { currentUser } from "@clerk/nextjs/server";
import { NextRequest, NextResponse } from "next/server";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { userId } = await requireUser();
  const { id:slug } = await params;

  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const foundBoard = await prisma.board.findFirst({
    where: {
      ownerId: userId,
      slug
    },
  });
  if (!foundBoard) {
    return NextResponse.json({ message: "board not found" }, { status: 404 });
  }
  return NextResponse.json({
    sceneJson: foundBoard.sceneJson,
    title: foundBoard.title,
    status: 200,
  });
}

export async function PUT(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  const { userId } = await requireUser();
  const { title, newSceneJson } = await req.json();
  const { id:slug } = await params;

  if (!userId) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  } else if (!title || !newSceneJson) {
    return NextResponse.json(
      { message: "invalid board data" },
      { status: 402 },
    );
  }
  await prisma.board.update({
    where: {
      ownerId: userId,
      slug,
    },
    data: {
      sceneJson: newSceneJson,
      title,
    },
  });
  return NextResponse.json({ message: "board updated" }, { status: 200 });
}


export async function DELETE(req:NextRequest,{params}:{params:Promise<{id:string}>}){
  const { userId } = await requireUser();
  const { id:slug } = await params;
  if(!userId){
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  await prisma.board.delete({
    where: {
      slug,
      ownerId: userId,
    },
  });
  return NextResponse.json({ message: "board deleted" }, { status: 200 });
}