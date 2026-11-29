import { MatchDataProvider } from "../ports";
import { ApiFootballClient, ApiFootballProvider } from "./apiFootball";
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
