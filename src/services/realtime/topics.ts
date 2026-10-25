/**
 * PubSub topic names. Every publisher and subscription resolver uses these,
 * so a topic is only ever spelled in one place.
 */
export const Topics = {
  MATCH_UPDATED: "MATCH_UPDATED",
} as const;

export type Topic = (typeof Topics)[keyof typeof Topics];
