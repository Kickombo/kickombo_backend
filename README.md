# Kickombo Backend

Twitter for sports. Express 5, Apollo Server (GraphQL) plus REST, Prisma 7 on PostgreSQL. Uses **npm**.

Read [CLAUDE.md](CLAUDE.md) and [docs/rules/](docs/rules) before contributing.

## First time

1. `npm install`
2. `cp .env.example .env`, then set `JWT_ACCESS_TOKEN_SECRET` (`openssl rand -hex 32`). The database values already match `docker-compose.yml`.
3. Start Postgres: `npm run start:db` (needs Docker running; runs in the background, stop it with `docker compose down`). Without Docker, `npx prisma dev` starts a local Postgres; put the URL it prints into `DATABASE_URL`.
4. `npm run setup`: applies every migration, generates the Prisma client and seeds development data.
5. `npm run dev`. REST is at http://localhost:5500/api, GraphQL at http://localhost:5500/api/graphql (subscriptions over WebSocket on the same path), and Swagger at http://localhost:5500/api/docs (see [API docs](#api-docs)).

Seed logins are `<username>@kickombo.com`; the users and passwords are in `src/prisma/seed/UserSeeder.ts`.

## API docs

Two live pages, generated from the code, so they always match what the server runs:

| Page | Covers |
|---|---|
| http://localhost:5500/api/docs (Swagger; spec at `/api/docs.json`) | REST: auth, your account, uploads, reports, admin tools |
| http://localhost:5500/api/graphql (open it in a browser) | GraphQL: everything else (kicks, feeds, follows, matches, predictions, profiles, notifications, views), plus live updates (subscriptions) |

Each feature lives in exactly one of the two ([rule 5](docs/rules/0001_engineering_rules.md)).

**Signing in on the pages:** call `POST /api/auth/login` in Swagger (seed logins above), copy `access_token`, then:
- Swagger: **Authorize**, paste the token.
- GraphQL page: under **Headers**, add `Authorization` with `Bearer <token>`.

Both pages are on outside production and off in production. `API_DOCS="true"` turns them on (staging), `API_DOCS="false"` turns them off.

**How features fit together:** [docs/frontend_guide/](docs/frontend_guide) walks through each one with the calls to make:

| Guide | About |
|---|---|
| [0001](docs/frontend_guide/0001_realtime_subscriptions.md) | Live updates over WebSocket |
| [0002](docs/frontend_guide/0002_error_codes_and_responses.md) | Response shape and error codes |
| [0003](docs/frontend_guide/0003_roles_tiers_and_badges.md) | Roles, plans and badges |
| [0004](docs/frontend_guide/0004_auth_flows.md) | Sign up, sign in, tokens, email, password |
| [0005](docs/frontend_guide/0005_kicks_media_and_feeds.md) | Kicks, uploads and feeds |
| [0006](docs/frontend_guide/0006_matches_and_match_hub.md) | Matches and the Match Hub |
| [0007](docs/frontend_guide/0007_predictions_and_leaderboard.md) | Predictions and the leaderboard |
| [0008](docs/frontend_guide/0008_profiles.md) | Profiles |
| [0009](docs/frontend_guide/0009_formation_board.md) | The formation board |
| [0010](docs/frontend_guide/0010_notifications.md) | Notifications |
| [0011](docs/frontend_guide/0011_safety.md) | Block, mute and report |
| [0012](docs/frontend_guide/0012_view_counts.md) | View counts |

## After every pull

```bash
npm install          # if package.json changed
npm run db:update    # applies new migrations, regenerates the Prisma client
```

`npm run db:update` is safe to run every time: it does nothing when there is nothing new. The generated client (`src/prisma/generated/`) isn't committed, so skipping it after a schema change gives type errors that look unrelated.

## Changing the schema

Edit `src/prisma/schema/*.prisma`, then run `npm run migrate` (creates and applies a migration, then regenerates the client). Commit the new folder in `src/prisma/schema/migrations/`. Never edit a migration that's already committed.

## Other commands

| Command | What it does |
|---|---|
| `npm run db:reset` | Drops the local database, re-applies migrations and seeds (local only) |
| `npm run studio` | Prisma Studio, to browse the database |
| `npm test` | Vitest: creates and migrates `kickombo_test` (local Postgres must be running), then runs `test/**/*.test.ts` |
| `npm run test:watch` | The same, rerunning on change |
| `npm run worker:matches` | The match data sync as its own process (fixtures every few hours, live scores every few seconds). Without a provider key it plays a demo match |
| `npm run lint` | ESLint, including the no-hard-coded-text and module-boundary rules |
| `npm run build` | Production build into `build/` |
