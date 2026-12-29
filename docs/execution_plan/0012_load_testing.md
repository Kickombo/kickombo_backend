# Load Testing

_2026-11-30._ Asked by Possible before choosing a backend host: how many people can use Kickombo at once, where it starts to slow down, and where it breaks. Possible's target: **no fixed number, find the limit**.

**Done when**: we know, for each kind of use, the number of active people at which it slows (see L2) and at which it breaks, what gives out first, and what was fixed on the way; then the same scripts run against a staging copy on the chosen host give the numbers we plan with.

## Two rounds

1. **Local (this phase)**: finds where the code breaks first and fixes it. The laptop (8 cores, 16 GB) runs the database, the API and the load generator together, so its user counts are **not** production capacity.
2. **Staging (after the host is chosen)**: the same scripts against a copy on the real host, at the size we'd pay for. These are the numbers to plan with.

## Decisions (Possible's call; recommended option used until answered)

| # | Decision | Recommendation | Status |
|---|---|---|---|
| L1 | Tool | k6 (installed with Homebrew, outside the project) | Decided by Possible 2026-11-30 |
| L2 | Slow and broken | **Slow**: 95% of requests take longer than 500 ms (reads) or 1 s (writes). **Broken**: more than 1% of requests fail, or 95% take longer than 3 s | Recommended, for review |
| L3 | Data | A separate database, `kickombo_load`, filled with made-up data at the scale of a busy first year: 20,000 people, 200,000 kicks, 300,000 follows, reactions, 50 matches with one live. Never the development or production data | Recommended, for review |
| L4 | What the users do | Four journeys, each ramped until it breaks: **browsing** (feeds, threads, profiles, notification count), **posting and reacting**, **a Match Hub crowd** (many people connected to one live match while goals are pushed), and **a sign-in rush** (everyone arriving at kick-off). Then all four mixed | Recommended, for review |
| L5 | Limits during the test | Rate limits raised and sign-in tokens lasting 2 hours, in the load database only (they're settings), so the test measures capacity rather than our own limits. The sign-in rush is also run with the real limits on | Recommended, for review |
| L6 | Server mode | The production build (`npm start`), with the production password-hashing cost, as it would run on the host | Recommended, for review |

## Groups and tasks

| # | Group | Task | Status |
|---|---|---|---|
| 1 | 1 Set-up | `kickombo_load` database, migrated, with a data generator for L3 and the L5 settings | Done (20,007 people, 300,007 follows, 200,008 kicks, 360,006 reactions; about 70 s to generate). Found on the way: **the production build didn't start** (an import of Node's `http` was rewritten to our own `src/http` folder); fixed |
| 2 | 1 | Measuring the server under load: how busy Node is (event loop delay), database connections in use and waiting, memory | Done: `LOAD_METRICS=true` logs Node's event-loop delay, memory and connections every 5 s; `load/watch-db.sh` records database connections |
| 3 | 2 Scripts | k6 scripts for the four journeys and the mix, ramping in steps | Done: the four journeys and the matchday mix (`mix.js`); each smoke-tested against the production build |
| 4 | 3 Run | Run each journey to its limit; find what gives out first; fix what's in the code and run again | In progress: baselines and two rounds after fixes run; four fixes made (production start, password hashing, season rank, several processes). Then the For You feed (each part reads only its newest page) and hot counters (bumped last; also fixed a deadlock when replies and quotes crossed). Clean re-run done 2026-12-01: browsing fine ~1,000, posting ~500, Match Hub 5,000, sign-in ~8/s, mix ~750 (the Mac's CPU is the limit now). It found one more: with several processes each runs every event's work (4 verification emails per sign-up); fixed 2026-12-01 (once-only event work, claimed in the database). Local round complete; next is the staging round on the chosen host. Results: [discovery 0005](../discovery/0005_load_test_local_round.md) |
| 5 | 3 | Report: the numbers, the bottlenecks, the fixes, and what to check in the staging round | Written for the local round: [discovery 0005](../discovery/0005_load_test_local_round.md); updated after the last two fixes |
