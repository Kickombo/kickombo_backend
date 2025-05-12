import { PrismaClient, User } from "@prisma/client";
import { PubSub } from "graphql-subscriptions";
import prisma from "@/prisma/client";
import pubsub from "@/prisma/pubsub";

export interface Context {
  prisma: PrismaClient;
  pubsub: PubSub;
  user?: User;
}

export const createContext = async (_req: any, _res: any): Promise<Context> => {
  return {
    prisma,
    pubsub
  };
};
