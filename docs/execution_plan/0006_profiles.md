# Profiles

_2026-11-29._ Scope: feature 5 of [mvp-implementation-guide.md](../mvp-implementation-guide.md). Design: the concept's **Mobile · Profile** board (pitch banner, avatar, name and @handle, bio, favourite clubs, following and followers, Credibility / Accuracy / Leaderboard tiles, Kicks / Analysis / Predictions / Media tabs, Edit profile).

**Done when** (from the guide): the profile screen in the UI concept can be served entirely from the API. Plus: people can edit their profile, follow from it, and pick favourite clubs (which feed For you).

## Decisions (Possible's call; recommended option used until answered)

| # | Decision | Recommendation | Status |
|---|---|---|---|
| R1 | Profile address | `/u/<username>` (e.g. `/u/adapredicts`); a bare `/<username>` would clash with app pages | Decided by Possible 2026-11-29 |
| R2 | What can be edited now | Display name, bio, location, website, avatar, banner and favourite clubs. Changing username or email comes later (both need extra checks) | Decided by Possible 2026-11-29 |
| R3 | Limits | Bio up to 160 characters, location 30, website must be an http(s) address, up to 3 favourite clubs. All settings | Decided by Possible 2026-11-29 |
| R4 | Avatar and banner | Uploaded through the existing media upload, images only; the profile stores the file's address. A replaced picture's file stays until the clean-up job (built 2026-11-30, plan 0011: removed 7 days after it's replaced) | Decided by Possible 2026-11-29 |
| R5 | Blocked profiles | If either person blocked the other, the profile isn't shown (it looks like no such user), as with following | Decided by Possible 2026-11-29; amended 2026-11-30 (safety S8): whoever blocked still sees the profile header, to unblock; the blocked person still sees no such account |
| R6 | Tiles | Credibility (or "New" below 10 settled), Accuracy (correct / settled, "—" with none), Leaderboard (season rank, "—" when unranked) | Decided by Possible 2026-11-29 |

## Groups and tasks

| # | Group | Task | Status |
|---|---|---|---|
| 1 | 1 Backend | Read a profile by username: everything the board shows, plus whether you follow them and whether it's you | Done, tested. Accounts owns the profile; social and predictions add their fields to the same `Profile` type |
| 2 | 1 | Edit profile, avatar and banner from uploads, favourite clubs (with a club search); limits in settings | Done, tested |
| 3 | 1 | Profile tabs: a person's kicks filtered to Analysis or Media (Kicks and Predictions exist) | Done, tested |
| 4 | 1 | Frontend guide 0008 | Done |
| 5 | 2 Frontend | Profile page `/u/<username>` per the board, with the four tabs; Follow / Edit profile button; followers and following lists | Done; checked in the browser (own and others' profiles, all four tabs, following list, phone width) |
| 6 | 2 | Edit profile dialog: fields, avatar and banner upload, club picker | Done; checked in the browser (bio, photo upload, club search and add, save) |
| 7 | 2 | Names and avatars link to profiles everywhere; Profile on in the nav; your own avatar everywhere (fixes the composer showing initials) | Done; checked in the browser. Found and fixed on the way: a quoted kick's name link sat inside the quote's link (invalid HTML); the prediction card logged an error for its "closes in" time |
