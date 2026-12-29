import { AppError, ErrorCode } from "@/errors";
import { GraphQLContext } from "@/shared/graphql";
import { RealtimeHub } from "@/shared/realtime";
import { CreateKick, CreateKickInput, DeleteKick, Engage, GetThread, KickViews, liveThreadTopic } from "../application";
import { ReactionCounts, ReactionType } from "../domain";

export interface KickUseCases {
  create: CreateKick;
  remove: DeleteKick;
  views: KickViews;
  thread: GetThread;
  engage: Engage;
}

const signedIn = (context: GraphQLContext): string => {
  if (!context.user) throw new AppError(ErrorCode.AUTH_TOKEN_MISSING);
  return context.user.id;
};

/** GraphQL transport for kicks: reads arguments, calls a use case */
export const kickResolvers = (useCases: KickUseCases, hub: RealtimeHub) => {
  // Runs an engagement action, then returns the kick as the viewer now sees it
  const engaged = async (context: GraphQLContext, kickId: string, action: (userId: string) => Promise<void>) => {
    const userId = signedIn(context);
    await action(userId);
    return (await useCases.views.byIds([kickId], userId))[0];
  };

  return {
    Query: {
      kick: async (_: unknown, { id }: { id: string }, context: GraphQLContext) =>
        (await useCases.views.byIds([id], context.user?.id))[0] ?? null,
      thread: (_: unknown, args: { id: string; first?: number; after?: string }, context: GraphQLContext) =>
        useCases.thread.execute(args.id, { first: args.first, after: args.after }, context.user?.id),
    },
    Mutation: {
      createKick: async (_: unknown, { input }: { input: CreateKickInput }, context: GraphQLContext) => {
        const userId = signedIn(context);
        const kick = await useCases.create.execute(userId, input);
        return (await useCases.views.byIds([kick.id], userId))[0];
      },
      deleteKick: async (_: unknown, { id }: { id: string }, context: GraphQLContext) => {
        await useCases.remove.execute(signedIn(context), id);
        return true;
      },
      react: (_: unknown, args: { kick_id: string; type: ReactionType }, context: GraphQLContext) =>
        engaged(context, args.kick_id, (userId) => useCases.engage.react(userId, args.kick_id, args.type)),
      unreact: (_: unknown, args: { kick_id: string }, context: GraphQLContext) =>
        engaged(context, args.kick_id, (userId) => useCases.engage.unreact(userId, args.kick_id)),
      rekick: (_: unknown, args: { kick_id: string }, context: GraphQLContext) =>
        engaged(context, args.kick_id, (userId) => useCases.engage.rekick(userId, args.kick_id)),
      undoRekick: (_: unknown, args: { kick_id: string }, context: GraphQLContext) =>
        engaged(context, args.kick_id, (userId) => useCases.engage.undoRekick(userId, args.kick_id)),
    },
    Subscription: {
      liveThreadKick: {
        subscribe: (_: unknown, { match_id }: { match_id: string }) => hub.iterator(liveThreadTopic(match_id)),
        resolve: (kick: unknown) => kick,
      },
    },
    ReactionCounts: {
      like: (r: ReactionCounts) => r.LIKE,
      agree: (r: ReactionCounts) => r.AGREE,
      disagree: (r: ReactionCounts) => r.DISAGREE,
      hot_take: (r: ReactionCounts) => r.HOT_TAKE,
    },
  };
};
