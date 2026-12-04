# View Counts

_2026-11-30._ Scope: brought forward by Possible on 2026-11-29 ([mvp-implementation-guide.md](../mvp-implementation-guide.md), "Brought forward"): "view counts on kicks (the concept's analytics icon), counted once per person per kick per day and batched". Design: the concept's action row shows the bar-chart icon with a compact count (61K, 402K) between like and share.

**Done when**: every kick shows how many people saw it, counted once per person per kick per day, sent by the app in batches, without the count being easy to inflate.

## How it's built

- A `views` module owns a `kick_views` table (one row per person, kick and day, only to avoid counting twice) and the `view_count` column on `kicks` (like other counters, it sits on the kick but belongs to its feature).
- The app reports what was on screen with `recordViews(kick_ids)`; the module adds each new person-kick-day once and moves the count in the same statement. It reads `kicks` only to skip your own and deleted kicks (a read-only cross-feature query, like feeds).
- Daily rows older than two days are cleared as new views arrive; the totals stay.

## Decisions (Possible's call; recommended option used until answered)

| # | Decision | Recommendation | Status |
|---|---|---|---|
| V1 | What's a view | A kick at least half on screen for one second, anywhere it shows (feeds, threads, profiles, the Match Hub, notifications). Once per person per kick per day (the Lagos day; its own setting, `views.time_zone`). Your own views of your kicks don't count | Recommended, for review |
| V2 | Who sees counts | Everyone, on every kick, compact (1.2K), in the concept's place between like and share. A kick with no views shows the icon alone | Recommended, for review |
| V3 | Sending | The app sends what was seen every 10 seconds and when leaving the page, up to 50 kicks at a time. Each person can send 240 batches an hour (a setting), so a script can't pump counts | Recommended, for review |

## Groups and tasks

| # | Group | Task | Status |
|---|---|---|---|
| 1 | 1 Backend | `views` module: `recordViews`, once per person per kick per day, own and deleted kicks skipped, rate limited; `Kick.view_count`; migration | Done, tested (once per person per Lagos day, not the author, not deleted kicks, batch size and rate limit, old daily rows cleared with totals kept) |
| 2 | 1 | Frontend guide 0012 | Done |
| 3 | 2 Frontend | Count on screen (half visible, one second), batch and send; the views count in the action row | Done; checked in the browser (only the kick on screen counted, a kick shown twice counted once, Ada's own kicks not counted, the count shown after reload) |
