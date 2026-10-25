import { Context } from "@/prisma/context";
import { t } from "@/messages";

export const Query = {
  hello: (_parent: unknown, _args: unknown, context: Context) => t("info.GRAPHQL_HELLO", {}, context.locale),
  
  // The signed-in user, or null without a valid bearer token
  me: (_parent: unknown, _args: unknown, context: Context) => context.user ?? null,

  users: async (parent: any, args: any, context: any) => {
    // TODO: Implement user listing
    return [];
  },
};
