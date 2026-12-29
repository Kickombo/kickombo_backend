# 0013 Staging deploy (Render and Fly.io)

_2026-12-28._ The first hosted staging API, from the `staging` branch. The repo is set up for both hosts; either can run staging, and switching is a config change, not a code change.

## Decisions

- **Both hosts are supported** (Possible, 2026-12-28): `deploy/staging/render.yaml` (Render Blueprint) and `deploy/staging/fly.toml` + `Dockerfile` (Fly.io).
- **Postgres on the same host** (Possible, 2026-12-28): Render Postgres, or Fly Managed Postgres.
- **Media on Cloudflare R2** (Possible, 2026-12-28): `MEDIA_STORAGE=s3`. Host disks are wiped on each deploy, so local storage can't be used.
- **Decided 2026-12-28 (PACE=phase, for review):** region Frankfurt (`frankfurt` / `fra`), the closest to Nigeria on both hosts.
- **Decided 2026-12-28 (PACE=phase, for review):** a single web process runs the match sync and media clean-up (`MATCH_SYNC_IN_PROCESS=true`), so no separate worker is paid for. Run `npm run worker:matches` as its own service once traffic needs it.
- **Decided 2026-12-28 (PACE=phase, for review):** `MATCH_PROVIDER=demo` until the API-Football plan is chosen for staging, so the free quota isn't spent. Teams come from API-Football separately (`TEAM_PROVIDER`, [0014](0014_team_data.md)).
- **Decided 2026-12-28 (PACE=phase, for review):** staging starts empty, with no seed. The seeders are for local databases.
- **Render first, on the free tier** (Possible, 2026-12-28; this is staging, not live), deployed from the company repo `Kickombo/kickombo_backend`. Free-tier limits accepted: the API sleeps after 15 idle minutes (the match sync pauses while it sleeps), and the free database expires 30 days after creation (14 days' grace to upgrade, then deleted; no backups). Migrations run in the start command, because the pre-deploy command is paid-only.
- **Environment-aware codes** (Possible, 2026-12-29): `APP_ENV` is `local`, `staging` or `production` (`src/config/appEnvironment.ts`). Every code-sending reply reports the email in `delivery` (sent, driver, reason). Local and staging also return the code, whether or not the email went out; production never does and answers a failed resend or reset with `EMAIL_NOT_SENT` (503). Sign-up never fails because of email. Staging stays on Gmail SMTP (which Render's free tier blocks); a `brevo` mail driver (HTTPS) is ready but not switched on.
- **Decided 2026-12-29 (PACE=phase, for review):** in production, a successful `password/forgot` carries no `delivery`, so the reply still doesn't reveal which emails have accounts. A failed one is a 503, which does show the email exists while mail is down; accepted as the cost of saying the email failed.
- **Decided 2026-12-29 (PACE=phase, for review):** the verification email now goes out during the sign-up request (not from the `AccountRegistered` event), so the reply can report it. Every mail driver gives up after `EMAIL_TIMEOUT_SECONDS` (default 10; staging 5), so a dead mail server slows sign-up by at most that.
- **Config files in a folder per environment** (Possible, 2026-12-29): `deploy/staging/render.yaml` and `deploy/staging/fly.toml`; production gets `deploy/production/`. The Render Blueprint's path is set to `deploy/staging/render.yaml` in its settings (the dashboard would not take `deploy/staging/render.yaml`; why is unconfirmed).
- **`main` on the staging API for now** (Possible, 2026-12-29): a second Vercel project, `kickombo`, deploys `main` to https://www.kickombo.com (`kickombo.com` redirects there) with `API_URL` set to the staging API. Both sites share accounts, posts and the R2 bucket. The staging API returns verification and password reset codes in its replies, so anyone who knows an email can take over that account: production needs its own backend (`APP_ENV=production`) before real users sign up.
- **Nothing is merged into `main` until it has been thoroughly tested on staging** (Possible, 2026-12-29, after `main` was brought level as the MVP baseline).
- **Superseded (sizes for a paid staging, if needed later):** which host runs staging first, and the paid plan sizes. Render: `starter` web and `basic-256mb` Postgres. Fly: one shared-cpu 512 MB machine and Managed Postgres. Check the current prices on each pricing page before creating anything (unconfirmed here).

## Tasks

| # | Task | Status |
|---|---|---|
| 1 | `GET /api/health`: 200 when the database answers, 503 otherwise; used by both hosts' health checks | Done |
| 2 | `prisma` moved to runtime dependencies (migrations run on the host); `npm run db:deploy`; Node 22 pinned in `engines` | Done |
| 3 | `prisma.config.ts` reads `DATABASE_URL` directly, so `prisma generate` builds without a database | Done |
| 4 | `Dockerfile` + `.dockerignore`: built, migrated and served locally; health 200, Swagger off in production | Done |
| 5 | `deploy/staging/render.yaml`: API + Postgres, migrations before each deploy, secrets asked for in the dashboard | Done |
| 6 | `deploy/staging/fly.toml` (from the repo root: `fly deploy -c deploy/staging/fly.toml --dockerfile Dockerfile`): release command runs migrations, health check, one always-on machine | Done (not yet launched) |
| 7 | Cloudflare R2: bucket `kickombo-staging-media` (Automatic location, Western Europe), r2.dev public URL, CORS for `http://localhost:3000`, API token for that bucket only (Object Read & Write) | Done 2026-12-29: upload ticket, browser preflight, PUT, confirm and public read all checked on staging |
| 8 | Create staging on the chosen host and set the secrets | Done: Render, https://kickombo-staging-api.onrender.com |
| 9 | Point the frontend's staging build at the staging API, and add its address to the R2 CORS `AllowedOrigins` | Done 2026-12-29: Vercel project `kickombo-frontend` (company repo, production branch `staging`, `API_URL` set to the staging API), https://staging.kickombo.com (DNS at WhoGoHost, CNAME to Vercel) and https://kickombo-staging.vercel.app; R2 upload preflight from both answers 204 |

## Settings staging needs

Non-secret values are in `deploy/staging/render.yaml` and `deploy/staging/fly.toml`. Secrets are set on the host only:

| Variable | Where it comes from |
|---|---|
| `DATABASE_URL` | Render: filled from the database by the Blueprint. Fly: `fly mpg attach` |
| `JWT_ACCESS_TOKEN_SECRET` | Render: generated. Fly: `openssl rand -base64 48`, then `fly secrets set` |
| `EMAIL_PASS` | The Gmail app password for kickombodev@gmail.com |
| `S3_BUCKET`, `S3_ENDPOINT`, `S3_ACCESS_KEY_ID`, `S3_SECRET_ACCESS_KEY`, `MEDIA_PUBLIC_URL` | Cloudflare R2 (task 7) |
| `PUBLIC_API_URL` | The service's own address, e.g. `https://kickombo-staging-api.onrender.com` |
| `API_FOOTBALL_KEY` | https://dashboard.api-football.com. Required: `TEAM_PROVIDER=api-football` (and later `MATCH_PROVIDER`) won't start without it |

## Watch out for

- **Fly Managed Postgres pooler:** the event bus uses Postgres `LISTEN/NOTIFY`, which needs a direct connection, not a transaction pooler. Use the direct connection string for `DATABASE_URL` (unconfirmed which one `fly mpg attach` sets; check after attaching).
- **Render free tier blocks SMTP ports** (25, 465, 587; confirmed in staging logs on 2026-12-29: `ETIMEDOUT` on connect). Staging email fails as `UNREACHABLE` and testers use `delivery.code`. Real email on staging: `MAIL_DRIVER=brevo` with `BREVO_API_KEY`, or a paid instance.
- **R2 public URL is r2.dev:** rate-limited and meant for development. Production needs a custom domain on the bucket (e.g. `media.kickombo.com`) as `MEDIA_PUBLIC_URL`.
- **R2 CORS:** uploads go straight from the browser to R2, so every frontend address (localhost, the Vercel staging URL, production) must be in the bucket's CORS `AllowedOrigins`, with `PUT` and the `Content-Type` header.
- **Gmail limit:** about 500 emails a day, and every email is sent as kickombodev@gmail.com.
- **Render build:** `npm ci --include=dev` is needed because `NODE_ENV=production` skips the TypeScript compiler.
