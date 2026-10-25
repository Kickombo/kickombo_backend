import { PubSub } from "graphql-subscriptions";
import { Match } from "@/prisma/generated/client";
import { Topics } from "./topics";

export interface MatchUpdatedPayload {
  matchUpdated: Match;
}

/**
 * Publishes live match changes to GraphQL subscribers.
 * Call it after the match row is written (provider sync, admin edits).
 */
export class MatchPublisher {
  constructor(private pubsub: PubSub) {}

  async matchUpdated(match: Match): Promise<void> {
    const payload: MatchUpdatedPayload = { matchUpdated: match };
    await this.pubsub.publish(Topics.MATCH_UPDATED, payload);
  }
}
