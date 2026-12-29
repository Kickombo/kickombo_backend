import { MatchDataProvider, TeamDataProvider } from "../ports";
import { ApiFootballClient, ApiFootballProvider, ApiFootballTeams } from "./apiFootball";
import { DemoMatchDataProvider } from "./DemoMatchDataProvider";

export type MatchProviderConfig =
  | { kind: "demo" }
  | { kind: "api-football"; key: string; baseUrl: string }
  | { kind: "custom"; provider: MatchDataProvider };

/** The data provider named in configuration */
export const createMatchProvider = (config: MatchProviderConfig): MatchDataProvider => {
  if (config.kind === "custom") return config.provider;
  if (config.kind === "api-football") return new ApiFootballProvider(new ApiFootballClient(config.key, config.baseUrl));
  return new DemoMatchDataProvider();
};

export type TeamProviderConfig =
  | { kind: "none" }
  | { kind: "api-football"; key: string; baseUrl: string }
  | { kind: "custom"; provider: TeamDataProvider };

/** The team source named in configuration; null when teams aren't synced */
export const createTeamProvider = (config: TeamProviderConfig): TeamDataProvider | null => {
  if (config.kind === "custom") return config.provider;
  if (config.kind === "api-football") return new ApiFootballTeams(new ApiFootballClient(config.key, config.baseUrl));
  return null;
};
