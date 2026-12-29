import { PrismaClient } from "@/prisma/generated/client";
import { GraphQLModule } from "@/shared/graphql";
import { GetFeed } from "./application";
import { feedResolvers, feedTypeDefs } from "./graphql";
import { SqlFeedQuery } from "./infrastructure";
import { KickRenderer, People } from "./ports";

export interface FeedsDependencies {
  prisma: PrismaClient;
  kicks: KickRenderer<{ id: string }>;
  people: People<{ id: string }>;
}

/** What the rest of the app gets from the feeds module */
export interface FeedsModule {
  graphql: GraphQLModule;
}

export const createFeedsModule = (deps: FeedsDependencies): FeedsModule => ({
  graphql: {
    typeDefs: feedTypeDefs,
    resolvers: feedResolvers(new GetFeed(new SqlFeedQuery(deps.prisma), deps.kicks, deps.people)),
  },
});
