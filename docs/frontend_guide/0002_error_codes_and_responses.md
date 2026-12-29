# Error Codes and Responses

_2026-10-25_

## REST response shape

Every REST response has one of two shapes:

```json
{ "success": true,  "code": "USER_LOGGED_IN", "message": "Welcome back, Ada Okafor.", "data": { } }
{ "success": false, "code": "AUTH_INVALID_CREDENTIALS", "message": "Invalid email or password.", "details": [ ] }
```

- `code` is stable: switch on it, never on `message`.
- `message` is human-readable text in the caller's language, chosen from the `Accept-Language` header. Only English exists today; unsupported languages fall back to English.
- `details` appears only when there is something field-level to show (for example validation errors).
- The HTTP status matches the code (table below).

## GraphQL errors

Errors from resolvers carry the same codes in `extensions.code`, with the message in the caller's language:

```json
{ "errors": [{ "message": "Match not found.", "path": ["match"], "extensions": { "code": "MATCH_NOT_FOUND" } }] }
```

Mistakes in the query itself keep Apollo's own codes (`GRAPHQL_VALIDATION_FAILED`, `GRAPHQL_PARSE_FAILED`, `BAD_USER_INPUT`). Those are bugs to fix, not messages to show users.

## Showing errors to users

The frontend owns its UI text, so map `code` to a message from the frontend's own catalogue. That way it follows the user's chosen language. Use the backend `message` only as a fallback for a code the frontend doesn't know yet.

## Codes

The source of truth is `src/errors/ErrorCode.ts`, with statuses in `src/errors/error-catalogue.ts`.

| Code | HTTP | When |
|---|---|---|
| `INTERNAL_ERROR` | 500 | Unexpected failure (logged on the server) |
| `ROUTE_NOT_FOUND` | 404 | No such REST route |
| `INVALID_REQUEST_BODY` | 400 | Body is not valid JSON |
| `VALIDATION_FAILED` | 422 | Fields missing or invalid; see `details` |
| `RESOURCE_NOT_FOUND` | 404 | Generic not found |
| `RESOURCE_ALREADY_EXISTS` | 409 | Unique value already taken |
| `RELATED_RESOURCE_MISSING` | 409 | Referenced record doesn't exist |
| `RATE_LIMITED` | 429 | Too many requests (also: a new code asked for within a minute of the last) |
| `AUTH_INVALID_CREDENTIALS` | 401 | Wrong email or password |
| `AUTH_TOKEN_MISSING` | 401 | No bearer token |
| `AUTH_TOKEN_INVALID` | 401 | Token malformed, or its user no longer exists |
| `AUTH_TOKEN_EXPIRED` | 401 | Token expired: refresh or sign in again |
| `AUTH_FORBIDDEN` | 403 | Signed in, but not allowed |
| `AUTH_ADMIN_ONLY` | 403 | Admins only |
| `AUTH_CODE_INVALID` | 400 | One-time code wrong (or, on password reset, the email has no account) |
| `AUTH_CODE_EXPIRED` | 400 | No live code: expired, already used, or killed after 5 wrong guesses. Ask for a new one |
| `EMAIL_NOT_SENT` | 503 | Production only: the code email failed; `details.delivery.reason` says why. Ask the user to try again in a minute |
| `USER_NOT_FOUND` | 404 | |
| `USER_ALREADY_EXISTS` | 409 | Email or username taken at registration |
| `USER_INVALID_EMAIL` | 400 | |
| `USER_INVALID_PHONE` | 400 | |
| `USER_INVALID_PASSWORD` | 400 | Password shorter than 8 characters |
| `USER_INVALID_USERNAME` | 400 | Username not 3 to 30 of `a-z 0-9 _` |
| `USER_INVALID_DISPLAY_NAME` | 400 | Display name over 50 characters |
| `MATCH_NOT_FOUND` | 404 | |
| `MATCH_SCORE_MISSING` | 409 | Completed match without a final score |
| `PREDICTION_LOCKED` | 409 | Match already kicked off |
| `PREDICTION_ALREADY_MADE` | 409 | One prediction per match |

New codes are added here when they ship.
