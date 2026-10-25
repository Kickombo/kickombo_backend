# Prisma 7 Upgrade and MongoDB Support

_2026-10-25_

## Findings

As of October 2026:

| Version | Status | MongoDB |
|---|---|---|
| 7.10.1 | Latest stable | Not supported ("coming in the near future") |
| 8.0.0-rc | Release candidate; GA expected October 2026 | Separate `@prisma/orm-mongo` package, also RC |
| 6.19 | Security fixes only, ending 19 November 2026 | Supported |

- `npm install prisma` (unpinned) now installs the 8 RC, because the `latest` tag points to it. Pin exact versions.
- Prisma 8 reportedly still lacks `$extends`, which `src/prisma/extensions/createUser.ts` uses.

Sources: [Prisma v7 MongoDB docs](https://www.prisma.io/docs/orm/v7/core-concepts/supported-databases/mongodb), [Prisma release status](https://www.prisma.io/docs/orm/release-status), [Prisma 7 AMA](https://blog.prisma.io/blog/prisma-7-ama-clearing-up-the-why-behind-the-changes), [Prisma 7 upgrade guide](https://www.prisma.io/docs/orm/more/upgrade-guides/upgrading-versions/upgrading-to-prisma-7).

## What the upgrade to 7.10.1 changed

- **Datasource URL moved** from the schema to `prisma.config.ts`. This is what the VS Code Prisma extension warning ("datasource URL ... not supported in Prisma 7") was about.
- **Generator** is now `prisma-client` with a required `output` (`src/prisma/generated`). We set `moduleFormat = "cjs"` and `importFileExtension = ""` so the project can stay CommonJS with ts-node, instead of migrating to ESM.
- **Driver adapter required:** `src/prisma/client.ts` builds the client with `@prisma/adapter-pg`.
- **`.env` is no longer loaded automatically:** `prisma.config.ts` and `client.ts` import `dotenv/config`.
- **Generation and seeding are explicit:** `migrate dev` no longer runs `generate` or the seed. The `migrate`, `build`, `seed` and `db:reset` scripts were updated.
- `prisma.config.ts` reads `DATABASE_URL` strictly, so every Prisma CLI command (including `generate`) needs it set.

## Pitfall: `pg.js` shadowed the `pg` driver

`tsconfig.json` sets `baseUrl: "./"`, and `tsconfig-paths` resolves bare imports against it. A scratch file `backend/pg.js` therefore replaced the real `pg` package at runtime and in type checks, so the database adapter would have loaded the wrong module. The file was moved to `backend/scratch/pg.js`.

**Rule:** never name a root-level file after an npm package.

## Testing without Docker

`npx prisma dev` starts a local Postgres-compatible server without Docker. It was used to verify the migration and seed end to end.
