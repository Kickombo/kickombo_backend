import { PrismaClient } from "@/prisma/generated/client";
import { EventBus } from "@/shared/events";
import { GraphQLModule } from "@/shared/graphql";
import { RealtimeHub } from "@/shared/realtime";
import { Settings } from "@/shared/settings";
import { CreateKick, DeleteKick, Engage, GetThread, KickViews, LiveThreadRelay } from "./application";
import { KickView } from "./domain";
import { kickResolvers, kickTypeDefs } from "./graphql";
import { PrismaEngagementRepository, PrismaKickRepository } from "./infrastructure";
import { KickMedia, MatchLookup, People } from "./ports";

export interface KicksDependencies {
  prisma: PrismaClient;
  events: EventBus;
  settings: Settings;
  media: KickMedia;
  people: People;
  matches: MatchLookup;
  hub: RealtimeHub;
}

/** What the rest of the app gets from the kicks module */
export interface KicksModule {
  graphql: GraphQLModule;
  /** Kicks as clients see them, in the order given; the feeds module renders through this */
  views(ids: string[], viewerId?: string): Promise<KickView[]>;
}

export const createKicksModule = (deps: KicksDependencies): KicksModule => {
  const kicks = new PrismaKickRepository(deps.prisma);
  const engagement = new PrismaEngagementRepository(deps.prisma);
  const views = new KickViews(kicks, engagement, deps.media, deps.people, deps.settings);

  new LiveThreadRelay(views, deps.hub).listen(deps.events);

  const resolvers = kickResolvers({
    create: new CreateKick(kicks, deps.media, deps.matches, deps.people, deps.settings, deps.events),
    remove: new DeleteKick(kicks, deps.events),
    views,
    thread: new GetThread(kicks, views, deps.settings),
    engage: new Engage(kicks, engagement, deps.events, deps.settings),
  }, deps.hub);

  return {
    graphql: { typeDefs: kickTypeDefs, resolvers },
    views: (ids, viewerId) => views.byIds(ids, viewerId),
  };
};
