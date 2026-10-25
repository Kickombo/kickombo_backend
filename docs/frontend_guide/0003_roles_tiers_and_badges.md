# Roles, Tiers and Badges

_2026-10-25_

A user has four independent attributes. Don't infer one from another.

| Field | Values | Meaning | Who changes it |
|---|---|---|---|
| `role` | `ADMIN`, `MODERATOR`, `USER` | What the user may do (permissions only) | Admins |
| `tier` + `premium_until` | `REGULAR`, `PREMIUM`; date or null | Paid plan. `PREMIUM` with a null date has no end date | Billing (post-MVP), admins |
| `verification` + `verified_at` | `ANALYST`, `JOURNALIST`, `SCOUT`, `CLUB`, `PLAYER`, or null | Earned verification, granted by admins after review | Admins |
| `email_verified` | true / false | The email address was confirmed. Nothing more | The user, by email code |

An email-verified user is not necessarily Verified or Premium, and a Premium user is not necessarily Verified.

## Badges

The backend computes the badge flags, so clients never re-implement the expiry check:

- `is_verified`: show the **verified badge**, a blue check in a circle (`#1D9BF0`). The label says the kind: "Verified analyst".
- `is_premium`: show the **premium badge**, a gold star (`#F5A524`). It's false once `premium_until` has passed.

The two badges must stay clearly distinct, in colour **and** shape, and a user can have both. In the frontend they're `UserBadges`, `VerifiedBadge` and `PremiumBadge` in `src/components/badges/`, with the colours as the `badge-verified` and `badge-premium` Tailwind tokens.

## Where the fields come from

- REST: `user` in the login, register and profile responses includes all of the above, plus `is_premium` and `is_verified`.
- GraphQL: `me { role tier premium_until is_premium verification is_verified email_verified }`.

## Permissions

| Guard | Allows |
|---|---|
| `protect` | Any signed-in user |
| `moderator` | `MODERATOR`, `ADMIN` (report review, hiding kicks) |
| `admin` | `ADMIN` |
