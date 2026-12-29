import { intSetting } from "@/shared/settings";

export const ModerationSettings = {
  detailsMax: intSetting("moderation.report_details_max_length", 500, "Longest report details, in characters", { min: 1, max: 5000 }),
};

export const MODERATION_SETTINGS = Object.values(ModerationSettings);
