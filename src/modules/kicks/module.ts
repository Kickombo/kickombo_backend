import { PrismaClient } from "@/prisma/generated/client";
import { EventBus } from "@/shared/events";
import { GraphQLModule } from "@/shared/graphql";
import { RealtimeHub } from "@/shared/realtime";
import { Settings } from "@/shared/settings";
import { CreateKick, DeleteKick, Engage, GetThread, KickViews, LiveThreadRelay } from "./application";
import { KickView } from "./domain";
import type { CreateKickInput } from "./application";
import { kickResolvers, kickTypeDefs } from "./graphql";
import { PrismaEngagementRepository, PrismaKickRepository } from "./infrastructure";
import { KickMedia, MatchLookup, People } from "./ports";
import { Throttle } from "@/shared/ratelimit";

export interface KicksDependencies {
  prisma: PrismaClient;
  events: EventBus;
  settings: Settings;
  media: KickMedia;
  people: People;
  matches: MatchLookup;
  hub: RealtimeHub;
  throttle: Throttle;
}

/** What the rest of the app gets from the kicks module */
export interface KicksModule {
  graphql: GraphQLModule;
  /** Kicks as clients see them, in the order given; the feeds module renders through this */
  views(ids: string[], viewerId?: string): Promise<KickView[]>;
  /** For the predictions feature: post a PREDICTION kick; returns its id */
  postPrediction(authorId: string, input: CreateKickInput): Promise<string>;
  /** For the analysis feature: post an ANALYSIS kick (its board is stored by that feature); returns its id */
  postAnalysis(authorId: string, input: CreateKickInput): Promise<string>;
  /** For other features: the author removes a kick (soft delete) */
  remove(authorId: string, kickId: string): Promise<void>;
  /** Who wrote a kick that still exists, or null (moderation checks reports and removes through `remove`) */
  authorOf(kickId: string): Promise<string | null>;
}

export const createKicksModule = (deps: KicksDependencies): KicksModule => {
  const kicks = new PrismaKickRepository(deps.prisma);
  const engagement = new PrismaEngagementRepository(deps.prisma);
  const views = new KickViews(kicks, engagement, deps.media, deps.people, deps.settings);

  new LiveThreadRelay(views, deps.hub).listen(deps.events);

  const create = new CreateKick(kicks, deps.media, deps.matches, deps.people, deps.settings, deps.events, deps.throttle);
  const remove = new DeleteKick(kicks, deps.events);
  const resolvers = kickResolvers({
    create,
    remove,
    views,
    thread: new GetThread(kicks, views, deps.settings),
    engage: new Engage(kicks, engagement, deps.events, deps.settings, deps.throttle),
  }, deps.hub);

  return {
    graphql: { typeDefs: kickTypeDefs, resolvers },
    views: (ids, viewerId) => views.byIds(ids, viewerId),
    postPrediction: async (authorId, input) => (await create.execute(authorId, input, "PREDICTION")).id,
    postAnalysis: async (authorId, input) => (await create.execute(authorId, input, "ANALYSIS")).id,
    remove: (authorId, kickId) => remove.execute(authorId, kickId),
    authorOf: async (kickId) => {
      const kick = await kicks.findById(kickId);
      return kick && !kick.deleted_at ? kick.author_id : null;
    },
  };
};
