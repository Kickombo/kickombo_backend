import { intSetting, Settings, stringListSetting } from "@/shared/settings";
import { FormationLimits, FormationShape } from "../domain";

/** Formation board limits an admin can change without a deploy (decisions F1, F3, F5) */
export const AnalysisSettings = {
  formations: stringListSetting(
    "analysis.formations",
    ["4-4-2", "4-3-3", "4-2-3-1", "4-1-4-1", "3-5-2", "3-4-3", "5-3-2"],
    "Formation shapes fans can pick, outfield lines from defence to attack adding up to 10"
  ),
  labelMax: intSetting("analysis.player_label_max_length", 20, "Longest player name on a formation board, in characters", { min: 1, max: 60 }),
  captionMax: intSetting("analysis.caption_max_length", 40, "Longest caption on a formation board, in characters", { min: 1, max: 200 }),
};

export const ANALYSIS_SETTINGS = Object.values(AnalysisSettings);

/** The limits, keeping only shapes that make sense (a mistyped one in settings is skipped) */
export const formationLimits = async (settings: Settings): Promise<FormationLimits> => ({
  formations: (await settings.get(AnalysisSettings.formations)).filter((f) => FormationShape.parse(f) !== null),
  labelMax: await settings.get(AnalysisSettings.labelMax),
  captionMax: await settings.get(AnalysisSettings.captionMax),
});
