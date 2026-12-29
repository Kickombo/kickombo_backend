# Kickombo backend

Twitter for sports (football first). Node.js, Express 5, Apollo Server (GraphQL) plus REST, Prisma 7 on PostgreSQL.

## Rules (must follow)

- [docs/rules/0001_engineering_rules.md](docs/rules/0001_engineering_rules.md): object-oriented and SOLID, short single-responsibility files, never silently drop data, no AI attribution in commits or PRs, one API home per feature, pinned Prisma, no hard-coded text (message vault and error codes).
- [docs/rules/0003_modules_and_decoupling.md](docs/rules/0003_modules_and_decoupling.md): modular monolith; modules talk only through `index.ts` and events, own their tables, and depend on ports, so any module can become a microservice.
- [docs/rules/0002_documentation_conventions.md](docs/rules/0002_documentation_conventions.md): where docs go, and `[NNNN]_[name].md` naming.

## Key docs

- Product: `docs/PRD.md`, `docs/roadmap.md`
- MVP scope and API ownership: `docs/mvp-implementation-guide.md`
- Plans: `docs/execution_plan/`; discoveries: `docs/discovery/`; frontend guides: `docs/frontend_guide/`

## Commands

- First time: `npm install`, `cp .env.example .env`, `npm run start:db`, `npm run setup`, `npm run dev`
- After every pull: `npm run db:update` (applies new migrations, regenerates the Prisma client)
- `npm run migrate`: create and apply a migration after a schema change, then generate the client
- `npm run seed` / `npm run db:reset`: seed / reset and reseed (local databases only)
- `npm test`: Vitest against `kickombo_test` (created and migrated automatically; needs the local Postgres)
- `npm run lint`: includes the message-vault rule (no hard-coded text) and the module-boundary rule

All Prisma commands need `DATABASE_URL` (see `.env.example`). Details: README.md.

## PACE

Current: `phase`
