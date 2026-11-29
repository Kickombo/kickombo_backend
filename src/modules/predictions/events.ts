// Events this module publishes: the Match Hub refreshes its split, notifications (later) tell predictors
declare module "@/shared/events" {
  interface EventMap {
    "predictions.SplitChanged": { match_id: string };
    "predictions.PredictionSettled": { match_id: string; user_id: string };
  }
}

export {};
