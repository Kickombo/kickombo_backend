-- Load-test data (plan 0012, L3): a busy first year of made-up people and kicks.
-- Run ONLY against the load database, after migrations and the normal seed:
--   psql "postgresql://kickombo:kickombo@localhost:5432/kickombo_load" -v hash="<bcrypt hash>" -f load/data.sql
-- Every load user is load<n>@load.kickombo.test, username load<n>, with the load-only password.

\set ON_ERROR_STOP on
\set people 20000
\set posts 180000
\set replies 20000

-- Refuse any database not meant for this
DO $$ BEGIN
  IF current_database() <> 'kickombo_load' THEN RAISE EXCEPTION 'load/data.sql only runs against kickombo_load, not %', current_database(); END IF;
END $$;

BEGIN;

-- People, with profiles and one favourite club each (For you uses clubs)
INSERT INTO users (id, email, username, display_name, password, email_verified, created_at, updated_at)
SELECT gen_random_uuid()::text, 'load' || n || '@load.kickombo.test', 'load' || n, 'Load Fan ' || n, :'hash', true,
       now() - (n % 365) * interval '1 day', now()
FROM generate_series(1, :people) n;

CREATE TEMP TABLE p AS
SELECT id, row_number() OVER (ORDER BY username) AS n FROM users WHERE email LIKE '%@load.kickombo.test';
CREATE UNIQUE INDEX ON p (n);

INSERT INTO profiles (id, user_id, bio, location, updated_at)
SELECT gen_random_uuid()::text, id, 'Matchday regular #' || n, (ARRAY['Lagos','Abuja','Aba','Kano','London'])[1 + n % 5], now() FROM p;

INSERT INTO team_users (team_id, user_id)
SELECT t.id, p.id FROM p JOIN (SELECT id, row_number() OVER (ORDER BY id) - 1 AS k, count(*) OVER () AS c FROM teams) t ON t.k = p.n % t.c;

-- Follows: 15 each, no duplicates, never yourself (a fixed stride through everyone)
INSERT INTO follows (follower_id, following_id, created_at)
SELECT a.id, b.id, now() - (a.n % 90) * interval '1 day'
FROM p a CROSS JOIN generate_series(1, 15) k
JOIN p b ON b.n = 1 + ((a.n - 1 + k * 1327) % :people);

-- Posts over the last 90 days, a few with hashtags; then replies to earlier posts
INSERT INTO kicks (id, author_id, content, created_at, updated_at)
SELECT gen_random_uuid()::text, p.id,
       'Load kick ' || i || CASE WHEN i % 7 = 0 THEN ' #matchday' ELSE ' what a game that was, the press was relentless' END,
       now() - (i % 90) * interval '1 day' - (i % 1440) * interval '1 minute', now()
FROM generate_series(1, :posts) i JOIN p ON p.n = 1 + (i::bigint * 7919) % :people;

-- One post in ten is about a match (spread over all of them), as on a matchday app; For you reads these
UPDATE kicks x SET match_id = m.id
FROM (SELECT id, row_number() OVER (ORDER BY id) - 1 AS j, count(*) OVER () AS c FROM matches) m
WHERE x.content LIKE 'Load kick %' AND split_part(x.content, ' ', 3)::int % 10 = 0
  AND m.j = (split_part(x.content, ' ', 3)::int / 10) % m.c;

CREATE TEMP TABLE k AS SELECT id, row_number() OVER (ORDER BY created_at, id) AS n FROM kicks WHERE content LIKE 'Load kick %';
CREATE UNIQUE INDEX ON k (n);

INSERT INTO kicks (id, author_id, content, reply_to_id, created_at, updated_at)
SELECT gen_random_uuid()::text, p.id, 'Load reply ' || i, k.id, now() - (i % 60) * interval '1 day', now()
FROM generate_series(1, :replies) i
JOIN p ON p.n = 1 + (i::bigint * 104729) % :people
JOIN k ON k.n = 1 + (i::bigint * 15485863) % :posts;

-- Reactions: two per post from different people, a mix of types
INSERT INTO reactions (kick_id, user_id, type, updated_at)
SELECT k.id, p.id, (ARRAY['LIKE','AGREE','DISAGREE','LIKE']::"ReactionType"[])[1 + (k.n + j) % 4], now()
FROM k CROSS JOIN generate_series(0, 1) j
JOIN p ON p.n = 1 + ((k.n::bigint * 31 + j * 9973) % :people)
ON CONFLICT DO NOTHING;

-- Counters, as the app keeps them
UPDATE users u SET following_count = c.n FROM (SELECT follower_id AS id, count(*) n FROM follows GROUP BY 1) c WHERE u.id = c.id;
UPDATE users u SET followers_count = c.n FROM (SELECT following_id AS id, count(*) n FROM follows GROUP BY 1) c WHERE u.id = c.id;
UPDATE kicks x SET reaction_count = c.n FROM (SELECT kick_id AS id, count(*) n FROM reactions GROUP BY 1) c WHERE x.id = c.id;
UPDATE kicks x SET reply_count = c.n FROM (SELECT reply_to_id AS id, count(*) n FROM kicks WHERE reply_to_id IS NOT NULL GROUP BY 1) c WHERE x.id = c.id;

-- Limits for measuring capacity, not our own rate limits (L5); sign-in tokens last 2 hours
INSERT INTO settings (key, value, updated_at) VALUES
  ('rate_limits.login.max', '100000', now()), ('rate_limits.signup.max', '100000', now()),
  ('rate_limits.kick.max', '100000', now()), ('rate_limits.reaction.max', '100000', now()),
  ('rate_limits.follow.max', '100000', now()), ('rate_limits.report.max', '100000', now()),
  ('rate_limits.views.max', '100000', now()), ('accounts.access_token_ttl_seconds', '7200', now())
ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value, updated_at = now();

COMMIT;

ANALYZE;
SELECT (SELECT count(*) FROM users) AS users, (SELECT count(*) FROM follows) AS follows,
       (SELECT count(*) FROM kicks) AS kicks, (SELECT count(*) FROM reactions) AS reactions;
