# Predictions and Leaderboard

_2026-11-29._ Scope: feature 7 of [mvp-implementation-guide.md](../mvp-implementation-guide.md). Scoring rules were decided on 2026-10-25 and already live in `src/services/prediction/`; this phase moves them into a `predictions` module, lets fans predict, settles automatically when a match ends, and ranks people. Design: the concept's prediction kick card, the Match Hub's "Fans predict the final result" bar, the web rail's "Predict & climb" card, and the profile's Predictions tab.

**Done when** (from the guide): predictions after kick-off are rejected, settlement is idempotent, and the profile and leaderboard reflect it.

## Decisions (Possible's call; recommended option used until answered)

| # | Decision | Recommendation | Status |
|---|---|---|---|
| P1 | Changing a pick | You can change or withdraw your prediction until kick-off; the fans' split moves with it. After kick-off it's locked | Decided by Possible 2026-11-29 |
| P2 | Prediction kicks | When you predict, you can also post it as a PREDICTION kick with your take (the concept's prediction card). One kick per prediction; the kick shows the live split and your pick | Decided by Possible 2026-11-29 |
| P3 | Leaderboard periods | **This week** (Monday 00:00 to Sunday, Lagos time) and **Season** (all points so far). The week's start day and time zone are settings | Decided by Possible 2026-11-29 |
| P4 | Who is ranked | Anyone can predict; only people with a confirmed email appear on the leaderboard, so throwaway accounts can't farm it | Decided by Possible 2026-11-29 |
| P5 | Scoring values | Kept as decided (+3 win, +4 draw, +2 upset at 25 % or less of the vote, -2 wrong, credibility "New" below 10 settled), but moved into settings like every other limit | Decided by Possible 2026-11-29 |
| P6 | Settlement notifications | Today settlement writes notification rows itself. The module will instead announce `PredictionSettled`, and the notifications feature turns that into notifications (no notification rows are written until then) | Decided by Possible 2026-11-29 |

## Groups and tasks

| # | Group | Task | Status |
|---|---|---|---|
| 1 | 1 Predict and settle | `predictions` module: predict, change and withdraw before kick-off (server-enforced lock), the match's split kept in step; scoring values in settings | Done, tested (lock, double-taps, split, settings change the points) |
| 2 | 1 | Settlement inside the module, run automatically when a match completes (`matches.MatchCompleted`), idempotent; old services retired | Done, tested end to end through the sync; the seed settles through the module (checked on the test database) |
| 3 | 2 Read side | Prediction kicks (P2): the kick card carries the prediction; your pick on a match; a person's predictions (profile tab) | Done, tested; lookups batched per request (`BatchLoader`) |
| 4 | 2 | Leaderboard: this week and season, cursor paging, your own rank (P3, P4) | Done, tested (confirmed emails only, shared ranks, week boundary across time zones). It reads `users.email_verified` from accounts: a read-only cross-feature query, like feeds |
| 5 | 2 | Frontend guide 0007 | Done; `UserSummary` gained `predictions_settled` so apps can show "New" |
| 6 | 3 Frontend | Make your pick on the Match Hub split bar; prediction card in kicks (concept) | Done; checked in the browser (pick, change, share, take back). Found and fixed on the way: a shared pick without text was refused (KICK_EMPTY), and the app showed GraphQL errors as a generic message |
| 7 | 3 | "Predict & climb" rail card with your credibility; leaderboard page; Predictions in the nav | Done; checked in the browser |
