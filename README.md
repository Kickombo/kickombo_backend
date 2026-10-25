# Kickombo Backend

Twitter for sports. Express 5, Apollo Server (GraphQL) plus REST, Prisma 7 on PostgreSQL. Uses **npm**.

Read [CLAUDE.md](CLAUDE.md) and [docs/rules/](docs/rules) before contributing.

## Running locally

1. `npm install`
2. `cp .env.example .env`, then set the two JWT secrets (`openssl rand -hex 32`). The database values already match `docker-compose.yml`.
3. Start Postgres: `npm run start:db` (needs Docker running). Without Docker, `npx prisma dev` starts a local Postgres; put the URL it prints into `DATABASE_URL`.
4. `npx prisma migrate deploy` to create the tables, then `npm run generate`
5. `npm run seed` for development data
6. `npm run dev`: REST at http://localhost:5500/api, GraphQL at http://localhost:5500/api/graphql (subscriptions over WebSocket on the same path), Swagger at http://localhost:5500/api/docs

`npm run studio` opens Prisma Studio to browse the database.
