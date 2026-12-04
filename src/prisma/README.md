# Kickombo Database Seeding

`src/prisma/seed/` populates a local database with development data. Football is the only sport: Premier League and NPFL competitions, 12 teams, 6 users, upcoming, live and completed matches with events, kicks (media, live thread, a reply, a quote), a formation board, predictions (completed matches settled through the predictions module with the default scoring values), follows, rekicks, reactions and follow notifications.

## Running it

```bash
npm run seed      # seeds an empty database
npm run db:reset  # drops everything, applies migrations, seeds
```

The seed refuses to run when the database already has users, so it can never write over real data. Use `db:reset`, and only against a local database. Every command needs `DATABASE_URL` (see `.env.example`).

Seed logins use `<username>@kickombo.com`. The users cover every combination: admin, moderator, verified only (tacticslab), premium only (adapredicts), both (terracetalk), neither and email unconfirmed (newfan). The passwords are in `seed/UserSeeder.ts`.

## Structure

One seeder per file, each extending `BaseSeeder`, run in order by `seed/index.ts`:

| Seeder | Creates |
|---|---|
| `SportSeeder` | Football and its competitions |
| `TeamSeeder` | Teams with short codes and colours |
| `UserSeeder` | Users, profiles and favourite teams |
| `MatchSeeder` | Matches and match events |
| `KickSeeder` | Standard kicks, media, live-thread kicks, a reply and a quote |
| `AnalysisSeeder` | An ANALYSIS kick with a formation board |
| `PredictionSeeder` | Predictions and a PREDICTION kick |
| `SocialSeeder` | Follows, rekicks, reactions and follow notifications |
| `CounterSeeder` | Recomputes the denormalised counters (follows, kick counts, prediction tallies, hashtags) |
| `SettlementSeeder` | Settles completed matches through `PredictionSettlementService`, so points and credibility follow the real rules |

`SeedLookup` is injected into every seeder and resolves rows by natural key (username, team short code, external id), so seeders don't pass ids to each other. To add data, add a seeder class and register it in `index.ts`.
