export interface SeedTeam {
  code: string;
  /** API-Football's team id, so the team sync updates these rows instead of adding duplicates */
  id: number;
  name: string;
  country: string;
  primary: string;
  secondary: string;
}

const team = (code: string, id: number, name: string, country: string, primary: string, secondary: string): SeedTeam => ({ code, id, name, country, primary, secondary });

export const SEED_TEAMS: SeedTeam[] = [
  team("ARS", 42, "Arsenal", "England", "#EF0107", "#FFFFFF"),
  team("CHE", 49, "Chelsea", "England", "#034694", "#FFFFFF"),
  team("LIV", 40, "Liverpool", "England", "#C8102E", "#F6EB61"),
  team("MCI", 50, "Manchester City", "England", "#6CABDD", "#1C2C5B"),
  team("MUN", 33, "Manchester United", "England", "#DA291C", "#FBE122"),
  team("TOT", 47, "Tottenham", "England", "#132257", "#FFFFFF"),
  team("ENY", 5177, "Enyimba", "Nigeria", "#0B6B3A", "#FFFFFF"),
  team("RAN", 5176, "Enugu Rangers", "Nigeria", "#C8102E", "#FFFFFF"),
  team("KAN", 5183, "Kano Pillars", "Nigeria", "#2C6E2F", "#FFD100"),
  team("REM", 5191, "Remo Stars", "Nigeria", "#5A2A82", "#FFFFFF"),
  team("RIV", 5192, "Rivers United", "Nigeria", "#1C3F94", "#FFFFFF"),
  team("3SC", 5504, "Shooting Stars", "Nigeria", "#E30613", "#1C3F94"),
];

const IDS = new Map(SEED_TEAMS.map(({ code, id }) => [code, `af:team:${id}`]));

export const seedTeamExternalId = (code: string): string | undefined => IDS.get(code);
