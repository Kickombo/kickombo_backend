# MVP Data Foundation

_2026-10-25._ Scope and features: [mvp-implementation-guide.md](../mvp-implementation-guide.md).

## Tasks

| # | Task | Status |
|---|---|---|
| 1 | MVP review against the PRD and the UI concept | Done |
| 2 | MVP guide rewritten for Kickombo (scope, API ownership, acceptance criteria, formation board, analysis tool vision) | Done |
| 3 | Prisma schema for all MVP models, split by domain in `src/prisma/schema/` | Done |
| 4 | Rename SoccerVerse to Kickombo across backend and frontend | Done |
| 5 | Database decision: PostgreSQL (see [discovery 0002](../discovery/0002_database_choice_postgres_free_tier.md)) | Done |
| 6 | Upgrade to Prisma 7.10.1, pinned (see [discovery 0001](../discovery/0001_prisma_7_upgrade_and_mongodb_support.md)) | Done |
| 7 | Fresh initial migration `20261025120000_initial_setup` (the old one was deleted on purpose) | Done, verified on a local database |
| 8 | Seed rewritten: one seeder per file in `src/prisma/seed/` | Done, verified on a local database |
| 9 | Engineering rules and documentation conventions in `docs/rules/` | Done |
| 10 | Credibility and points: `PredictionScoringService`, `PredictionSettlementService`, migration `20261025150000_prediction_points`, seed settles through the service | Done, verified on a local database |
| 11 | Fix the type errors that predate this work: `req.user` typing, `token.service.ts` including relations from another project, old `@types/ms`, and an empty GraphQL `Subscription` type that stopped the server starting | Done; `tsc` clean, server boots |
| 12 | Local database: `.env` and `docker-compose.yml` (Postgres 17 with a persistent volume); `.env.example` aligned with the variables the code reads | Done |
| 13 | Switch to npm (`yarn.lock` removed) | Done |
| 14 | Frontend gets its own `CLAUDE.md`, rules and docs | Done |
| 15 | Neon database for hosting | Later (Possible creates the account) |
| 16 | Real time: GraphQL subscriptions over WebSocket with token auth, first subscription `matchUpdated` (see [discovery 0003](../discovery/0003_realtime_graphql_subscriptions.md), [frontend_guide 0001](../frontend_guide/0001_realtime_subscriptions.md)) | Done, verified end to end locally |
| 17 | Standard error codes (`src/errors`), locale-ready message vault (`src/messages`), one REST response shape, GraphQL errors with the same codes, ESLint rule against hard-coded text (see [frontend_guide 0002](../frontend_guide/0002_error_codes_and_responses.md)) | Done, verified locally |
| 18 | Roles are permissions only (ADMIN, MODERATOR, USER); `tier` + `premium_until` for Premium; `verification` for the Verified badge; `is_verified` renamed `email_verified`. Hand-written migration keeps data (VERIFIED becomes an ANALYST badge) | Done, verified on old-format rows |

## Next

Auth is done in [0002_accounts_and_auth.md](0002_accounts_and_auth.md). Next: kicks, media and feeds, following "Next steps" in the MVP guide.
