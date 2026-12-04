# Kickombo MVP Implementation Guide


## Overview

Kickombo is "Twitter for sports": fans, analysts and pundits post **Kicks** about matches, players and tactics, call results before kick-off, and share visual analysis. The MVP launches with **football only**, but the data model is sport-aware (`Sport` → `Competition` → `Team` / `Match`) so other sports can be added without a remodel.

The MVP is the smallest product that is functional, engaging and testable with early users, and that can pass app store review.

The UI concept (mobile home, match hub, profile, web home) is the visual reference: https://claude.ai/artifact/AMRwuk8LiPuMRsFkRJrpt4

## MVP scope

### In

1. Accounts: register, login, email verification, refresh tokens, password reset, account deletion
2. Kicks: text, images, short video, hashtags, replies, quotes, match tagging
3. Rekicks: plain shares
4. Reactions: Like, Agree, Disagree, Hot take
5. Follow, plus Following / For you / Live feeds
6. Profiles: display name, bio, favourite teams, credibility, accuracy, leaderboard rank
7. Matches: upcoming, live and completed lists, plus the Match Hub (scoreboard, events, live thread)
8. Predictions: win/draw/lose per match with confidence, community split, settlement, credibility, leaderboard
9. **Formation board**: the first, basic analysis tool (see "Analysis tools" below)
10. Notifications: follow, reply, rekick, quote, reaction, mention, prediction settled
11. Safety: report a kick or user, block, mute, rate limiting

### Out (post-MVP)

| Postponed | Why / when |
|---|---|
| Full analysis tool (drawing, zones, heatmaps, video telestration) | Phase 4, see "Analysis tools" |
| PDF kicks | Arrive with the full analysis tool (tactical reports). `MediaType.PDF` is already modelled |
| Match Hub Stats / Lineups / H2H tabs | Need richer provider data; Head-to-Head tool is Phase 4 |
| Phone / SMS verification | Email first; Twilio is per-message cost |
| Editing kicks | Delete and repost for the MVP |
| Messages, Spaces, Bookmarks, scheduled kicks | Later social features |
| Trending, Who to follow | Need traffic to be meaningful |

## API ownership

Per [api-decision.md](api-decision.md), each feature has exactly one home: GraphQL or REST, never both.

| Feature | API |
|---|---|
| Register, login, verify, refresh token, password reset, account deletion | REST `/api/auth/*`, `/api/users/*` |
| Media upload (presigned URL, confirm) | REST `/api/media/*` |
| Report a kick or user | REST `/api/reports` |
| Sports data provider sync (fixtures, live scores, events) | Internal job + REST admin trigger |
| Feeds, kick read/create/delete, replies, quotes, rekicks, reactions | GraphQL |
| Follow, block, mute, profiles, favourite teams | GraphQL |
| Matches, Match Hub, predictions, leaderboard | GraphQL |
| Formation board (create with the kick, read) | GraphQL |
| Notifications list / mark read | GraphQL |
| Live score, match events, live thread, new notifications | GraphQL subscriptions |

Kick creation flow: upload media through REST first, then call `createKick` with the returned media IDs.

## Data model

The Prisma schema is split by domain in [`src/prisma/schema/`](../src/prisma/schema). It is the source of truth; this guide does not repeat it.

| File | Models |
|---|---|
| `user.prisma` | User, Profile, Session, VerificationCode |
| `sport.prisma` | Sport, Competition, Team, TeamUser (favourite teams) |
| `match.prisma` | Match, MatchEvent |
| `kick.prisma` | Kick, Media, Hashtag, KickHashtag |
| `social.prisma` | Rekick, Reaction, Follow, Block, Mute, Notification |
| `prediction.prisma` | Prediction |
| `analysis.prisma` | AnalysisBoard |
| `moderation.prisma` | Report |

Key modelling rules:

- `Kick.type` is `STANDARD`, `PREDICTION` (has a `Prediction`) or `ANALYSIS` (has an `AnalysisBoard`).
- A reply is a Kick with `reply_to_id`. A quote is a Kick with `quoted_kick_id`. A rekick is a plain share (`Rekick`, one per user per kick).
- Counters (`reply_count`, `rekick_count`, `followers_count`, the match's prediction tallies and so on) are denormalised for feed speed. They are updated in the same transaction as the row they count.
- Kicks are soft-deleted (`deleted_at`) so reply threads keep their shape. Account deletion hard-deletes the user and cascades.

## Features

Each feature lists what it must do and when it counts as done.

### 1. Accounts and auth (REST)

- Register with email, username, display name and password; verify by email code.
- Login returns a short-lived access JWT plus a refresh token (stored hashed in `Session`, one per device).
- Password reset by email code; account deletion from settings.
- **Done when:** a new user can register, verify, log in on two devices, refresh, log out one device, reset the password and delete the account; all of it is covered by tests.

### 2. Kicks

- Up to 4 images, or 1 video of at most 2:20, per kick. Media is uploaded through REST and attached on create.
- Hashtags are parsed from the content and stored in `Hashtag` / `KickHashtag`. `@mentions` create `MENTION` notifications.
- A kick can tag a match (`match_id`). Kicks tagged to a LIVE match form that match's live thread.
- Replies and quotes as described above. The author can delete a kick (soft delete).
- **Done when:** a user can post text, images or video, reply, quote and delete, and the kick shows correctly in every feed and thread.

### 3. Rekicks and reactions

- Rekick / undo rekick. React with Like, Agree, Disagree or Hot take; one reaction per user per kick, changeable.
- **Done when:** counts stay correct under repeat and undo, and the author is notified.

### 4. Follow and feeds

- Follow / unfollow users. Block hides both users from each other; mute hides the muted user from the muter's feeds.
- **Following:** kicks and rekicks from followed users, newest first.
- **For you (MVP):** Following, plus kicks tagged to matches of the user's favourite teams, newest first. Ranking comes later.
- **Live:** kicks tagged to matches currently LIVE.
- Cursor pagination on every feed.
- **Done when:** each feed returns the right kicks with block and mute applied, and pages without gaps or duplicates.

### 5. Profiles

- Display name, @username, bio, location, website, avatar, cover, favourite teams, follower and following counts.
- Four independent attributes (see `docs/frontend_guide/0003_roles_tiers_and_badges.md`):
  - `role` is permissions only: ADMIN, MODERATOR or USER
  - `tier` is REGULAR or PREMIUM, with `premium_until`
  - `verification` is the earned verified badge: analyst, journalist, scout, club or player
  - `email_verified` means the email was confirmed, nothing more
- Verified and Premium show different badges, distinct in colour and shape.
- Credibility (0–100), accuracy (`predictions_correct / predictions_settled`) and leaderboard rank (by `prediction_points`).
- Tabs: Kicks, Analysis, Predictions, Media.
- **Done when:** the profile screen in the UI concept can be served entirely from the API.

### 6. Matches and Match Hub

- A provider sync job keeps competitions, teams, fixtures, live minute, scores and events up to date. The provider is still to be chosen; API-Football is the leading candidate, subject to checking NPFL coverage.
- GraphQL lists upcoming, live and completed matches, filterable by competition and team.
- Match Hub: scoreboard with events, the community prediction split and the live thread. GraphQL subscriptions push score, minute, events and new thread kicks (see `docs/discovery/0003_realtime_graphql_subscriptions.md`).
- **Done when:** a live match updates on the client within seconds of the provider, without polling.

### 7. Predictions

- One prediction per user per match (`@@unique([user_id, match_id])`), with an optional confidence. It can be posted as a `PREDICTION` kick.
- Predictions lock at `Match.start_time`, enforced on the server.
- The community split comes from the match's tally counters.
- Settlement (`PredictionSettlementService`) runs when a match is COMPLETED: it sets `is_correct` and `points`, recomputes each predictor's totals and credibility, sends `PREDICTION_SETTLED`, and sets `Match.settled_at` so it never runs twice.
- Scoring rules (decided 2026-10-25), implemented once in `PredictionScoringService`:

| Result | Points |
|---|---|
| Correct home or away win | +3 |
| Correct draw | +4 |
| Upset bonus: correct pick that had ≤ 25% of the community vote at kick-off | +2 extra |
| Wrong | −2 |

  - `prediction_points` is the sum of a user's points, never below 0. The leaderboard ranks by it (weekly and season views).
  - `credibility_score` (0–100) is smoothed accuracy: `100 × (correct + 2) / (settled + 5)`. New users start at 40; show "New" until 10 predictions are settled.
  - Confidence is display-only in the MVP; it doesn't change points.
- **Done when:** predictions after kick-off are rejected, settlement is idempotent, and the profile and leaderboard reflect it.

### 8. Formation board (basic analysis tool)

See "Analysis tools" below for the vision. The MVP part:

- A fan picks a preset shape (4-4-2, 4-3-3, 4-2-3-1, 4-1-4-1, 3-5-2, 3-4-3, 5-3-2), can drag players to adjust it, can label each slot (player name, shirt number), optionally picks a team, and posts it as an `ANALYSIS` kick with text.
- Stored as an `AnalysisBoard` (`kind = FORMATION`, `schema_version = 1`) with the formation label kept in its own column for search.
- Rendered in the feed and on the profile's Analysis tab.
- **Done when:** a fan can build, post and view a formation on mobile and web, and invalid boards are rejected by the server.

Board `data`, version 1 (validated in the app by `kind` + `schema_version`):

```json
{
  "formation": "4-3-3",
  "team_color": "#C8102E",
  "slots": [
    { "index": 0, "role": "GK", "x": 0.06, "y": 0.5, "label": "Raya", "shirt_number": 1 }
  ]
}
```

- `x` runs from the team's own goal line (0) to the opponent's (1); `y` from the left touchline (0) to the right (1). Both are normalised so the board renders at any size.
- Football: exactly 11 slots, one `GK`, and the formation's numbers sum to 10.

### 9. Notifications

- Created for follow, reply, rekick, quote, reaction, mention and prediction settled. Listed newest first with unread count, can be marked read, and new ones are pushed by subscription.

### 10. Safety

- Report a kick or user (REST); an admin can action or dismiss. Block and mute as above.
- Rate limits on auth, posting, reactions and follows.

## Analysis tools: vision

Kickombo's long-term differentiator is a **powerful visual analysis tool that real sports analysts use to build and share their analysis**, not just a place for fans to post opinions. The MVP ships the smallest useful slice of it, the formation board, so fans can post their line-ups from day one.

The full tool (Phase 4 onward) is planned to include:

- Annotated pitch: draw runs, passing lanes, pressing traps and zones over a pitch
- Phase-of-play boards: in- and out-of-possession shapes (for example 4-3-3 becoming 2-3-5)
- Video telestration and timestamp tags (goals, fouls, press triggers)
- Heatmaps and stat overlays from provider data
- Templates and AI assistance to build an analysis quickly
- PDF and slide reports
- Verified analyst profiles

Design rule for the MVP: everything the formation board stores must be extendable into the full tool. That is why boards are an `AnalysisBoard` with a `kind` and a versioned JSON document, and not formation-specific tables. New tools add a new `BoardKind` and a new `data` version, not new schema.

## Current status

| Area | Status |
|---|---|
| Prisma schema | All MVP models defined; Prisma 7.10.1; initial migration `20261025120000_initial_setup` verified on a local database (2026-10-25) |
| Auth | REST `register`, `login`, `profile` exist; verification controllers exist; refresh, reset and deletion missing |
| GraphQL | Only `User` with `me` / `users`; everything else to build |
| Seed script | Rewritten in `src/prisma/seed/`, one seeder per file; verified |
| Everything else | Not started |

## Next steps

1. Set up the Neon database (see docs/discovery/0002_database_choice_postgres_free_tier.md) and apply the migration.
2. Finish auth (refresh tokens, password reset, account deletion) with tests.
3. Kicks, media upload, rekicks, reactions, follow and feeds.
4. Provider sync, matches and Match Hub subscriptions.
5. Predictions and leaderboard (scoring and settlement services exist).
6. Formation board.
7. Notifications, reports, block/mute and rate limits.

**Brought forward (Possible, 2026-11-29):** view counts on kicks (the concept's analytics icon), counted once per person per kick per day and batched. Not scheduled yet; to be slotted in soon. Bookmarks stay a later social feature.

**Later (Possible, 2026-11-30):** phone push for notifications. Notifications are in the app only for now (decision N8 in [execution_plan/0008](execution_plan/0008_notifications.md)); push can be added as one more listener in the notifications module, beside the live in-app delivery, without changing the other modules.
