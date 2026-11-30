# Media Clean-up

_2026-11-30._ Scope: the clean-up job promised in the profiles phase (R4: "a replaced picture's file stays until the clean-up job") and in media uploads. Files nothing uses any more are removed from storage, and their rows with them.

**Done when**: every file that nothing uses (an upload never finished, one never posted, a replaced avatar or banner, a deleted kick's files, a deleted account's files) is removed from storage within a known time, a file still in use is never removed, and the job is safe with several servers.

## Found while planning

Deleting an account removes its media rows at once (database cascade) but never the files in storage. Those files can't be found again, so they would stay forever. The fix keeps the rows a little longer: when an account or a kick row is deleted, its media rows stay with the link emptied, and the job removes them on its next run.

## Decisions (Possible's call; recommended option used until answered)

| # | Decision | Recommendation | Status |
|---|---|---|---|
| C1 | What's removed, and when | An upload never finished: after 1 day. Finished but never used (never posted, a replaced avatar or banner): after 7 days. A deleted kick's files: 30 days after the kick was deleted, so moderators can still see what was posted. A deleted account's files: at the next run. All ages are settings | Recommended, for review |
| C2 | How it runs | Every hour inside the API; each server claims its own batch of files, so several servers never handle the same file. A limited number of files per run so it never slows the app; an admin can also run it now. The interval and batch size are settings | Recommended, for review |
| C3 | Deleted accounts | Media rows outlive their account or kick briefly (links emptied), so the job can remove the files; a schema change. Without it, a deleted account's photos and videos stay in storage forever | Recommended, for review |

## Groups and tasks

| # | Group | Task | Status |
|---|---|---|---|
| 1 | 1 Backend | Media rows outlive their account or kick (C3), with a migration | Done, tested (a deleted account's files, posted ones included, are removed at the next run) |
| 2 | 1 | The clean-up: finds files nothing uses (C1), never one in use as an avatar, banner or on a live kick; removes the file, then the row; a failed removal is retried next run | Done, tested (each mark, removal from storage and table, a current avatar never removed even if marked by mistake, a failed removal retried an hour later). Built as a removal time on each file, set when its use changes, so a run only reads what's due |
| 3 | 1 | Runs hourly by one server at a time, plus an admin "run now" (C2) | Done, tested (two runs at once take different files; admin-only "run now" at `POST /api/admin/media/cleanup`). On by default; `MEDIA_CLEANUP_IN_PROCESS=false` switches it off |
