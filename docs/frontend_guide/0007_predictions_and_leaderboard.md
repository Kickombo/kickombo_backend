# Predictions and the Leaderboard

_2026-11-29._ How a client lets fans call results, shows prediction kicks, and ranks people. Plan: [execution_plan/0005](../execution_plan/0005_predictions_and_leaderboard.md). Matches: [0006](0006_matches_and_match_hub.md). Kicks: [0005](0005_kicks_media_and_feeds.md).

All GraphQL at `/api/graphql`.

## Predicting

```graphql
mutation Predict($m: ID!) {
  predict(match_id: $m, outcome: HOME_WIN, confidence: 0.7, share: true, content: "Calling it now") {
    id outcome confidence kick_id
  }
}
```

| Argument | Notes |
|---|---|
| `outcome` | `HOME_WIN`, `DRAW` or `AWAY_WIN` |
| `confidence` | 0 to 1, default 1. Shown on the card; it doesn't change points |
| `share`, `content` | Also post it as a PREDICTION kick with `content` as your take. One kick per prediction: sharing again returns the same `kick_id` |

- Call `predict` again to change your pick; `withdrawPrediction(match_id)` takes it back (and removes its kick).
- **From kick-off it's locked** (`PREDICTION_LOCKED`), also while live, whatever the app shows. Hide the buttons once `start_time` has passed, but handle the error anyway.
- `Match.my_prediction` gives your pick on a match (null when you haven't made one or are signed out).
- The fans' split (`Match.split`) updates as people pick; an open Match Hub gets it over `matchUpdated` with no extra work.

## Prediction kicks

A kick with `type: PREDICTION` carries its pick:

```graphql
fragment PredictionCard on Kick {
  prediction { outcome confidence match { id status start_time home_team { name short_code } away_team { name short_code } split { home_win draw away_win total } } }
}
```

That's everything the concept's prediction card shows: the match, each outcome's share, the author's pick and confidence, the number of predictions (`split.total`), and whether it's still open. "Make your pick" calls `predict` for the viewer.

## Results and scoring

When a match finishes, its predictions settle on their own: `is_correct`, `points` and `settled_at` are set, and the predictor's totals and credibility are refreshed. The values are settings (defaults: correct win +3, correct draw +4, upset bonus +2 when 25 % or less of fans made that pick, wrong -2; totals never go below 0).

| Where | Field |
|---|---|
| Each prediction | `is_correct`, `points` (null until settled) |
| A person (`UserSummary`) | `credibility_score` (0-100) and `predictions_settled`. Show "New" until 10 are settled |

## A person's predictions (profile tab)

`userPredictions(user_id, first, after)`: newest first, each with its `match`. Open picks have `is_correct: null`.

## Leaderboard

```graphql
query Board($after: String) {
  leaderboard(period: WEEK, first: 20, after: $after) {
    items { rank points correct settled user { username display_name avatar_url is_verified } }
    next_cursor
  }
  myRank(period: WEEK) { rank points }
}
```

- `WEEK` counts predictions settled since Monday 00:00 Lagos time (both are settings); `SEASON` counts everything.
- Only people with a confirmed email are ranked, so encourage confirming it. `myRank` is null until you're ranked.
- Ties share a rank (1, 2, 2, 4). A week's points don't go below 0.
