import { Context } from "@/prisma/context";
import { t } from "@/messages";

export const Query = {
  hello: (_parent: unknown, _args: unknown, context: Context) => t("info.GRAPHQL_HELLO", {}, context.locale),
  
  me: async (parent: any, args: any, context: any) => {
    // TODO: Implement user authentication context
    return {
      id: "1",
      username: "soccerfan",
      email: "fan@kickombo.com",
      credibility_score: 0,
    };
  },
  
  users: async (parent: any, args: any, context: any) => {
    // TODO: Implement user listing
    return [];
  },
};
