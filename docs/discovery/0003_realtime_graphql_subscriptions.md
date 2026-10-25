# Real Time: GraphQL Subscriptions

_2026-10-25. Decided by Possible, "as long as that works well"._

## Decision

All real-time features go through **GraphQL subscriptions** on the existing Apollo schema:
- live score, minute and match events
- new kicks in a match's live thread
- new notifications

There is no Socket.io server. The frontend's `socket.io-client` scaffold is to be replaced (see `frontend/docs/discovery/0001_backend_contract_and_realtime_mismatch.md`).

## How it's built (2026-10-25)

- **Transport:** WebSocket using the `graphql-ws` protocol, on the same HTTP server and path as `/api/graphql` (`src/graphql/subscription-server.ts`). HTTP and WebSocket share one executable schema (`src/graphql/schema.ts`).
- **Auth:** the access token is sent in the connection parameters and checked once on connect, using the same `TokenService` as the REST middleware. A missing or invalid token closes the socket with 4403.
- **Events:** published by publisher classes in `src/services/realtime/` (first one: `MatchPublisher`) through `src/prisma/pubsub.ts` (`graphql-subscriptions` PubSub, in memory). That only works with a single server instance. Running several instances needs a shared PubSub (for example Redis), which is a later step.
- **Frontend client:** any GraphQL client that speaks `graphql-ws` (for example Apollo Client or urql). That's the frontend's call.

First subscription: `matchUpdated(match_id)`. Client usage is in [frontend_guide 0001](../frontend_guide/0001_realtime_subscriptions.md).

## What "works well" means

Check these once the Match Hub subscriptions exist:

| Check | Target |
|---|---|
| Score update reaches an open Match Hub after the provider sync writes it | under 2 seconds |
| Network drop on mobile | client reconnects and resubscribes without a reload |
| Expired or missing token | connection refused, with a clear error |
| Many viewers on one live match | measured with a load test before launch |

First end-to-end test (2026-10-25, local): no token gives 4403; a signed-in client received its own match's update 20 ms after publishing, and an update for a different match was filtered out. The reconnect and load checks still need doing.

## Fallback if it doesn't

Keep the subscription schema and resolvers, and switch only the transport to Server-Sent Events (`graphql-sse`). Subscriptions are transport-independent, so a fallback doesn't touch the schema, the resolvers or the frontend's queries; only the client link changes.
