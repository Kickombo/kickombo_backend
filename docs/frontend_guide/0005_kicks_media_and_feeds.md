# Kicks, Media and Feeds

_2026-11-29._ How a client posts kicks with photos or video, reacts, rekicks, follows people and reads feeds and threads. Plan: [execution_plan/0003](../execution_plan/0003_kicks_media_social_feeds.md). Errors: [0002](0002_error_codes_and_responses.md). Auth: [0004](0004_auth_flows.md).

Uploads are REST (`/api/media`); everything else is GraphQL at `/api/graphql`. Signed-in calls send `Authorization: Bearer <access_token>`.

## Limits are settings

Every limit below is a default that an admin can change without a release (lengths, sizes, counts, file types). Don't hard-code them in the app beyond a friendly first check: always show the backend's error, which carries the current limit in its message.

| Limit | Default | Error when exceeded |
|---|---|---|
| Kick length | 500 characters (emoji count as one) | `KICK_TOO_LONG` |
| Images per kick | 4 (or one video, never both) | `MEDIA_SET_NOT_ALLOWED` |
| Image size and types | 10 MB; JPEG, PNG, WebP, GIF | `MEDIA_TOO_LARGE`, `MEDIA_TYPE_NOT_ALLOWED` |
| Video size and types | 30 MB; MP4, MOV, WebM | `MEDIA_TOO_LARGE`, `MEDIA_TYPE_NOT_ALLOWED` |
| Video length | 2:20 (140,000 ms), as reported by the app | `MEDIA_TOO_LONG` |
| Upload link lifetime | 15 minutes | `MEDIA_UPLOAD_LINK_INVALID` |

## Posting a kick with media

1. **Announce each file:** `POST /api/media/uploads` with `{ kind: "IMAGE" | "VIDEO", mime_type, size_bytes, width?, height?, duration_ms? }`. `duration_ms` is required for video. Reply (`UPLOAD_READY`, 201): `{ media: { id, status: "PENDING", url, ... }, upload: { url, method: "PUT", headers, expires_at } }`.
2. **Send the bytes:** `PUT upload.url` with exactly `upload.headers` and the raw file as the body (not form data). The size must match `size_bytes` exactly. In development the URL points at the API; in production it points at the storage service (Cloudflare R2).
3. **Confirm:** `POST /api/media/:id/confirm` (`UPLOAD_CONFIRMED`). The file is now `READY`. `MEDIA_UPLOAD_MISSING` means the bytes haven't arrived; `MEDIA_UPLOAD_MISMATCH` means start again.
4. **Post:** `createKick(input: { content, media_ids: [...] })` with the ids in display order.

```graphql
mutation Post($input: CreateKickInput!) {
  createKick(input: $input) { id content hashtags media { id kind url width height duration_ms } }
}
```

`CreateKickInput`: `content`, `media_ids`, `match_id` (tag a match), `reply_to_id` (a reply), `quoted_kick_id` (a quote). A kick needs text or media. Hashtags (`#tag`) and mentions (`@username`) are read from the text; don't send them separately.

## The Kick type

| Field | Notes |
|---|---|
| `type` | `STANDARD`, `PREDICTION`, `ANALYSIS` (the design's label chips) |
| `deleted` | True for a deleted kick kept as a placeholder in a thread: `author`, `content` and `media` are empty. Show "This kick was deleted" |
| `author` | `UserSummary`: `username`, `display_name`, `avatar_url`, `verification`, `is_verified`, `is_premium`, `credibility_score` |
| `hashtags` | Lower-case, without `#` |
| `quoted_kick` | The quoted kick (one level; its own quote isn't included) |
| `counts` | `replies`, `rekicks`, `quotes`, `reactions` (all reactions together) |
| `reactions` | Per type: `like`, `agree`, `disagree`, `hot_take` (the design's Agree / Disagree / Hot take buttons) |
| `viewer` | Your own `reaction` and `rekicked`; null when signed out. Use it to highlight the buttons |
| `heat` | Decided by the community (decision K12): 0 none, 1 Hot take, 2 Heating up, 3 On fire. A kick needs enough hot takes **and** enough of its reactions being hot takes. Show the HOT TAKE label with one to three flames |

Counts include deleted replies and quotes, which still appear as placeholders in threads.

## Reacting, rekicking, deleting

All return the kick as you now see it, so you can replace it in your cache. Repeating any of them is harmless.

| Mutation | Effect |
|---|---|
| `react(kick_id, type: LIKE \| AGREE \| DISAGREE \| HOT_TAKE)` | Sets or changes your one reaction |
| `unreact(kick_id)` | Removes it |
| `rekick(kick_id)` / `undoRekick(kick_id)` | Shares or unshares |
| `deleteKick(id)` | Author only (`AUTH_FORBIDDEN` otherwise); returns `true` |

A deleted kick can't get new replies, reactions or rekicks (`KICK_NOT_FOUND`), but undoing yours still works. Authors can't hot-take their own kick (`KICK_OWN_HOT_TAKE`): disable that button for them.

## Threads

```graphql
query Thread($id: ID!, $after: String) {
  thread(id: $id, first: 20, after: $after) {
    kick { ...KickCard }
    ancestors { ...KickCard }   # the kicks above it, oldest first
    replies { items { ...KickCard } next_cursor }  # newest first
  }
}
```

## Feeds

```graphql
query Feed($after: String) {
  feed(kind: FOR_YOU, first: 20, after: $after) {
    items { id at kick { ...KickCard } rekicked_by { username display_name } }
    next_cursor
  }
}
```

| `kind` | Shows | Signed out |
|---|---|---|
| `FOLLOWING` | Your kicks and those of people you follow, plus their rekicks. No replies | `AUTH_TOKEN_MISSING` |
| `FOR_YOU` | Following, plus kicks tagged to your favourite teams' matches | `AUTH_TOKEN_MISSING` |
| `LIVE` | Every kick tagged to a match being played now, replies included | Works |

`userKicks(user_id, first, after)` is a profile's Kicks tab: their kicks (no replies) and rekicks.

- Use `item.id` as the list key: the same kick can appear twice, once posted and once rekicked ("Bob rekicked").
- Blocked people (either way) never appear; people you mute don't appear in your feeds, but their profile still shows their kicks.
- Deleted kicks are left out of feeds.

## Paging

Every list (feeds, replies, followers) is newest first and pages with an opaque cursor: pass `next_cursor` as `after`; `null` means the end. Pages never skip or repeat items, even when new kicks arrive while scrolling (new ones appear above the first page: refetch the first page, which is what the design's "Show 24 new Kicks" bar does). `first` defaults to 20, at most 50.

## Follows

| Operation | Notes |
|---|---|
| `follow(user_id)` / `unfollow(user_id)` | Return `true`. `SOCIAL_CANNOT_FOLLOW_SELF`; `USER_NOT_FOUND` also when either person blocked the other |
| `followers(user_id, first, after)` / `following(...)` | Items: `user` (UserSummary), `followed_at`, `followed_by_viewer` (null when signed out) |

## Not in this release

Notifications for replies, mentions, reactions and follows arrive with the notifications feature: the backend already records the events. Profiles (bio, banner, favourite clubs, credibility tiles), predictions on kicks, the formation board, view counts, bookmarks, trending and "who to follow" come in later phases.
