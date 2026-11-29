// Public contract of the predictions module: import only from here (docs/rules/0003).
import "./events";

export { createPredictionsModule, settleWithDefaults } from "./module";
export type { PredictionsDependencies, PredictionsModule } from "./module";
export type { Outcome, PredictionView } from "./domain";
export { PREDICTION_SETTINGS } from "./application";
