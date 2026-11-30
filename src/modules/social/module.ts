import { PrismaClient } from "@/prisma/generated/client";
import { EventBus } from "@/shared/events";
import { GraphQLModule } from "@/shared/graphql";
import { BlockUsers, FollowUsers, ListFollows } from "./application";
import { socialResolvers, socialTypeDefs } from "./graphql";
import { PrismaBlockRepository, PrismaFollowRepository } from "./infrastructure";
import { People } from "./ports";
import { Throttle } from "@/shared/ratelimit";

export interface SocialDependencies {
  prisma: PrismaClient;
  events: EventBus;
  people: People;
  throttle: Throttle;
}

/** What the rest of the app gets from the social module */
export interface SocialModule {
  graphql: GraphQLModule;
  /** For profiles: whether the person blocked the viewer (decision S8: who blocked still sees, to unblock) */
  visibility: { hidden(viewerId: string, userId: string): Promise<boolean> };
  /** For notifications: blocked either way, or the recipient muted the actor (decision N4) */
  silence: { silenced(recipientId: string, actorId: string): Promise<boolean> };
}

export const createSocialModule = (deps: SocialDependencies): SocialModule => {
  const follows = new PrismaFollowRepository(deps.prisma);
  const blocks = new PrismaBlockRepository(deps.prisma);
  return {
    graphql: {
      typeDefs: socialTypeDefs,
      resolvers: socialResolvers(
        new FollowUsers(follows, deps.people, deps.events, deps.throttle),
        new ListFollows(follows, deps.people),
        follows,
        new BlockUsers(blocks, deps.people, deps.events),
        blocks
      ),
    },
    visibility: { hidden: (viewerId, userId) => follows.blocked(userId, viewerId) },
    silence: {
      silenced: async (recipientId, actorId) =>
        (await follows.blockedEitherWay(recipientId, actorId)) || (await follows.mutes(recipientId, actorId)),
    },
  };
};
