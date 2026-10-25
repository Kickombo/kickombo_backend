import { User as PrismaUser } from "@/prisma/generated/client";

// The signed-in user attached to a request; never carries the password hash
export type AuthUser = Omit<PrismaUser, "password">;
