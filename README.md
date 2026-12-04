# Kickombo Backend

Twitter for sports. Express 5, Apollo Server (GraphQL) plus REST, Prisma 7 on PostgreSQL. Uses **npm**.

Read [CLAUDE.md](CLAUDE.md) and [docs/rules/](docs/rules) before contributing.

## First time

1. `npm install`
2. `cp .env.example .env`, then set `JWT_ACCESS_TOKEN_SECRET` (`openssl rand -hex 32`). The database values already match `docker-compose.yml`.
3. Start Postgres: `npm run start:db` (needs Docker running; runs in the background, stop it with `docker compose down`). Without Docker, `npx prisma dev` starts a local Postgres; put the URL it prints into `DATABASE_URL`.
4. `npm run setup`: applies every migration, generates the Prisma client and seeds development data.
5. `npm run dev`. REST is at http://localhost:5500/api, GraphQL at http://localhost:5500/api/graphql (subscriptions over WebSocket on the same path), and Swagger at http://localhost:5500/api/docs.

Seed logins are `<username>@kickombo.com`; the users and passwords are in `src/prisma/seed/UserSeeder.ts`.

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
