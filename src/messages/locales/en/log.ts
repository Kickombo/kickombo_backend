// Log lines are for the team, so they are only ever written in the default locale
export const log = {
  SERVER_LISTENING: "Server listening on localhost:{port}",
  DOCS_AVAILABLE: "Docs available at http://localhost:{port}/api/docs",
  REQUEST_FAILED: "Request failed: {method} {path}",
  GRAPHQL_FAILED: "GraphQL operation failed: {operation}",
  SUBSCRIPTION_REFUSED: "Subscription connection refused: {reason}",

  SEED_SKIPPED: "Database already has users; run `npm run db:reset` to reseed. Nothing changed.",
  SEED_STARTED: "Starting database seeding...",
  SEED_COMPLETED: "Database seeding completed successfully!",
  SEED_FAILED: "Error seeding database",
  SEED_SPORTS: "Seeding sports and competitions...",
  SEED_TEAMS: "Seeding teams...",
  SEED_USERS: "Seeding users...",
  SEED_MATCHES: "Seeding matches...",
  SEED_KICKS: "Seeding kicks...",
  SEED_ANALYSIS: "Seeding analysis boards...",
  SEED_PREDICTIONS: "Seeding predictions...",
  SEED_SOCIAL: "Seeding follows, rekicks and reactions...",
  SEED_COUNTERS: "Recomputing counters...",
  SEED_SETTLEMENT: "Settling completed matches...",
  SEED_KICK_MISSING: "Seed kick \"{key}\" has not been created yet",
};
