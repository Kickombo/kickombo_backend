// Public contract of the matches module: import only from here (docs/rules/0003).
import "./events";

export { createMatchesModule } from "./module";
export type { MatchesDependencies, MatchesModule } from "./module";
export type { MatchView, ProviderFixture } from "./domain";
export type { MatchDataProvider, TeamDataProvider } from "./ports";
export type { MatchProviderConfig, TeamProviderConfig } from "./infrastructure";
export { MATCH_SETTINGS } from "./application";
