# Engineering Rules

These rules apply to everyone working on Kickombo, people and AI assistants alike. If a rule blocks you, raise it with Possible; don't work around it.

## 1. Code structure: object-oriented and SOLID

All code is written object-oriented and follows SOLID:

| Principle | What it means here |
|---|---|
| **S**ingle responsibility | A class or module has one reason to change. A seeder seeds one thing; a service owns one domain. |
| **O**pen/closed | Extend behaviour by adding a class, not by editing a growing `if`/`switch`. New analysis tools are a new `BoardKind` with its own validator, not branches in a shared one. |
| **L**iskov substitution | Subclasses honour the parent's contract. Every `BaseSeeder` can be run by `DatabaseSeeder` without special cases. |
| **I**nterface segregation | Small, focused interfaces. Don't make a caller depend on methods it doesn't use. |
| **D**ependency inversion | Depend on abstractions and inject dependencies (pass the Prisma client, mailer or storage service in; don't import a global inside business logic). |

Example in the codebase: `src/prisma/seed/`. There is one seeder class per file, they share a `BaseSeeder` contract, a `SeedLookup` is injected, and an orchestrator only runs them in order.

Modules and their boundaries (so any feature can later become its own service) are in [0003_modules_and_decoupling.md](0003_modules_and_decoupling.md).

## 2. Short files, one responsibility each

- Each file has one responsibility. Split a file before it grows long: a few hundred lines at most.
- When replacing a long legacy file, the replacement is several small files, not one big one.
- The Prisma schema follows the same rule: it is split by domain in `src/prisma/schema/`.

## 3. Never silently leave data out

Dropping fields, records or columns that a task didn't explicitly say to exclude is the product owner's decision. Offer it as a choice (for example anonymise vs drop) before implementing. This covers schema changes that drop columns, migrations, exports, API responses and seed data.

## 4. Commits and pull requests

- No AI attribution lines (`Co-Authored-By: Claude` or similar) in commit messages or PR descriptions.
- One logical change per commit.

## 5. API ownership: GraphQL and REST

Per [api-decision.md](../api-decision.md), every feature has exactly one home, never both. The current split is in the "API ownership" table of [mvp-implementation-guide.md](../mvp-implementation-guide.md). In short: auth, media upload, reports and external integrations are REST; feeds, social, matches, predictions and analysis are GraphQL, with subscriptions for real time.

**Every REST route is documented.** A module hands out each router with its OpenAPI docs as a `RestApi` (`{ router, docs }`, docs in the module's `http/` folder, built with `RestDoc` from `@/shared/apidocs`), and `app.ts` mounts it with `ApiDocs.mount`, which serves both. The Swagger page is at `/api/docs` and the spec at `/api/docs.json`. `test/http/api-docs.test.ts` fails if a route is served without docs or documented without being served. GraphQL documents itself at `/api/graphql` from the schema's descriptions: every query, mutation, subscription, type, input and enum gets one (`test/graphql/schema-docs.test.ts` checks), and so does any field whose meaning isn't plain from its name. Both pages follow `API_DOCS` (on outside production).

## 6. Database and Prisma

- **Database:** PostgreSQL (see [discovery 0002](../discovery/0002_database_choice_postgres_free_tier.md)).
- **Prisma is pinned to an exact version** (currently `7.10.1`). Never use `^` ranges for `prisma`, `@prisma/client` or `@prisma/adapter-pg`. Upgrading is a deliberate task (see [discovery 0001](../discovery/0001_prisma_7_upgrade_and_mongodb_support.md)).
- The connection URL, migrations path and seed command live in `prisma.config.ts`, not the schema.
- The generated client lives in `src/prisma/generated/`. Import from `@/prisma/generated/client`, never from `@prisma/client`, and never edit or commit the generated files.
- Schema changes go through `npm run migrate` (a migration file is committed). Never edit an applied migration.
- The seed refuses to run on a database that already has users. Reseed with `npm run db:reset`, and only against a local database.

## 7. Package manager

npm only. Commit `package-lock.json`; never add a `yarn.lock` or `pnpm-lock.yaml`.

## 8. Secrets

`.env` files are never committed. `.env.example` holds placeholders only, never real values.

## 9. Repository hygiene

- Never commit `.vscode/` or any editor task that runs on folder open (see [discovery 0004](../discovery/0004_security_incident_vscode_autorun_payload.md)).
- Read `git status` before every commit; never commit blindly with `git add .`.
- A file whose content doesn't match its extension is hostile until checked: don't open, run or "fix" it, report it.

## 10. Messages and errors: no hard-coded text

- Every message (success, update, error, info and log) lives in the message vault, `src/messages/locales/<locale>/`, and is read with `t("category.KEY", params)`. English (`en`) is the source; another locale must have exactly the same keys, or the type check fails.
- Errors are thrown as `new AppError(ErrorCode.X)`. A new code needs an HTTP status in `src/errors/error-catalogue.ts` and a message in every locale; the compiler enforces both. Never rename an existing code, because clients switch on it.
- REST responses go through `ApiResponse` (one shape: `success`, `code`, `message`, `data` or `details`); GraphQL errors carry the same code in `extensions.code`.
- Responses use the caller's locale (`Accept-Language`); logs always use the default locale.
- `npm run lint` rejects literal text in errors, logs and responses.

## 11. Documentation

Plans, guides, discoveries and rules go in `docs/` following [0002_documentation_conventions.md](0002_documentation_conventions.md).
