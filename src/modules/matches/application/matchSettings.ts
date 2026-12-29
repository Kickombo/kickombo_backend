import { intSetting, stringListSetting } from "@/shared/settings";

/** Sync settings an admin can change without a deploy (decisions M2, M3) */
export const MatchSettings = {
  // API-Football league ids: 39 Premier League, 140 LaLiga, 2 Champions League, 399 NPFL (confirmed 2026-11-29)
  competitions: stringListSetting("matches.provider_competitions", ["39", "140", "2", "399"], "Provider competition ids to sync"),
  livePollSeconds: intSetting("matches.live_poll_seconds", 15, "How often live matches are refreshed, in seconds", { min: 5, max: 600 }),
  fixturesPollMinutes: intSetting("matches.fixtures_poll_minutes", 360, "How often fixtures are refreshed, in minutes", { min: 5, max: 10_080 }),
  fixturesDaysAhead: intSetting("matches.fixtures_days_ahead", 7, "How many days of upcoming fixtures to keep", { min: 1, max: 60 }),
  fixturesDaysBack: intSetting("matches.fixtures_days_back", 1, "How many past days to re-check for final results", { min: 0, max: 14 }),
  kickoffWindowMinutes: intSetting("matches.kickoff_window_minutes", 15, "Start live polling this many minutes before kick-off", { min: 0, max: 120 }),
  teamsRefreshDays: intSetting("matches.teams_refresh_days", 7, "How often team names, codes and logos are refreshed, in days", { min: 1, max: 90 }),
  teamsRetryMinutes: intSetting("matches.teams_retry_minutes", 60, "How long to wait before retrying a failed team refresh, in minutes", { min: 5, max: 1440 }),
};

export const MATCH_SETTINGS = Object.values(MatchSettings);
