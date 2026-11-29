import { intSetting, Settings } from "@/shared/settings";
import { HeatRules } from "../domain";

/** Kick limits an admin can change without a deploy (decisions K4, K9) */
export const KickSettings = {
  maxLength: intSetting("kicks.max_length", 500, "Most characters in a kick", { min: 1, max: 10_000 }),
  maxMentions: intSetting("kicks.max_mentions_notified", 10, "Most people one kick can mention (and notify)", { min: 0, max: 50 }),
  threadAncestors: intSetting("kicks.thread_ancestors", 10, "How many kicks above a reply a thread shows", { min: 0, max: 50 }),
  hotTakeLevel1: intSetting("kicks.hot_take.level_1", 10, "Hot takes for a kick to become a Hot take", { min: 1, max: 1_000_000 }),
  hotTakeLevel2: intSetting("kicks.hot_take.level_2", 50, "Hot takes for Heating up", { min: 1, max: 1_000_000 }),
  hotTakeLevel3: intSetting("kicks.hot_take.level_3", 200, "Hot takes for On fire", { min: 1, max: 1_000_000 }),
  hotTakeMinShare: intSetting("kicks.hot_take.min_share_percent", 20, "Least share of a kick's reactions that must be hot takes, in percent", { min: 0, max: 100 }),
};

export const KICK_SETTINGS = Object.values(KickSettings);

/** The current hot-take rules, read from settings */
export const heatRules = async (settings: Settings): Promise<HeatRules> => ({
  thresholds: [
    await settings.get(KickSettings.hotTakeLevel1),
    await settings.get(KickSettings.hotTakeLevel2),
    await settings.get(KickSettings.hotTakeLevel3),
  ],
  minSharePercent: await settings.get(KickSettings.hotTakeMinShare),
});
