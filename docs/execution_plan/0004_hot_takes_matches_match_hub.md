# Hot Takes, Matches and the Match Hub

_2026-11-29._ Scope: community hot takes and quote/share (decisions K12, K13 in [0003](0003_kicks_media_social_feeds.md)), then feature 6 of [mvp-implementation-guide.md](../mvp-implementation-guide.md): matches, the data provider sync and the Match Hub. Predictions (feature 7) are the next phase; the Match Hub shows the community split read-only until then. Design: the concept's Mobile live Match Hub board, and the web right rail's "Live now" card.

**Done when** (from the guide): a live match updates on the client within seconds of the provider, without polling. Plus: a kick becomes a hot take when the community says so, and can be quoted and shared from the app.

## Decisions (Possible's call; recommended option used until answered)

| # | Decision | Recommendation | Status |
|---|---|---|---|
| M1 | Sports data provider | API-Football (api-sports.io), behind a `MatchDataProvider` port so it can be swapped. **Unconfirmed:** whether it covers the NPFL with live scores and events; to check on their coverage page before paying. Possible creates the account and key when we wire it up live. Until then, development and tests use a built-in fake provider | Decided by Possible 2026-11-29 |
| M2 | Competitions to sync | A setting holding the provider's league ids. Start with Premier League, LaLiga, Champions League and NPFL | Decided by Possible 2026-11-29 |
| M3 | Live refresh rate | Poll live matches every 15 s and fixtures every 6 h (both settings). 15 s live needs a paid plan: the free tier (about 100 requests a day) can't cover a live match | Decided by Possible 2026-11-29 (paid plan when we go live) |
| M4 | Where the sync runs | Its own worker entry point (`npm run worker:matches`), separate from the API, so it scales and moves out on its own; in development it can also run inside the API process. An admin REST trigger runs one sync on demand | Decided by Possible 2026-11-29 |
| M5 | Hot-take defaults | Heat levels at 10 / 50 / 200 hot takes, and hot takes must be at least 20 % of the kick's reactions. All settings | Decided by Possible 2026-11-29 |
| M6 | Live thread | New kicks tagged to a live match are pushed to the Match Hub over the existing subscription channel, newest first; no polling | Decided by Possible 2026-11-29 |

## Groups and tasks

| # | Group | Task | Status |
|---|---|---|---|
| 1 | 1 Hot takes, quote, share | Backend: heat level on kicks (settings, minimum share, no hot-taking your own kick, event on crossing a level) | Done, tested |
| 2 | 1 | Frontend: HOT TAKE label with 1-3 flames; Rekick button opens Rekick / Quote; quote composer; Share uses the phone's share sheet | Done; label, menu, quoting and the author's disabled Hot take checked in the browser. Share not clicked there (it opens the system share dialog) |
| 3 | 2 Matches | `matches` module: competitions, teams, matches and events read side; GraphQL lists (upcoming, live, completed; by competition and team) and `match(id)` with events and the community split | Done, tested; the legacy `Match` type moved into the module |
| 4 | 2 | Provider port, fake provider, sync use cases (fixtures, live updates, events), worker entry point and admin trigger | Done, tested; a demo provider plays a match in real time for development; worker checked running on its own |
| 5 | 2 | Real time: score, minute, events and new live-thread kicks pushed over subscriptions | Done; events cross processes through Postgres (`PostgresEventBus`). Tested end to end over a WebSocket, and checked with the API and worker as separate processes: a worker update reached the app's subscription |
| 6 | 3 Provider | API-Football adapter, tested against recorded responses; live run once Possible has a key | Done against samples written from the documented v3 format (`test/fixtures/api-football/`). **Not yet run against the real API**: needs Possible's key, then replace the samples with real recorded responses. Turned on with `MATCH_PROVIDER=api-football` and `API_FOOTBALL_KEY` |
| 7 | 4 Frontend | Match Hub page per the concept: scoreboard with scorers, Thread / Stats / Lineups / H2H tabs (the last three "Soon"), community split bar, live thread with composer | To do |
| 8 | 4 | "Live now" card in the web right rail, live score strip on phones, Match Hub enabled in the nav | To do |
| 9 | 4 | Frontend guide 0006 (matches, Match Hub, real time) | To do |
