import { prisma } from "@/app/lib/prisma";
import { NextRequest, NextResponse } from "next/server";

export async function GET(req:NextRequest, {params}:{params:Promise<{id:string}>}){
    const {id :boardId} = await params;
    console.log("fetching board with id:",boardId)
    try{
    const foundBoard = await prisma.publicBoard.findFirst({
        where:{
            id:boardId
        }
    })
    if(!foundBoard){
        return NextResponse.json({success:false,message:"board not found"}, {status:404})
    }
    return NextResponse.json({success:true,message:"board found",data:{sceneJson:foundBoard.sceneJson,title:foundBoard.title}})
}
catch(err){
    console.log("error fetching board:",err)
    return NextResponse.json({success:false,message:"error fetching board"}, {status:500})
}}