import { PrismaClient } from "@/prisma/generated/client";
import { PubSub } from "graphql-subscriptions";
import prisma from "@/prisma/client";
import pubsub from "@/prisma/pubsub";
import { AuthUser } from "@/interfaces";

export interface Context {
  prisma: PrismaClient;
  pubsub: PubSub;
  user?: AuthUser;
}

export const createContext = async (user?: AuthUser): Promise<Context> => {
  return {
    prisma,
    pubsub,
    user,
  };
};
