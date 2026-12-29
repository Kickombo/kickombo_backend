# 0014 Team data from API-Football

_2026-12-29._ Clubs, their names, codes and logos come from API-Football. We keep a copy keyed by the provider's id and refresh it on a schedule, so users can pick any club without waiting for one of its matches to sync.

## Decisions

- **Refresh every 7 days, logos linked, not copied** (Possible, 2026-12-29). A new image at the same link shows at once; a changed link arrives with the next refresh. Our logos depend on `media.api-sports.io` being up.
- **Decided 2026-12-29 (for review):** `TEAM_PROVIDER` (`none` or `api-football`) is separate from `MATCH_PROVIDER`, so staging has real clubs next to the demo match. The server refuses to start with `api-football` and no `API_FOOTBALL_KEY`.
- **Decided 2026-12-29 (for review):** a refresh never deletes a team and never replaces a value with an empty one. Favourite clubs, matches and boards point at these rows.
- **Decided 2026-12-29 (for review):** teams come from the newest season the plan allows, up to 5 seasons back. The free plan stops at 2024, so clubs promoted since then are missing until the plan is upgraded; no code change is needed then.
- **Decided 2026-12-29 (for review):** seeded teams use API-Football ids. The migration moves existing seeded rows to them, so nobody gets two Arsenals.

## How it works

`TeamSyncScheduler` runs next to the match sync (in the API with `MATCH_SYNC_IN_PROCESS=true`, or in `npm run worker:matches`) on its own timer. Each minute it refreshes one league that is due, until none is; then it looks again every 10 minutes. `team_syncs` holds each league's last attempt and last success, so restarts and a sleeping staging server don't repeat work, and two processes don't do the same league.

| Setting | Default | Meaning |
|---|---|---|
| `matches.provider_competitions` | 39, 140, 2, 399 | Leagues whose teams are loaded (shared with the match sync) |
| `matches.teams_refresh_days` | 7 | How often each league is refreshed |
| `matches.teams_retry_minutes` | 60 | Wait before retrying a league that failed |

**Requests:** on the free plan 4 per league (its seasons, 2026 and 2025 refused, 2024 answered), so 16 per weekly refresh of the 100 a day. One league a minute stays under the limit of 10 a minute.

## Watch out for

- Every database with `TEAM_PROVIDER=api-football` spends from the same key's quota.
- Seeded competitions still use `seed:competition:*` ids, so a seeded database that switches to `MATCH_PROVIDER=api-football` gets a second Premier League.
