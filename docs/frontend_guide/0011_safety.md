# Safety: block, mute, report and rate limits

_2026-11-30._ How a client blocks, mutes and reports, and what happens when someone goes too fast. Plan: [execution_plan/0009](../execution_plan/0009_safety.md). Profiles: [0008](0008_profiles.md). Notifications: [0010](0010_notifications.md).

Put these in the "More options" (…) menu on other people's kicks and on profiles. Your own kicks keep Delete.

## Block and mute (GraphQL)

```graphql
mutation { block(user_id: $id) }    # also unblock, mute, unmute; each returns true and is safe to repeat
query { profile(username: $u) { blocked_by_viewer muted_by_viewer followed_by_viewer } }
```

| Action | What happens | They're told? |
|---|---|---|
| Block | You stop seeing each other's kicks; follows end both ways; notifications between you go | No |
| Mute | Their kicks leave your feeds and their notifications stop; you still follow them | No |

- Menu labels flip with `blocked_by_viewer` / `muted_by_viewer`: "Block @name" / "Unblock @name", "Mute @name" / "Unmute @name".
- **A profile you blocked** still loads, with `blocked_by_viewer: true`: show the header, "You blocked @name" and an Unblock button, and no tabs or kicks. Someone who blocked you comes back as `null`: "This account doesn't exist".
- After blocking or muting from a kick, refetch the feed so their kicks go.
- Errors: `SOCIAL_CANNOT_BLOCK_SELF`, `SOCIAL_CANNOT_MUTE_SELF`, `USER_NOT_FOUND`.

## Report (REST)

```http
POST /api/reports
Authorization: Bearer <token>

{ "kick_id": "…", "reason": "SPAM", "details": "optional" }     // or { "user_id": "…", … }
```

- Exactly one of `kick_id` or `user_id`. `reason`: `SPAM`, `ABUSE`, `HATE`, `MISINFORMATION`, `OTHER`. `details` is optional, up to 500 characters (a setting).
- `201` with `{ report: { id, status } }`. Reporting the same thing again returns the same open report: show the same thank-you.
- After a report, offer "Block @name" and "Mute @name" in the same dialog.
- Errors: `VALIDATION_FAILED` (`details`: `kick_id`/`one_of`, `reason`/`allowed`, `details`/`max`), `REPORT_SELF`, `KICK_NOT_FOUND`, `USER_NOT_FOUND`.

Moderators (and admins) review reports under `/api/admin/moderation` (list, action, dismiss, lift a suspension); screens come with the admin portal.

## Suspended accounts

A suspended account's requests stop working at once (treat it like being signed out), and signing in fails with `ACCOUNT_SUSPENDED` (403): show "This account is suspended." on the sign-in screen.

## Rate limits

Over a limit, the request fails with `RATE_LIMITED` (HTTP 429 over REST; the same `code` in GraphQL `extensions`) and `details.retry_after_seconds`. Show "You're going a bit fast. Try again in N minutes." and don't retry on your own.

| Action | Default limit | Counted per |
|---|---|---|
| Sign in | 10 per 15 minutes | Address |
| Sign up | 5 per hour | Address |
| Password reset request | 5 per hour | Address |
| Kicks (posts, replies, quotes, shared picks, boards) | 30 per hour | Person |
| Reactions | 300 per hour | Person |
| Follows | 100 per hour | Person |
| Reports | 20 per day | Person |

All are settings, so they can change without an app update.
