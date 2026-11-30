# Safety

_2026-11-30._ Scope: feature 10 of [mvp-implementation-guide.md](../mvp-implementation-guide.md): "Report a kick or user (REST); an admin can action or dismiss. Block and mute as above. Rate limits on auth, posting, reactions and follows." Block and mute are already applied to feeds, profiles and notifications; this phase lets people do them. Design: the concept's "More options" (…) on kicks; profiles get the same menu.

**Done when**: a fan can block, mute and report from a kick or a profile; an admin can work through reports; and every listed action is rate limited, with the limits in settings.

## Decisions (Possible's call; recommended option used until answered)

| # | Decision | Recommendation | Status |
|---|---|---|---|
| S1 | Block | Hides both people from each other everywhere (already so in feeds, profiles and following), removes follows both ways, and removes past notifications between them. The blocked person isn't told. Unblock from the same menu | Recommended, for review |
| S2 | Mute | Hides their kicks from your feeds and their notifications from you; they aren't told, and you still follow them. Unmute from the same menu | Recommended, for review |
| S3 | Reports | Reasons: spam, abuse, hate, misinformation, other, with optional details (up to 500 characters). One open report per person per kick or user (reporting again changes nothing). You can't report yourself or your own kick. After reporting, the app offers to block or mute | Recommended, for review |
| S4 | Admin action | Actioning a kick report removes the kick. Actioning a user report suspends the account: they can't sign in, and open sessions stop working. An admin can lift a suspension. Dismissing closes the report. Other open reports on the same kick or user close with it | Recommended, for review |
| S5 | Admin surface | REST endpoints for now (list, action, dismiss, lift suspension), used by the admin portal later; no admin screens in this phase | Recommended, for review |
| S6 | Rate limits | Per person (per address when signed out), all settings: sign-in 10 per 15 minutes; sign-up 5 per hour; password reset 5 per hour; kicks and replies 30 per hour; reactions 300 per hour; follows 100 per hour; reports 20 per day. Over the limit: `RATE_LIMITED` (429) with when to try again | Recommended, for review |
| S7 | Where limits are counted | In Postgres (one small table of counters), so every server shares them with no new infrastructure; behind a port, so Redis can replace it later | Recommended, for review |
| S8 | Seeing someone you blocked | Met while building: under R5 a blocked pair both see "this account doesn't exist", so there's nowhere to unblock from. Recommend the person who blocked still sees the profile header with "You blocked @name" and Unblock (no kicks); the blocked person still sees no such account. Amends R5 | Decided by Possible 2026-11-30 |

## Groups and tasks

| # | Group | Task | Status |
|---|---|---|---|
| 1 | 1 Block and mute | Block, unblock, mute, unmute (S1, S2): follows removed, notifications cleared, profile shows whether you blocked or muted them | Done, tested (follows and counts both ways, notifications cleared, can't follow through a block, unblock doesn't restore follows; mute hides kicks and notifications, they aren't affected; unmute restores kicks) |
| 2 | 2 Reports | `moderation` module: report a kick or user over REST (S3); admin list, action, dismiss (S4, S5); account suspension (sign-in and sessions refused), with a migration | Done, tested (one report per target, reasons and details checked, no self-reports; moderators only, oldest first; action removes the kick or suspends at once, closing every open report on it; dismiss; lift). Review is open to moderators as well as admins: the `MODERATOR` role already existed for this |
| 3 | 3 Rate limits | A shared rate limiter in Postgres (S7), limits in settings (S6), applied to sign-in, sign-up, password reset, posting, reactions, follows and reports | Done, tested (each limit trips at its setting, per person or address, with when to try again; old windows cleared). Behind a proxy, set `TRUST_PROXY` so limits see each visitor's own address |
| 4 | 3 | Frontend guide 0011 | Done |
| 5 | 4 Frontend | "More options" on others' kicks and on profiles: mute, block, report; the report dialog; a blocked profile; the rate-limit message | Done; checked in the browser (both menus, report with block after, the blocked profile and unblock, mute and unmute, his kicks gone from Home while blocked, the going-too-fast notice with the limit set to 1 for the check). Found on the way: a failed like or follow used to fail silently; failures now show a short notice |
