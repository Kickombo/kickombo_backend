# Accounts and Auth

_2026-11-29._ Scope: feature 1 of [mvp-implementation-guide.md](../mvp-implementation-guide.md) ("Accounts and auth"). Structure: [rules 0003](../rules/0003_modules_and_decoupling.md).

**Done when** (from the guide): a new user can register, verify, log in on two devices, refresh, log out one device, reset the password and delete the account; all of it is covered by tests.

## Decisions

| # | Decision | Status |
|---|---|---|
| D1 | Backend is a modular monolith: `src/modules/<feature>/`, modules talk only through `index.ts` and events, each owns its tables. Accounts is the first module; older code moves as each feature is touched | Decided 2026-11-29 by Possible |
| D2 | Account deletion hard-deletes the user and cascades (as the guide says), including their kicks. Changing to anonymise later is one migration plus one `AccountDeleted` handler; already-deleted accounts can't be recovered | Decided 2026-11-29 by Possible |
| D3 | Access token: JWT, 15 minutes, HS256 behind a `TokenSigner` port (RS256 later is one adapter) | Decided 2026-11-29 (PACE=phase, for review) |
| D4 | Refresh token: opaque random value, 30 days, stored hashed in `Session`, rotated on every use; reuse of a rotated token revokes that session | Decided 2026-11-29 (PACE=phase, for review) |
| D5 | Email and password-reset codes: 6 digits, stored hashed, 15 minutes, a new code voids older ones; a password reset revokes every session | Decided 2026-11-29 (PACE=phase, for review) |
| D6 | Mail: `Mailer` port, nodemailer adapter; in development (no SMTP set) codes are written to the log | Decided 2026-11-29 (PACE=phase, for review) |
| D7 | Tests: Vitest + supertest against a separate `kickombo_test` database in the local Postgres | Decided 2026-11-29 (PACE=phase, for review) |
| D8 | Auth routes move to `/api/auth/*`; account deletion is `DELETE /api/users/me` with the password; the frontend `AuthApi` is updated in the same group | Decided 2026-11-29 (PACE=phase, for review) |
| D9 | Registration rules: email and username stored trimmed and lower-case (sign-in is case-insensitive); username 3 to 30 of `a-z 0-9 _`; password at least 8 characters; display name at most 50, defaulting to the username. Sign-in doesn't check length, so the seed's 7-character passwords still work | Decided 2026-11-29 (PACE=phase, for review) |
| D10 | Signing a device out takes effect at once: every authenticated request also checks the session is still active (one extra indexed lookup) | Decided 2026-11-29 (PACE=phase, for review) |
| D11 | `JWT_REFRESH_TOKEN_SECRET` is no longer read (refresh tokens are random and stored hashed); `JWT_ACCESS_TOKEN_SECRET` is now required at start-up. `/api/users/register` and `/api/users/login` are gone (now `/api/auth/*`); `/api/users/profile` stays | Decided 2026-11-29 (PACE=phase, for review) |
| D12 | One-time codes: hashed with bcrypt, dead after 5 wrong guesses (migration `20261129130000_verification_code_attempts` adds `attempts`), at most one new code a minute per purpose (`RATE_LIMITED`); an old code after a resend counts as a wrong guess | Decided 2026-11-29 (PACE=phase, for review) |
| D13 | Password reset never reveals whether an email has an account (same reply, silent when rate limited); a successful reset also marks the email verified, since the code proved it. The verification email is sent from an `AccountRegistered` event handler, so a mail failure never blocks sign-up | Decided 2026-11-29 (PACE=phase, for review) |
| D14 | `MASTER_CODE` (a development bypass code in `.env.example`) is not implemented: in development the codes are in the server log, and a bypass code is a risk if it ever reaches production | Decided 2026-11-29 (PACE=phase, for review) |
| D15 | Account deletion lowers every counter the user's rows fed (others' followers, reactions, rekicks, replies, quotes, hashtag and match tallies) in the same transaction as the delete. That logic spans other domains, so the accounts module only knows an `AccountEraser` port; the Prisma version lives in `src/services/erasure` until kicks, social and predictions are modules | Decided 2026-11-29 (PACE=phase, for review) |
| D16 | Frontend screens for entering the email code and resetting a forgotten password are added as task 16 (Possible didn't choose; recommended option taken) | Decided 2026-11-29 (PACE=phase, for review) |

## Tasks

| # | Group | Task | Status |
|---|---|---|---|
| 1 | 1 | This plan, rules 0003 (modules and decoupling), PACE=phase | Done |
| 2 | 1 | Shared event bus port and in-memory adapter (`src/shared/events`) | Done |
| 3 | 1 | ESLint module-boundary rule `kickombo/module-boundaries` (no deep imports into another module; no frameworks in domain, application or ports) | Done |
| 4 | 1 | Test harness: Vitest, supertest, `kickombo_test` created and migrated per run, `DatabaseCleaner`; tests for the event bus and the boundary rule | Done, 15 tests pass |
| 5 | 2 | Accounts module skeleton, ports and adapters (Prisma repos, bcrypt, JWT signer); migration `20261129120000_session_token_rotation` adds `previous_token_hash` and `last_used_at` to `sessions` | Done |
| 6 | 2 | Register and login in the module, issuing access + refresh tokens, under `/api/auth`; app, GraphQL and WebSocket auth use the module; old `TokenService` and `MembershipService` removed | Done, tested; verified live with a seeded user |
| 7 | 2 | Refresh (rotation, reuse detection), logout, list and revoke sessions | Done, tested; verified live. Shares one commit with task 6 (same controller and composition root) |
| 8 | 2 | Frontend `AuthApi` follows the new paths and stores the refresh token; one shared `TokenRefresher` renews access tokens for REST, Apollo and the socket; sign-out revokes the session on the server; register asks for 8+ characters | Done; frontend build passes; verified in the browser (sign in, tokens stored, sign out revokes the session) |
| 9 | 3 | Mailer port in `src/shared/mail` (any module may send email), SMTP and log adapters chosen by `MailerFactory`; email text in the vault (`mail` category) | Done, tested |
| 10 | 3 | Email verification (send on register, verify, resend) at `/api/auth/email/*` | Done, tested; verified live (code read from the dev log) |
| 11 | 3 | Password reset (forgot, reset, revoke sessions) at `/api/auth/password/*` | Done, tested. Shares one commit with task 10 (same code service and routes) |
| 12 | 4 | Account deletion (`DELETE /api/users/me`, `AccountDeleted` event), counters kept true (D15) | Done, tested: a recount after deletion matches every counter; the test fails without the counter fixes |
| 13 | 4 | End-to-end test of the guide's "done when" flow (`test/modules/accounts/done-when.test.ts`) | Done, passes |
| 14 | 4 | Frontend guide 0004 (auth flows); guide 0002 lists the new error codes | Done |
| 15 | 4 | Frontend: refresh and reconnect when the socket closes with 4403 (frontend plan 0001, task 6) | Done; checked against the live backend (one 4403, one refresh, reconnected). No page subscribes yet, so not yet seen in the UI |
| 16 | 4 | Frontend: verify-email screen (with resend) and forgot / reset password screens; sign-up now goes to verify-email; "Forgot password?" on sign-in. Also fixed (found on the way, pre-existing): reloading the dashboard while signed in sent you to /login | Done; verified in the browser (sign up, confirm code, resend limits, reset, reload) |
