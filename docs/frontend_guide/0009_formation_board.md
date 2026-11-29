# Formation Board

_2026-11-29._ How a client builds, posts and draws a formation (concept: the analysis kick and the composer's "Formation board" tool). Plan: [execution_plan/0007](../execution_plan/0007_formation_board.md). Kicks: [0005](0005_kicks_media_and_feeds.md). Clubs: [0008](0008_profiles.md) (`searchTeams`).

All GraphQL at `/api/graphql`.

## Drawing a board

Every kick has `board`; it's set on `ANALYSIS` kicks.

```graphql
fragment BoardFields on Kick {
  board {
    formation caption team_color
    team { id name short_code primary_color logo_url }
    slots { index role x y label shirt_number }
  }
}
```

| Field | Notes |
|---|---|
| `slots` | Always 11, in `index` order, the keeper (`GK`) first |
| `x`, `y` | 0 to 1. `x` runs from the team's own goal line to the opponent's, `y` from the left touchline to the right. Draw the pitch **horizontally**, attacking left to right as in the concept: `left = x`, `top = y` |
| `role` | `GK LB CB RB LWB RWB DM CM LM RM AM LW RW ST CF` |
| dot | Show `shirt_number`, else nothing; `label` under the dot. Keeper amber (`#FFB547`), others `team_color`, or white (`#E7E9EA`) when it's null. Pick black or white text by the colour's lightness |
| `caption` | On the pitch, bottom left, like "In possession · 2-3-5". May be null |
| `team` | The club under the board (footer, beside "Formation board"). May be null |

## Building one

1. `formationPresets { formation slots { index role x y } }`: the shapes a fan can pick (from settings, so new ones appear without an app update), each with starting positions. Start from these; don't hard-code shapes.
2. Let the fan drag players (keep `x` and `y` between 0 and 1), name them, give shirt numbers, pick a club (`searchTeams`) and write a caption. Changing the shape resets positions to its preset, keeping names and numbers by `index`.
3. Post:

```graphql
mutation Post($board: FormationInput!, $content: String, $match: ID) {
  postFormation(content: $content, match_id: $match, board: $board) { ...KickCard ...BoardFields }
}
```

`board` is `{ formation, slots: [{ index, role, x, y, label, shirt_number }], team_id, caption }`. The text is optional. It returns the new kick, ready to put at the top of the feed.

## When the server refuses it

`VALIDATION_FAILED`, with every problem in `extensions.details`:

| `field` | `rule` | Meaning |
|---|---|---|
| `formation` | `allowed` | Not one of `formationPresets` |
| `slots` | `count` (`count: 11`), `indexes`, `one_keeper` | Not 11 players, indexes not 0-10 once each, or not exactly one `GK` at index 0 |
| `slots[i].x` / `.y` | `range` | Off the pitch |
| `slots[i].label` | `max` | Name too long (default 20) |
| `slots[i].shirt_number` | `range`, `unique` | Not 1-99, or two players share it |
| `caption` | `max` | Too long (default 40) |
| `team_id` | `exists` | No such club |

`i` is the position in the list you sent. The limits are settings. A posted board can't be edited: delete the kick and post again.
