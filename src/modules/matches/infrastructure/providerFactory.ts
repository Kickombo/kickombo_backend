import { MatchDataProvider } from "../ports";
import { DemoMatchDataProvider } from "./DemoMatchDataProvider";

export type MatchProviderConfig = { kind: "demo" } | { kind: "custom"; provider: MatchDataProvider };

/** The data provider named in configuration (API-Football joins in group 3) */
export const createMatchProvider = (config: MatchProviderConfig): MatchDataProvider =>
  config.kind === "custom" ? config.provider : new DemoMatchDataProvider();
