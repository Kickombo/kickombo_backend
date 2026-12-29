# Profiles

_2026-11-29._ How a client shows and edits a profile (concept board: **Mobile · Profile**). Plan: [execution_plan/0006](../execution_plan/0006_profiles.md). Media upload: [0005](0005_kicks_media_and_feeds.md). Predictions: [0007](0007_predictions_and_leaderboard.md).

All GraphQL at `/api/graphql`. Profile pages live at `/u/<username>`.

## Reading a profile

```graphql
query Profile($u: String!) {
  profile(username: $u) {          # "@ada", "Ada" and "ada" all work
    id username display_name bio location website avatar_url cover_url joined_at
    verification is_verified is_premium
    favourite_teams { id name short_code primary_color logo_url }
    followers_count following_count followed_by_viewer
    is_me
    prediction_stats { credibility_score is_new accuracy season_rank prediction_points predictions_settled predictions_correct }
  }
}
```

| Field | Notes |
|---|---|
| `profile` | `null` when there's no such person, **or they blocked you**: show "This account doesn't exist" either way. If **you** blocked them, it comes back with `blocked_by_viewer: true`: show the header with "You blocked @name" and Unblock, and no kicks |
| `cover_url` | The banner; when null, draw the concept's pitch pattern |
| `is_me` | Show **Edit profile** instead of **Follow** |
| `followed_by_viewer` | Follow / Following button state; null when signed out or on your own profile |
| `prediction_stats` | The three tiles: **Credibility** (`credibility_score`, or "New" while `is_new`), **Accuracy** (`accuracy` × 100 %, "—" when null), **Leaderboard** (`#season_rank`, "—" when null) |

## The tabs

| Tab | Query |
|---|---|
| Kicks | `userKicks(user_id, tab: KICKS)`: posts and rekicks, no replies |
| Analysis | `userKicks(user_id, tab: ANALYSIS)` |
| Predictions | `userPredictions(user_id)` (guide 0007): each with its `match`, open picks have `is_correct: null` |
| Media | `userKicks(user_id, tab: MEDIA)`: posts with photos or video |

Followers and Following lists: `followers(user_id)` and `following(user_id)` (guide 0005).

## Editing your profile

| Mutation | Notes |
|---|---|
| `updateProfile(input: { display_name, bio, location, website })` | Only the fields you send change; empty text clears bio, location or website. Display name can't be empty |
| `setAvatar(media_id)` / `setCover(media_id)` | Upload the photo through REST `/api/media` first (guide 0005), then pass its id. Images only, yours, not already on a kick |
| `setFavouriteTeams(team_ids)` | Replaces the list, kept in the order given; up to 3. Favourite clubs feed the For you feed |
| `searchTeams(query, first)` | Clubs by name or three-letter code, for the club picker |

Every one returns the updated `Profile`.

**Limits are settings** (defaults: bio 160 characters, location 30, website must be http(s), 3 clubs, display name 50). A bad edit fails with `VALIDATION_FAILED` and lists each problem in `extensions.details`, e.g. `{ field: "bio", rule: "max", max: 160 }`, `{ field: "website", rule: "url" }`, `{ field: "team_ids", rule: "max", max: 3 }`. Show the message next to that field.

Username and email can't be changed yet.
