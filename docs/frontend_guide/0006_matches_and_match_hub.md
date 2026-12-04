# Matches and the Match Hub

_2026-11-29._ How a client lists matches, shows the Match Hub and keeps it live. Plan: [execution_plan/0004](../execution_plan/0004_hot_takes_matches_match_hub.md). Kicks and feeds: [0005](0005_kicks_media_and_feeds.md). WebSocket set-up and the 4403 close: [0001](0001_realtime_subscriptions.md).

Everything here is GraphQL at `/api/graphql`; live updates are subscriptions over the WebSocket on the same path.

## Lists

```graphql
query Matches($after: String) {
  matches(status: LIVE, first: 20, after: $after) {   # optional: competition_id, team_id
    items { ...MatchCard }
    next_cursor
  }
}
```

- `LIVE` and `UPCOMING` come soonest first; `COMPLETED` comes most recent first. `POSTPONED` and `CANCELLED` exist too.
- Paging works like every list: pass `next_cursor` as `after`; `null` means the end.

## One match

```graphql
fragment MatchCard on Match {
  id status minute home_score away_score start_time round
  competition { id name short_name }
  home_team { id name short_code primary_color logo_url }
  away_team { id name short_code primary_color logo_url }
  split { home_win draw away_win total }
}

query Match($id: ID!) {
  match(id: $id) { ...MatchCard events { id type minute team_id player_name detail } }
}
```

| Field | Notes |
|---|---|
| `minute` | The live clock; `null` outside `LIVE` |
| `home_score`, `away_score` | `null` before kick-off |
| `events` | Goals (`GOAL`, `PENALTY_GOAL`, `OWN_GOAL`), cards (`YELLOW_CARD`, `RED_CARD`; a second yellow is a red) and substitutions, in minute order. `team_id` says which side; `detail` holds the assist ("assist: J. Maddison") or, for a substitution, the player coming on |
| `split` | The fans' prediction split; all zeros until predictions launch. Show "No predictions yet" when `total` is 0 |
| `short_code` | Three letters for badges. Some providers don't send one, so it may be made from the name |
| `logo_url` | The club crest when the provider has one; otherwise draw a badge with `short_code` on `primary_color` |

`match(id)` returns `null` for an unknown id.

## The live thread

```graphql
query MatchThread($id: ID!, $after: String) {
  matchThread(match_id: $id, first: 20, after: $after) {
    items { id at kick { ...KickCard } }
    next_cursor
  }
}
```

Every kick tagged to the match, replies included, newest first, with blocks and mutes applied. Post into it with `createKick(input: { content, match_id })`.

## Live updates

All three need a signed-in WebSocket connection (`{ authorization: "Bearer <token>" }` in the connection params).

| Subscription | Pushes | What to do with it |
|---|---|---|
| `matchUpdated(match_id)` | The whole `Match` when its score, minute or status changes | Nothing: with `Match` cached by `id`, Apollo replaces it everywhere it shows (strip, rail, hub) |
| `matchEventAdded(match_id)` | Each new `MatchEvent` | Append to `match.events` unless already there (by `id`) |
| `liveThreadKick(match_id)` | Each new `Kick` on the match, as it's posted | Prepend to the thread unless already there (your own post may also arrive through your refetch) |

Updates arrive within a few seconds of the data provider; nothing needs polling. Each event is sent once. Updates sent while the socket was down are not replayed, so after a reconnect, refetch `match` and `matchThread`.

## Where the data comes from

A sync worker pulls fixtures and live scores from the data provider (API-Football) and announces changes; without a provider key, development runs one demo match that plays out in real time (Lagos Lions vs Abuja Eagles). Stats, Lineups and H2H aren't available yet: show those tabs as "Soon".
