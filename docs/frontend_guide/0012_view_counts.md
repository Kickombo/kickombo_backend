# View Counts

_2026-11-30._ How a client shows and reports views. Plan: [execution_plan/0010](../execution_plan/0010_view_counts.md). Kicks: [0005](0005_kicks_media_and_feeds.md).

## Showing them

`Kick.view_count`: people who saw it, each counted once a day. Show it in the action row with the bar-chart icon, between like and share, in compact form (1.2K). With 0, show the icon alone. Add `view_count` to your kick fragment.

## Reporting them

```graphql
mutation Views($ids: [ID!]!) { recordViews(kick_ids: $ids) }   # returns how many counted as new
```

- A kick counts as seen when at least half of it has been on screen for one second, wherever it shows (feeds, threads, profiles, the Match Hub, notifications).
- Collect the ids and send them every 10 seconds, and when the page is hidden or closed; at most 50 per call (more: `VALIDATION_FAILED`). Send each id once per page view; the server ignores repeats within the day anyway.
- Signed in only. Your own kicks and deleted ones are skipped by the server.
- A person can send 240 batches an hour (a setting); over it, `RATE_LIMITED`: drop that batch quietly, it's not worth telling anyone.
- Don't bump the number on screen yourself; it updates the next time the kick loads.
