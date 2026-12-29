# Auth Flows

_2026-11-29._ How a client signs users up, keeps them signed in, and handles verification, password reset, devices and account deletion. Plan: [execution_plan/0002](../execution_plan/0002_accounts_and_auth.md). Errors: [0002](0002_error_codes_and_responses.md).

All endpoints are REST under `/api/auth` (plus `DELETE /api/users/me`), and use the standard response shape. "Auth" in the tables means the header `Authorization: Bearer <access_token>`.

## Tokens

| Token | Lifetime | Where it goes |
|---|---|---|
| `access_token` (JWT) | 15 minutes | `Authorization: Bearer …` on REST and GraphQL HTTP; `{ authorization: "Bearer …" }` in the WebSocket connection params |
| `refresh_token` (random) | 30 days, renewed on every refresh | Only to `POST /api/auth/refresh`. Store it like a password |

Sign-in, sign-up and refresh all return the same token fields:

```json
{
  "access_token": "eyJ…",
  "access_token_expires_at": "2026-11-29T10:47:08.751Z",
  "refresh_token": "Yx3…",
  "refresh_token_expires_at": "2026-12-29T10:32:08.751Z"
}
```

### Refreshing

- Refresh about a minute **before** `access_token_expires_at`, and once after any `AUTH_TOKEN_EXPIRED` or `AUTH_TOKEN_INVALID`.
- Every refresh returns a **new** refresh token; the old one stops working. Save the new one before anything else.
- **Never refresh twice in parallel.** Sending a refresh token that was already used is treated as theft: that device's session is revoked and the user must sign in again. Share one in-flight refresh between all callers (the web app's `TokenRefresher` does this).
- If refresh fails, sign the user out locally.

### GraphQL and the WebSocket

- GraphQL HTTP accepts requests without a token; with a bad or expired one it treats the caller as signed out (`me` is `null`), so refresh **before** expiry rather than waiting for an error.
- The WebSocket checks the token when it connects. A missing or bad token closes it with `4403`: refresh, then reconnect.
- Signing a device out takes effect at once on every request, not when its access token runs out.

## Endpoints

| Method and path | Auth | Body | Success `code` | Notes |
|---|---|---|---|---|
| `POST /api/auth/register` | | `email`, `username`, `password`, `display_name?` | `USER_REGISTERED` (201), or `USER_REGISTERED_EMAIL_NOT_SENT` (201) | Returns `user`, the tokens and `delivery`. Emails a verification code |
| `POST /api/auth/login` | | `email`, `password` | `USER_LOGGED_IN` | Returns `user` plus the tokens. Email is case-insensitive |
| `POST /api/auth/refresh` | | `refresh_token` | `TOKENS_REFRESHED` | Returns the tokens |
| `POST /api/auth/logout` | Auth | | `LOGGED_OUT` | Signs this device out |
| `GET /api/auth/sessions` | Auth | | `SESSIONS_RETRIEVED` | `[{ id, user_agent, created_at, last_used_at, expires_at, current }]` |
| `DELETE /api/auth/sessions/:id` | Auth | | `SESSION_REVOKED` | Signs another of the user's devices out; `RESOURCE_NOT_FOUND` if it isn't theirs |
| `POST /api/auth/email/verify` | Auth | `code` | `EMAIL_VERIFIED` | |
| `POST /api/auth/email/resend` | Auth | | `VERIFICATION_SENT`, or `EMAIL_ALREADY_VERIFIED` | Returns `delivery`. `RATE_LIMITED` within a minute of the last code |
| `POST /api/auth/password/forgot` | | `email` | `PASSWORD_RESET_REQUESTED` | In production, same reply whether or not the email has an account |
| `POST /api/auth/password/reset` | | `email`, `code`, `password` | `PASSWORD_RESET` | Signs **every** device out; sign in again with the new password |
| `DELETE /api/users/me` | Auth | `password` | `ACCOUNT_DELETED` | Permanent. Deletes everything the user made |

## Rules the backend enforces

| Field | Rule | Error |
|---|---|---|
| `email` | Looks like an email; stored trimmed and lower-case | `USER_INVALID_EMAIL` |
| `username` | 3 to 30 of `a-z 0-9 _`; stored lower-case | `USER_INVALID_USERNAME` |
| `password` | At least 8 characters | `USER_INVALID_PASSWORD` |
| `display_name` | At most 50 characters; defaults to the username | `USER_INVALID_DISPLAY_NAME` |
| Missing or non-text fields | All listed at once in `details: [{ field, rule }]` | `VALIDATION_FAILED` (422) |

Email and username already taken: `USER_ALREADY_EXISTS` (409). Wrong email or password: `AUTH_INVALID_CREDENTIALS` (401), the same for both, by design.

## One-time codes

Email verification and password reset send a 6-digit code. Each code lasts 15 minutes, works once, and dies after 5 wrong guesses (`AUTH_CODE_EXPIRED` from then on). A new code can be requested once a minute and replaces the previous one. In development, with no SMTP configured, the email is written to the backend log instead of sent.

### Did the email go out? (`delivery`)

Replies that send a code carry `delivery`, so a mail problem is visible instead of silent:

```json
{ "sent": false, "driver": "smtp", "reason": "UNREACHABLE", "code": "482913" }
```

| Field | Meaning |
|---|---|
| `sent` | Whether the email went out |
| `driver` | How this server sends email: `log` (nothing really sent), `smtp`, `brevo` |
| `reason` | Only when not sent. `UNREACHABLE`: the mail server never answered (timeout, blocked port). `SIGN_IN_REJECTED`: it refused the backend's sign-in. `FAILED`: anything else |
| `code` | The code itself, on **local and staging only** (the backend's `APP_ENV`). Never in production |

What each endpoint does when the email fails:

| Endpoint | Local and staging | Production |
|---|---|---|
| `register` | `USER_REGISTERED_EMAIL_NOT_SENT` (201), `delivery.code` set | `USER_REGISTERED_EMAIL_NOT_SENT` (201), no code: tell the user to resend in a minute |
| `email/resend` | `EMAIL_NOT_SENT_CODE_INCLUDED` (200), `delivery.code` set | `EMAIL_NOT_SENT` (503), `details.delivery` says why |
| `password/forgot` | `EMAIL_NOT_SENT_CODE_INCLUDED` (200), `delivery.code` set | `EMAIL_NOT_SENT` (503), `details.delivery` says why |

In production `password/forgot` returns no `delivery` when the email went out, so its reply still can't tell anyone whether an email has an account. On staging, testers can type `delivery.code` (or the app can show it in a test-only banner) when no email arrives; Render's free tier blocks email ports, so staging emails currently fail as `UNREACHABLE`.

## Flows

1. **Sign up:** `register`, store the tokens, then show "enter the code we emailed you". `user.email_verified` is `false` until `email/verify` succeeds.
2. **Forgot password:** `password/forgot` with the email, then a screen for the code and the new password, then `password/reset`, then sign in.
3. **Settings, devices:** `sessions` to list, `DELETE sessions/:id` to sign one out, `logout` for this device.
4. **Settings, delete account:** ask for the password, explain it is permanent, then `DELETE /api/users/me` and sign out locally.
