import { AppError, ErrorCode } from "@/errors";
import { BatchLoader, GraphQLContext } from "@/shared/graphql";
import { RealtimeHub } from "@/shared/realtime";
import { ReadNotifications } from "../application";
import { NotificationFilter, NotificationView } from "../domain";
import { KickCards, MatchCards, People } from "../ports";

export const notificationTopic = (userId: string) => `notifications:${userId}`;

const signedIn = (context: GraphQLContext): string => {
  if (!context.user) throw new AppError(ErrorCode.AUTH_TOKEN_MISSING);
  return context.user.id;
};

const byId = <T extends { id: string }>(rows: T[]) => new Map(rows.map((r) => [r.id, r]));

/** GraphQL transport for notifications */
export const notificationResolvers = (read: ReadNotifications, hub: RealtimeHub, people: People, kicks: KickCards, matches: MatchCards) => {
  const actors = new BatchLoader(async (ids: string[]) => byId(await people.summaries(ids)));
  const matchLoader = new BatchLoader(async (ids: string[]) => byId(await matches.byIds(ids)));

  return {
    Notification: {
      actor: (n: NotificationView) => (n.actor_id ? actors.load(n.actor_id) : null),
      // As the recipient sees it (their reaction, their rekick)
      kick: async (n: NotificationView) => (n.kick_id ? ((await kicks.views([n.kick_id], n.recipient_id))[0] ?? null) : null),
      match: (n: NotificationView) => (n.match_id ? matchLoader.load(n.match_id) : null),
      read: (n: NotificationView) => n.read_at !== null,
      created_at: (n: NotificationView) => new Date(n.created_at).toISOString(),
    },
    Query: {
      notifications: (_: unknown, args: { filter?: NotificationFilter; first?: number; after?: string }, context: GraphQLContext) =>
        read.list(signedIn(context), args.filter ?? "ALL", args),
      unreadNotificationCount: (_: unknown, __: unknown, context: GraphQLContext) => read.unreadCount(signedIn(context)),
    },
    Mutation: {
      markNotificationsRead: (_: unknown, __: unknown, context: GraphQLContext) => read.markAllRead(signedIn(context)),
    },
    Subscription: {
      notificationAdded: {
        subscribe: (_: unknown, __: unknown, context: GraphQLContext) => hub.iterator(notificationTopic(signedIn(context))),
        resolve: (n: NotificationView) => n,
      },
    },
  };
};
