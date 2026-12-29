import type { MatchProviderConfig, TeamProviderConfig } from "@/modules/matches";
import { t } from "@/messages";
import { env } from "./evn";

const apiFootball = () => {
  if (!env.API_FOOTBALL_KEY) throw new Error(t("log.CONFIG_MISSING", { name: "API_FOOTBALL_KEY" }));
  return { kind: "api-football" as const, key: env.API_FOOTBALL_KEY, baseUrl: env.API_FOOTBALL_BASE_URL };
};

/** The match data provider from the environment: API-Football with a key, else the demo match */
export const matchProviderFromEnv = (): MatchProviderConfig => (env.MATCH_PROVIDER === "api-football" ? apiFootball() : { kind: "demo" });

/** Where club names and logos come from; its own switch, so real teams work alongside the demo match */
export const teamProviderFromEnv = (): TeamProviderConfig => (env.TEAM_PROVIDER === "api-football" ? apiFootball() : { kind: "none" });
