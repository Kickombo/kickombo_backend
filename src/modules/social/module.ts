import { PrismaClient } from "@/prisma/generated/client";
import { EventBus } from "@/shared/events";
import { GraphQLModule } from "@/shared/graphql";
import { FollowUsers, ListFollows } from "./application";
import { socialResolvers, socialTypeDefs } from "./graphql";
import { PrismaFollowRepository } from "./infrastructure";
import { People } from "./ports";

export interface SocialDependencies {
  prisma: PrismaClient;
  events: EventBus;
  people: People;
}

/** What the rest of the app gets from the social module */
export interface SocialModule {
  graphql: GraphQLModule;
  /** For profiles: whether either person blocked the other */
  visibility: { hidden(viewerId: string, userId: string): Promise<boolean> };
}

export const createSocialModule = (deps: SocialDependencies): SocialModule => {
  const follows = new PrismaFollowRepository(deps.prisma);
  return {
    graphql: {
      typeDefs: socialTypeDefs,
      resolvers: socialResolvers(new FollowUsers(follows, deps.people, deps.events), new ListFollows(follows, deps.people), follows),
    },
    visibility: { hidden: (viewerId, userId) => follows.blockedEitherWay(viewerId, userId) },
  };
};
