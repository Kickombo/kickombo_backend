# Real-time Subscriptions

_2026-10-25_

How the frontend receives live updates from the backend. Background and the decision: [discovery 0003](../discovery/0003_realtime_graphql_subscriptions.md).

## Connecting

| | |
|---|---|
| URL | `ws://localhost:5500/api/graphql` locally (`wss://` in production); same path as the HTTP GraphQL endpoint |
| Protocol | [`graphql-ws`](https://github.com/enisdenjo/graphql-ws) (the `graphql-transport-ws` subprotocol). The older `subscriptions-transport-ws` protocol is **not** supported |
| Auth | Send the access token as connection params: `{ authorization: "Bearer <access token>" }` |

A connection without a valid token is closed with code **4403 Forbidden**. When you see 4403, refresh the access token and reconnect; don't retry with the same token.

Minimal client (any GraphQL client with a `graphql-ws` link works the same way):

```ts
import { createClient } from "graphql-ws";

const client = createClient({
  url: "ws://localhost:5500/api/graphql",
  connectionParams: () => ({ authorization: `Bearer ${getAccessToken()}` }),
});
```

Pass `connectionParams` as a function, so each reconnect sends the current token. The client reconnects automatically after network drops.

## Available subscriptions

### `matchUpdated(match_id: ID!): Match!`

Fires whenever the match's live state changes (status, minute, score). Use it on the Match Hub and the live score strip.

```graphql
subscription MatchUpdated($id: ID!) {
  matchUpdated(match_id: $id) {
    id
    status
    minute
    home_score
    away_score
    start_time
  }
}
```

`start_time` is an ISO 8601 string. `minute` is null outside `LIVE`.

## Coming next

Match events (goals, cards), new kicks in a match's live thread, and new notifications. Each is added here when it ships.
