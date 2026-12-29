import { PrismaClient } from "@/prisma/generated/client";
import { EventBus } from "@/shared/events";
import { GraphQLModule } from "@/shared/graphql";
import { RealtimeHub } from "@/shared/realtime";
import { ReadNotifications, RecordNotifications } from "./application";
import { notificationResolvers, notificationTopic, notificationTypeDefs } from "./graphql";
import { PrismaNotificationRepository } from "./infrastructure";
import { KickCards, MatchCards, People, Silence } from "./ports";

export interface NotificationsDependencies {
  prisma: PrismaClient;
  events: EventBus;
  hub: RealtimeHub;
  silence: Silence;
  people: People;
  kicks: KickCards;
  matches: MatchCards;
}

/** What the rest of the app gets from the notifications module: only its API; it listens to everyone else's events */
export interface NotificationsModule {
  graphql: GraphQLModule;
}

export const createNotificationsModule = (deps: NotificationsDependencies): NotificationsModule => {
  const repository = new PrismaNotificationRepository(deps.prisma);
  new RecordNotifications(repository, deps.silence, { push: (userId, n) => deps.hub.publish(notificationTopic(userId), n) }).listen(deps.events);

  return {
    graphql: {
      typeDefs: notificationTypeDefs,
      resolvers: notificationResolvers(new ReadNotifications(repository), deps.hub, deps.people, deps.kicks, deps.matches),
    },
  };
};
