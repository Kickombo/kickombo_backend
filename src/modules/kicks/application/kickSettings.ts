import { intSetting } from "@/shared/settings";

/** Kick limits an admin can change without a deploy (decisions K4, K9) */
export const KickSettings = {
  maxLength: intSetting("kicks.max_length", 500, "Most characters in a kick", { min: 1, max: 10_000 }),
  maxMentions: intSetting("kicks.max_mentions_notified", 10, "Most people one kick can mention (and notify)", { min: 0, max: 50 }),
  threadAncestors: intSetting("kicks.thread_ancestors", 10, "How many kicks above a reply a thread shows", { min: 0, max: 50 }),
};

export const KICK_SETTINGS = Object.values(KickSettings);
