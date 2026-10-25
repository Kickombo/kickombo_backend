import { PrismaClient } from "@/prisma/generated/client";
import { PubSub } from "graphql-subscriptions";
import prisma from "@/prisma/client";
import pubsub from "@/prisma/pubsub";
import { AuthUser } from "@/interfaces";
import { DEFAULT_LOCALE, Locale } from "@/messages";

export interface Context {
  prisma: PrismaClient;
  pubsub: PubSub;
  user?: AuthUser;
  locale: Locale;
}

export const createContext = async (user?: AuthUser, locale: Locale = DEFAULT_LOCALE): Promise<Context> => {
  return {
    prisma,
    pubsub,
    user,
    locale,
  };
};
