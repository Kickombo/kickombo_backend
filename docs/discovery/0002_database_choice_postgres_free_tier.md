# Database Choice: PostgreSQL on a Free Tier

_2026-10-25. Decided by Possible._

## Question

Start on MongoDB (Atlas 500 MB free tier) for cost, and move to PostgreSQL later?

## Findings

- **Moving from MongoDB to PostgreSQL later means rewriting code, not just reconfiguring.** Prisma Client calls mostly carry over, but MongoDB has no composite primary keys, no migrations (`db push` only), emulated foreign keys and cascades, and transactions that need a replica set. Raw queries (feeds, trending, leaderboard) differ completely.
- **The data migration** is a one-off script that reads, writes in dependency order and verifies. It's moderate effort if the data stays relational with string UUIDs. The risk is dirty data MongoDB accepted (orphaned references, missing fields) surfacing during the move.
- **Prisma 7 does not support MongoDB** (see [0001](0001_prisma_7_upgrade_and_mongodb_support.md)).
- **Free PostgreSQL tiers match or beat Atlas:**
  - Neon: about 1 GB per project, scales to zero, branching
  - Prisma Postgres: 2 GB, but capped at 200,000 operations a month
  - Supabase: 500 MB, and projects pause after a week idle
- **Media is not stored in the database** (S3 or Cloudinary), so 500 MB to 1 GB of rows lasts a long time.

Sources: [Prisma: serverless Postgres compared](https://www.prisma.io/blog/serverless-postgres), [Swyftstack](https://swyftstack.com/blog/free-postgresql-hosting), [Layerbase: Neon vs Supabase](https://layerbase.com/blog/neon-vs-supabase).

## Decision

PostgreSQL from day one, with the latest stable Prisma (7.10.1). **Neon** is the recommended host for the free tier, and local development uses Docker Postgres (`docker-compose.yml`) or `npx prisma dev`. Growing beyond the free tier is a standard dump and restore to a paid plan, with no code changes.
