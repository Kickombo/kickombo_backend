# Load Test: Local Round

_2026-11-30._ Plan [0012](../execution_plan/0012_load_testing.md). The local round's job is to find where the code breaks first; the numbers here are **not** production capacity (see "How far to trust these numbers").

## What we ran

- **Machine**: the development MacBook (8 cores, 16 GB) running the API (production build), Postgres (Docker) and k6 together.
- **Data**: `kickombo_load`, 20,007 people, 300,007 follows, 200,008 kicks, 360,006 reactions, one live match.
- **Journeys**: browsing, posting and reacting, a Match Hub crowd on live connections, a sign-in rush, and a matchday mix (70% browsing, 15% posting, 15% in the Match Hub). Scripts in `backend/load/`.
- **Slow** = 95% of requests over 500 ms (reads) or 1 s (writes); **broken** = over 1% failing or 95% over 3 s (decision L2).

## Results

Active people (or sign-ins per second) at each point. "Baseline" is the code as it was; "fixed" adds the three fixes below.

| Journey | Baseline, 1 process | Fixed, 1 process | Fixed, 4 processes |
|---|---|---|---|
| Browsing | fine ~100, slow ~200, broken ~400 | fine ~600, slow ~750, broken ~800 | fine ~600–800, slow ~800, broken ~1,000 (run cut by sleep after ~1,300) |
| Posting and reacting | fine ~200, slow ~300, broken ~400 | not run | unreliable (started after a sleep; Mac on battery, fully loaded) |
| Match Hub crowd (live connections) | fine ~1,000, slow ~1,650, broken ~2,000; connections fail from ~3,600 | not run | fine ~2,000 (95% of new kicks delivered in 0.17 s), slow ~4,000, broken ~5,000 |
| Sign-in rush | ~1.5 sign-ins/s | ~4/s | ~6/s (the whole Mac out of CPU) |
| Matchday mix | not run | not run | fine ~180, slow ~260, broken ~1,000 |

## What gave out, and what was done

| # | Found | Evidence | Status |
|---|---|---|---|
| 1 | **The production build didn't start** (`npm start` crashed: the build rewrote Node's `http` to our `src/http` folder) | Crash on boot | Fixed (`node:http`) |
| 2 | **Password hashing froze the server**: bcryptjs ran on the one thread serving everyone; 2 sign-ins/s took 93–97% of it | CPU profile | Fixed: hashing on worker threads; same hashes, no new package |
| 3 | **Season rank ranked every user on every profile view** (164 ms each, growing with users) | Slow-query log, query plan | Fixed: 1 + the people with more points (ties still share a rank) |
| 4 | **One Node process uses one CPU core** | CPU per process | Fixed: `WEB_CONCURRENCY` runs several processes per machine; background jobs run in one; `DATABASE_POOL_MAX` sets connections per process |
| 5 | **For You gets slower as history grows**: it gathers every kick ever posted about your clubs' matches (3,656 for a fan of a club in the live match) and sorts them all to show 20 | Query plan; 13,672 slow feed queries | Fixed (`deeb5af`): each part of a feed (posts, rekicks, each favourite match) reads only its newest page through its index, then the parts merge. Same results; the fan above now reads 21 kicks instead of 3,656 (about 3 ms instead of 15–90 ms, one query on its own) |
| 6 | **Hot counters make posts queue**: a hashtag's count (and a kick's reply count) is updated inside the kick's save, so everyone using `#ARSCHE`, or replying to one viral kick, waits in line | 2,843 slow hashtag inserts; code | Fixed (`1091e0c`): the busy counters are bumped as the save's last step, in a fixed order, so each is held for one statement; still one save, so counts never drift. **Also found a real failure**: two people replying to one kick while quoting another at the same moment deadlocked, and one post failed. A new test (20 crossed posts at once) failed on the old code and passes now |
| 7 | **Memory pauses at the top end**: heap grows to 400–760 MB and the server stops 1–3 s to clean up | Server metrics at 1,600+ people | To watch in staging; several processes per machine share the load |

With the fixes, **the database became the biggest user of CPU** (up to 2.6 cores), ahead of the API. Items 5 and 6 were the database's main costs; both are now fixed, waiting on the clean re-run to measure them.

## How far to trust these numbers

- **Everything shared one laptop.** k6 and Postgres competed with the API for the same 8 cores, alongside the editor, browser and window server. At ~1,000 browsing people the Mac had 0.1–0.6% idle CPU; the limit there was the machine, not the code.
- **The Mac was on battery (20%) and slept during round B**, leaving 15-minute gaps. The 4-process browsing run is only good up to ~1,300 people, and the 4-process posting run isn't usable.
- **Sign-in at 0.45 s each is the password setting itself** (bcrypt cost 12 in JavaScript), not a slowdown.

**The numbers to plan with come from the staging round**: the same scripts against a copy on the chosen host, with the database on its own machine.

## Next

1. ~~Fix 5 (feed) and 6 (counters), with tests.~~ Done.
2. A clean local check: Mac plugged in, kept awake (`caffeinate`), nothing else running.
3. Then the staging round on the chosen host.
