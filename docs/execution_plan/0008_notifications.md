# Notifications

_2026-11-29._ Scope: feature 9 of [mvp-implementation-guide.md](../mvp-implementation-guide.md): "Created for follow, reply, rekick, quote, reaction, mention and prediction settled. Listed newest first with unread count, can be marked read, and new ones are pushed by subscription." Design: the concept's bell in the nav and phone tab bar (with its dot); there's no notifications board, so the list follows the feed's row style.

A block made after a notification arrived doesn't remove it yet; the safety feature (block and mute) will.

**Done when**: each of the seven actions creates one notification for the right person, the list and unread count are right, reading clears the count, and a new notification arrives live.

## How it's built

- A `notifications` module owns the `notifications` table. It listens to events the other modules already publish (`social.UserFollowed`, `kicks.KickReplied`, `KickQuoted`, `KickRekicked`, `KickReacted`, `UserMentioned`, `KickDeleted`, `predictions.PredictionSettled`); no other module knows it exists.
- Every process receives every event (Postgres bus), so each notification stores its event's id, unique: two API servers write it once. Each process then pushes it to the people connected to it.
- A migration adds `event_id` (unique) and `reaction` (which reaction, for the wording) to `notifications`.

## Decisions (Possible's call; recommended option used until answered)

| # | Decision | Recommendation | Status |
|---|---|---|---|
| N1 | What notifies | The seven: follow, reply, rekick, quote, reaction (all four; the row says which: liked, agreed with, disagreed with, called a hot take), mention, prediction settled (correct or not, with points). Never your own actions | Decided by Possible 2026-11-30 |
| N2 | Grouping | One row per action for the MVP ("Ada liked your kick"); "Ada and 4 others" grouping later | Decided by Possible 2026-11-30 |
| N3 | Repeats | The same person doing the same thing again (unlike then like, unfollow then follow) doesn't notify again. Undoing doesn't remove the notification | Decided by Possible 2026-11-30 |
| N4 | Blocks and mutes | Nothing from people you blocked or muted, or who blocked you | Decided by Possible 2026-11-30 |
| N5 | Deleted kicks | Notifications about a kick go when the kick is deleted | Decided by Possible 2026-11-30 |
| N6 | Read and unread | Opening Notifications marks everything read; unread rows stay highlighted for that visit. The count shows on the web nav (up to "20+") and as the concept's dot on the phone tab bar | Decided by Possible 2026-11-30 |
| N7 | Tabs | All and Mentions (mentions and replies), as on X | Decided by Possible 2026-11-30 |
| N8 | Channels | In the app only for the MVP: no email or phone push | Decided by Possible 2026-11-30: in the app now; phone push wanted later, not now (see the MVP guide, "Brought forward") |

## Groups and tasks

| # | Group | Task | Status |
|---|---|---|---|
| 1 | 1 Backend | `notifications` module: create one notification per action from the events, with N1, N3, N4 and N5; written once across processes | Done, tested (all seven, newest first; repeats, mutes, blocks, own actions, deleted kicks; one row when two processes race) |
| 2 | 1 | Reading: the list (All / Mentions) with the actor, kick and match, unread count, mark read, live `notificationAdded` | Done, tested (Mentions filter, unread count, mark read, live push to the recipient only over a real WebSocket) |
| 3 | 1 | Frontend guide 0010 | Done |
| 4 | 2 Frontend | Notifications page: rows per type, tabs, marks read on open | Done; checked in the browser (all four of Ada's, new ones highlighted, count cleared on open, a mention arriving live in the Mentions tab) |
| 5 | 2 | Unread count on the bell (web count, phone dot), live; Notifications on in the nav | Done; the web count went 3 to 4 live when someone reacted. The phone dot is in place but wasn't seen at phone width (the browser window wouldn't shrink) |
