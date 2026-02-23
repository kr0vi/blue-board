import { auth } from "@clerk/nextjs/server";
import { prisma } from "@/app/lib/prisma";


export async function requireUser() {
    
    const {userId} = await auth();

    if(!userId){
        throw new Error("Unauthorized");
    }

    //ensure user exists in db
    let user = await prisma.user.findUnique({
        where: {
            clerkId: userId,
        },
    });
    if(!user){
        user = await prisma.user.create({
            data:{
                clerkId: userId,
            }
        })
    }
    return {userId, user};
}