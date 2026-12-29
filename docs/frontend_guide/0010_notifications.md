# Notifications

_2026-11-29._ How a client lists notifications, shows the unread count and keeps both live. Plan: [execution_plan/0008](../execution_plan/0008_notifications.md). Kicks: [0005](0005_kicks_media_and_feeds.md). Predictions: [0007](0007_predictions_and_leaderboard.md). WebSocket set-up: [0001](0001_realtime_subscriptions.md).

All GraphQL at `/api/graphql`, signed in.

## The list

```graphql
query Notifications($filter: NotificationFilter, $after: String) {
  notifications(filter: $filter, first: 20, after: $after) {
    items {
      id type reaction read created_at
      actor { ...UserSummaryFields }
      kick { ...KickCard }
      match { ...MatchCard my_prediction { outcome is_correct points } }
    }
    next_cursor
  }
}
```

Newest first. `filter`: `ALL` (default) or `MENTIONS` (mentions and replies).

| `type` | Row | Opens |
|---|---|---|
| `FOLLOW` | "**Bob** followed you" | Bob's profile |
| `REPLY` | "**Bob** replied" + `kick` (the reply) | The reply's thread |
| `QUOTE` | "**Bob** quoted your kick" + `kick` (the quote) | The quote |
| `MENTION` | "**Bob** mentioned you" + `kick` | The kick |
| `REKICK` | "**Bob** rekicked your kick" + `kick` (yours) | Your kick |
| `REACTION` | By `reaction`: `LIKE` liked, `AGREE` agreed with, `DISAGREE` disagreed with, `HOT_TAKE` called a hot take; + `kick` (yours) | Your kick |
| `PREDICTION_SETTLED` | No `actor`. "Your pick on **Arsenal vs Chelsea** was right, +3" from `match.my_prediction` (`is_correct`, `points`) | The match |

- One row per action; the same person doing the same thing again doesn't add another.
- Nothing arrives from people you blocked or muted, or who blocked you, and never about your own actions.
- When a kick is deleted, its notifications go too. If `kick` still comes back with `deleted: true` (deleted while the page was open), show the row without it.

## Unread count and reading

- `unreadNotificationCount` for the bell. Web shows the number (cap it at "20+"); the phone tab bar shows the concept's dot when it's above 0.
- `markNotificationsRead` marks everything read and returns how many were unread. Call it when the Notifications page opens; keep the rows that were unread highlighted for that visit (`read` was false when they loaded), then set the count to 0 in the cache.

## Live

```graphql
subscription { notificationAdded { id type reaction read created_at actor { ...UserSummaryFields } kick { ...KickCard } match { ...MatchCard } } }
```

Each new notification for you, as it happens. Add 1 to the unread count, and put it at the top of the list if it's open (unless already there, by `id`). After a reconnect, refetch the count and the list: nothing missed while offline is replayed.

Notifications are in the app only for now: no email or phone push.
