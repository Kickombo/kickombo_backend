# Kicks, Media, Social and Feeds

_2026-11-29._ Scope: features 2 to 4 of [mvp-implementation-guide.md](../mvp-implementation-guide.md) (kicks, media, rekicks, reactions, follow, feeds). Structure: [rules 0003](../rules/0003_modules_and_decoupling.md). Notifications (feature 10), block and mute endpoints (feature 11) and profiles (feature 5) are later phases; feeds already honour blocks and mutes stored in the database.

**Done when** (from the guide):
- A user can post text, images or video, reply, quote and delete, and the kick shows correctly in every feed and thread.
- Reaction and rekick counts stay correct under repeat and undo.
- Each feed returns the right kicks with block and mute applied, and pages without gaps or duplicates.

## Decisions (Possible's call; recommended option used until answered)

| # | Decision | Recommendation | Status |
|---|---|---|---|
| K1 | Module split | `media` (uploads), `kicks` (kicks, hashtags, replies, quotes, reactions, rekicks), `social` (follows; blocks and mutes later), `feeds` (read-only: the one place allowed to read across those tables, like a reporting view; replaceable by event-built timelines later). A counter column belongs to the module that maintains it (`followers_count` to social, even though it sits on `users`) | Recommended, for review |
| K2 | Media storage | A `MediaStorage` port. Local disk in development (no account needed); an S3-compatible adapter for hosting, which works with Cloudflare R2 (free egress, 10 GB free), AWS S3 or MinIO. Possible creates the R2 account when we deploy, like Neon | Recommended, for review |
| K3 | Media limits and video length | Images: JPEG, PNG, WebP, GIF, up to 10 MB, up to 4 per kick. Video: MP4, MOV, WebM, up to **30 MB** (Possible, 2026-11-29), one per kick, never mixed with images. The 2:20 cap uses the duration the app reports; checking it on the server needs a video-processing step, planned with transcoding after the MVP. All of these are settings (K9), not code | Video size and the 2:20 length decided by Possible 2026-11-29 (the design's 2:41 clip is illustrative); rest recommended, for review |
| K4 | Kick length | Up to 500 characters. A kick needs text or media (later: or a formation board) | Recommended, for review |
| K5 | What each feed shows | **Following:** your own and followed users' kicks and quotes, plus their rekicks, newest first; replies excluded (they live in threads). **For you:** Following, plus kicks tagged to matches of your favourite teams. **Live:** every kick tagged to a LIVE match, replies included (it is the live thread). Blocks hide both ways, mutes hide the muted user from your feeds | Recommended, for review |
| K6 | Deleted kicks | Gone from feeds and profiles. In a thread they stay as a "This kick was deleted" placeholder with no content, so replies keep their place | Recommended, for review |
| K7 | Notifications | This phase publishes events (`KickReplied`, `KickQuoted`, `KickReacted`, `KickRekicked`, `UserFollowed`, `UserMentioned`). The notifications module (feature 10) subscribes to them later; that is when the guide's "the author is notified" is met | Recommended, for review |
| K8 | Frontend | A last group replaces the dashboard's sample kicks with the real feed: composer with media, reactions, rekick, reply | Done 2026-11-29 |
| K9 | Limits are settings, not code (Possible, 2026-11-29: "configurable values we can change without a rewrite", later from the admin portal) | A shared `Settings` port: every limit has a typed default in code, can be overridden by a row in a `settings` table, and is read through the port. The admin portal later only writes those rows; no code changes. Upload limits, kick length, page sizes and the accounts values (token lifetimes, code attempts, resend wait) all move behind it | Required by Possible; design recommended, for review |
| K10 | Counters on deleted kicks | A deleted kick still counts in its parent's replies, its quoted kick's quotes and its hashtags, exactly as a recount of rows would; the thread shows it as a placeholder | Recommended, for review |
| K11 | Reply order in threads | Newest first, like the rest of the app, with cursor paging; the kicks above a reply show oldest first | Recommended, for review |
| K12 | Community hot takes (Possible, 2026-11-29) | Every kick shows Like, Agree, Disagree and Hot take. A kick's heat level (1 Hot take, 2 Heating up, 3 On fire) comes from its hot-take count reaching thresholds **and** hot takes being at least a minimum share of its reactions, so big accounts don't get it for free. Thresholds and the share are settings. Worked out on read, so it drops when hot takes are removed; crossing a threshold publishes an event. No hot-taking your own kick. Disagree covers "I don't agree"; no Dislike for now. Hot takes from people you don't follow in For you: later, with trending | Decided by Possible 2026-11-29; to build next |
| K13 | Quote and share in the app | Rekick button opens Rekick / Quote; Share uses the phone's share sheet where there is one, else copies the link | Recommended, to build next |

## Groups and tasks

| # | Group | Task | Status |
|---|---|---|---|
| 1 | 1 Foundation | This plan | Done |
| 2 | 1 | GraphQL split by module: each module contributes its own type definitions and resolvers; the legacy schema stays as one more part | Done (`src/shared/graphql`, `buildSchema` in `src/graphql/schema.ts`) |
| 3 | 1 | Shared cursor pagination (opaque cursor over `created_at` + `id`, no gaps or duplicates) | Done (`src/shared/pagination`), tested across tied timestamps |
| 4a | 2 Media | Shared settings (K9): `settings` table (migration `20261129140000_settings`), typed definitions with defaults and checks, `PrismaSettings` (30 s cache), `SettingsCatalogue` listing every module's settings for the admin portal | Done, tested |
| 4b | 2 | Accounts values move onto settings: token lifetimes, code lifetime, attempts, resend wait | Done, tested (a changed row changes live behaviour) |
| 4 | 2 | `media` module: storage port, local-disk and S3-compatible adapters, `POST /api/media/uploads` (presigned target), `POST /api/media/:id/confirm`, limits (K3) from settings, per-kick rules for the kicks module | Done, tested; verified on the dev server (upload, confirm, file served byte for byte). The S3 adapter is tested for signing only: not yet run against a real bucket (needs the R2 account) |
| 5 | 3 Kicks | `kicks` module: create (text, media, match tag, hashtags, mentions), reply, quote, soft delete, with counters kept in the same transaction | Done, tested (counters equal a full recount) |
| 6 | 3 | Read a kick and its thread (GraphQL), deleted placeholder (K6); reactions counted per type for the design's Agree / Disagree / Hot take buttons | Done, tested. Shares one commit with task 5 |
| 7 | 4 Engagement | Reactions (set, change, remove) and rekicks (rekick, undo) with counters; each kick shows the viewer's own reaction and rekick | Done, tested (parallel taps, repeats, undo; counters equal a recount) |
| 8 | 4 | `social` module: follow, unfollow, followers and following lists (with whether you follow each person), counters; blocked pairs can't follow each other | Done, tested (repeats, parallel taps, paging, recount) |
| 9 | 5 Feeds | `feeds` module: Following, For you, Live, a user's kicks; block and mute; cursor pages | Done, tested (each feed against a fixed world; paging over tied timestamps); checked on seed data |
| 10 | 5 | Frontend guide 0005 (kicks, media, feeds) | Done |
| 11 | 6 Frontend | Real feed, composer with media upload, reactions, rekick, reply (K8), built to the UI concept | Done in the frontend: `frontend/docs/execution_plan/0002_design_rebuild.md`. Follow buttons wait for profiles (the concept puts them on profiles and "Who to follow") |
