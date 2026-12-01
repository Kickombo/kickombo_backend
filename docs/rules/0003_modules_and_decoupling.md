# Modules and Decoupling

_2026-11-29._ Kickombo's backend is a modular monolith: one deployable app made of modules that could each become a separate service with no change to their business logic. These rules keep that true.

## Layout

```
src/modules/<feature>/
  index.ts          public contract: the only file other modules may import
  module.ts         composition root: builds the use cases with their adapters
  domain/           entities, value objects, domain rules (no Prisma, no Express)
  application/      one use-case class per action
  ports/            interfaces the use cases depend on (repositories, hasher, mailer, events)
  infrastructure/   adapters implementing the ports (Prisma, bcrypt, JWT, nodemailer)
  http/ or graphql/ thin transport adapters: parse input, call a use case, shape the response
```

The shared kernel (`src/errors`, `src/messages`, `src/http`, `src/shared`) may be imported by any module. It holds no feature logic.

## Rules

1. **Import another module only through its `index.ts`.** Never reach into `@/modules/<other>/...`. ESLint (`kickombo/module-boundaries`, in `eslint/rules/`) enforces this and rule 3.
2. **A module owns its tables.** Only its repositories read or write them. Never `include` another module's data through Prisma; ask that module's contract instead. Foreign keys between modules are tolerated for now and are the one thing to remove when a module moves out.
3. **Use cases depend on ports, not adapters.** Prisma, Express, JWT and nodemailer appear only in `infrastructure/` and the transport folders. Dependencies are passed in through constructors in `module.ts`.
4. **Side effects across modules go through events.** A module publishes facts (`AccountDeleted`, `EmailVerified`) on the `EventBus` port and others subscribe. Events are plain, serialisable data with ids, never Prisma objects, so they can travel over a broker later. The app runs as several processes or servers and **every process receives every event**, so pick the listener by the work: `handleOnce(name, key, handler)` for anything that changes data or reaches the outside (emails, records, settling), which runs once per event across all processes; `subscribe` only for pushing to this process's own live connections. Plain `subscribe` for an email or a write does it once per process (backend plan 0012, finding 8).
5. **Transport is a thin adapter.** A controller or resolver holds no business rules, so the same use case can sit behind REST, GraphQL or a queue consumer.
6. **One responsibility per file**, as in [rules 0001](0001_engineering_rules.md).

## Moving a module out later

1. Replace the in-process contract other modules use with a client (HTTP or gRPC) that has the same interface.
2. Replace the in-memory `EventBus` adapter with a broker adapter (for example NATS, RabbitMQ or SQS).
3. Give the module its own database and drop the foreign keys that pointed across the boundary.

Nothing in `domain/` or `application/` changes.

## Existing code

Code outside `src/modules/` predates this rule. It moves into a module when its feature is next worked on; new features start as modules.
