import { prisma } from "@/app/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req:NextRequest, {params}:{params:Promise<{id:string}>}){
    const {id :boardId} = await params;
    const foundBoard = await prisma.board.findFirst({
        where:{
            id:boardId
        }
    })
    if(!foundBoard){
        return new Response("board not found", {status:404})
    }
    return NextResponse.json({success:true,message:"board found",data:{sceneJson:foundBoard.sceneJson,title:foundBoard.title}})
}