-- When each competition's teams were last loaded, so restarts don't load them again
CREATE TABLE "team_syncs" (
    "competition_external_id" TEXT NOT NULL,
    "attempted_at" TIMESTAMP(3) NOT NULL,
    "synced_at" TIMESTAMP(3),

    CONSTRAINT "team_syncs_pkey" PRIMARY KEY ("competition_external_id")
);

-- Seeded teams take API-Football's ids, so the team sync updates them instead of adding a second Arsenal.
-- Only touches databases seeded earlier; a team the provider already added is left alone.
UPDATE "teams" SET "external_id" = ids.provider_id
FROM (VALUES
    ('seed:team:ARS', 'af:team:42'),
    ('seed:team:CHE', 'af:team:49'),
    ('seed:team:LIV', 'af:team:40'),
    ('seed:team:MCI', 'af:team:50'),
    ('seed:team:MUN', 'af:team:33'),
    ('seed:team:TOT', 'af:team:47'),
    ('seed:team:ENY', 'af:team:5177'),
    ('seed:team:RAN', 'af:team:5176'),
    ('seed:team:KAN', 'af:team:5183'),
    ('seed:team:REM', 'af:team:5191'),
    ('seed:team:RIV', 'af:team:5192'),
    ('seed:team:3SC', 'af:team:5504')
) AS ids(seed_id, provider_id)
WHERE "teams"."external_id" = ids.seed_id
  AND NOT EXISTS (SELECT 1 FROM "teams" t WHERE t."external_id" = ids.provider_id);
