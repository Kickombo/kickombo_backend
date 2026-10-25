# Security Incident: VS Code Auto-run Payload

_Found and removed 2026-10-25._

## What was found

Commit "Update" of 2025-07-29 added a planted kit alongside real work:

- `.vscode/tasks.json`: a hidden task labelled `eslint-check` with `"runOn": "folderOpen"`, silently running `node ./public/fonts/fa-solid-400.woff2`
- `public/fonts/fa-solid-400.woff2`: not a font, but 5 KB of obfuscated JavaScript
- `.vscode/settings.json`: `"task.allowAutomaticTasks": true` (switches off VS Code's prompt before auto-run tasks), a hidden terminal on startup, and a second folder-open task
- `.vscode/launch.json` / `extensions.json`: configuration for tools this project never used (`sst`)

Anyone who opened the backend folder in VS Code and trusted the workspace ran the payload. It was found by a local security hook flagging a file whose content didn't match its extension.

## What was done

- The fake font and the whole `.vscode` folder were removed from every commit on `main`, `mvp-foundation` and `pws`, and force-pushed. Commit IDs from before the rewrite are invalid: **re-clone the repository**.
- GitHub may keep the old commits reachable by ID until its garbage collection; a purge request to GitHub Support removes them completely.
- The account owner is rotating credentials (GitHub, npm, saved passwords).

## Rules that came out of it

- `.vscode/` is not committed (see `.gitignore`). Keep editor settings local.
- Never commit with `git add .` without reading `git status` first.
- A file whose content doesn't match its extension is treated as hostile until checked. Don't open, run or "fix" it.
