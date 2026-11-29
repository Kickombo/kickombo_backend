import type { MatchProviderConfig } from "@/modules/matches";
import { t } from "@/messages";
import { env } from "./evn";

/** The match data provider from the environment: API-Football with a key, else the demo match */
export const matchProviderFromEnv = (): MatchProviderConfig => {
  if (env.MATCH_PROVIDER !== "api-football") return { kind: "demo" };
  if (!env.API_FOOTBALL_KEY) throw new Error(t("log.CONFIG_MISSING", { name: "API_FOOTBALL_KEY" }));
  return { kind: "api-football", key: env.API_FOOTBALL_KEY, baseUrl: env.API_FOOTBALL_BASE_URL };
};
