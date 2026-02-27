import { auth } from "@clerk/nextjs/server";
import { prisma } from "@/app/lib/prisma";
import { starterBoard } from "./starterBoard";

export async function requireUser() {
  const { userId } = await auth();

  if (!userId) {
    console.log("user not found in auth");
    throw new Error("Unauthorized");
  }

  //ensure user exists in db
  let user = await prisma.user.findUnique({
    where: {
      clerkId: userId,
    },
  });
  if (!user) {
    console.log("user not found adding to db");
    user = await prisma.user.create({
      data: {
        clerkId: userId,
      },
    });
    console.log("adding starter board for new user");
    const newBoard = await prisma.board.create({
      data: {
        ownerId: userId,
        sceneJson: JSON.stringify({ ...starterBoard }),
        title: "Welcome to Blue Board!",
      },
    });
    console.log("added started board for new user", newBoard.title);
    console.log("added user");
  }
  return { userId, user };
}
