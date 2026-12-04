import { intSetting, Settings, stringSetting } from "@/shared/settings";
import { ScoringRules } from "../domain";

/** Scoring values an admin can change without a deploy (decision P5) */
export const PredictionSettings = {
  correctWin: intSetting("predictions.points.correct_win", 3, "Points for a correct home or away win", { min: 0, max: 100 }),
  correctDraw: intSetting("predictions.points.correct_draw", 4, "Points for a correct draw", { min: 0, max: 100 }),
  wrong: intSetting("predictions.points.wrong", -2, "Points for a wrong prediction (negative)", { min: -100, max: 0 }),
  upsetBonus: intSetting("predictions.points.upset_bonus", 2, "Extra points for a correct pick few others made", { min: 0, max: 100 }),
  upsetMaxShare: intSetting("predictions.upset_max_share_percent", 25, "Largest share of the vote a pick can have to count as an upset, in percent", { min: 0, max: 100 }),
  weekStartDay: intSetting("predictions.week_start_day", 1, "Day the leaderboard week starts: 0 Sunday, 1 Monday ... 6 Saturday", { min: 0, max: 6 }),
  timeZone: stringSetting("predictions.time_zone", "Africa/Lagos", "Time zone for the leaderboard week", (tz) => {
    try {
      new Intl.DateTimeFormat("en-US", { timeZone: tz });
      return true;
    } catch {
      return false;
    }
  }),
  newBelowSettled: intSetting("predictions.credibility_new_below", 10, "Show credibility as New until this many predictions are settled", { min: 0, max: 1000 }),
};

export const PREDICTION_SETTINGS = Object.values(PredictionSettings);

export const scoringRules = async (settings: Settings): Promise<ScoringRules> => ({
  correctWin: await settings.get(PredictionSettings.correctWin),
  correctDraw: await settings.get(PredictionSettings.correctDraw),
  wrong: await settings.get(PredictionSettings.wrong),
  upsetBonus: await settings.get(PredictionSettings.upsetBonus),
  upsetMaxSharePercent: await settings.get(PredictionSettings.upsetMaxShare),
});
