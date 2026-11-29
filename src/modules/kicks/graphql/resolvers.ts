import { AppError, ErrorCode } from "@/errors";
import { GraphQLContext } from "@/shared/graphql";
import { CreateKick, CreateKickInput, DeleteKick, GetThread, KickViews } from "../application";
import { ReactionCounts } from "../domain";

export interface KickUseCases {
  create: CreateKick;
  remove: DeleteKick;
  views: KickViews;
  thread: GetThread;
}

const signedIn = (context: GraphQLContext): string => {
  if (!context.user) throw new AppError(ErrorCode.AUTH_TOKEN_MISSING);
  return context.user.id;
};

/** GraphQL transport for kicks: reads arguments, calls a use case */
export const kickResolvers = (useCases: KickUseCases) => ({
  Query: {
    kick: async (_: unknown, { id }: { id: string }) => (await useCases.views.byIds([id]))[0] ?? null,
    thread: (_: unknown, args: { id: string; first?: number; after?: string }) =>
      useCases.thread.execute(args.id, { first: args.first, after: args.after }),
  },
  Mutation: {
    createKick: async (_: unknown, { input }: { input: CreateKickInput }, context: GraphQLContext) => {
      const kick = await useCases.create.execute(signedIn(context), input);
      return (await useCases.views.byIds([kick.id]))[0];
    },
    deleteKick: async (_: unknown, { id }: { id: string }, context: GraphQLContext) => {
      await useCases.remove.execute(signedIn(context), id);
      return true;
    },
  },
  ReactionCounts: {
    like: (r: ReactionCounts) => r.LIKE,
    agree: (r: ReactionCounts) => r.AGREE,
    disagree: (r: ReactionCounts) => r.DISAGREE,
    hot_take: (r: ReactionCounts) => r.HOT_TAKE,
  },
});
