import { PrismaClient } from "@prisma/client";

export const prisma = new PrismaClient();
// Optional: Add a global variable to prevent multiple instances of PrismaClient in development
