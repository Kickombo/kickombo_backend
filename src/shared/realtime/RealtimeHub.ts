import { PubSub } from "graphql-subscriptions";

/**
 * Fans updates out to the GraphQL subscriptions open in this process.
 * Modules publish to a topic (e.g. "match:<id>"); a subscription resolver
 * reads that topic. Events from other processes arrive through the event bus
 * and are republished here by the module that owns them.
 */
export class RealtimeHub {
  constructor(private pubsub: PubSub = new PubSub()) {}

  async publish(topic: string, payload: unknown): Promise<void> {
    await this.pubsub.publish(topic, payload);
  }

  iterator(topic: string): AsyncIterableIterator<unknown> {
    return this.pubsub.asyncIterableIterator(topic) as AsyncIterableIterator<unknown>;
  }
}
