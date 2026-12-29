// The parts of API-Football v3 responses we read (https://www.api-football.com/documentation-v3)
export interface AfEnvelope<T> {
  errors: unknown[] | Record<string, string>;
  results: number;
  response: T[];
}

export interface AfFixture {
  fixture: { id: number; date: string; status: { short: string; elapsed: number | null; extra?: number | null } };
  league: { id: number; name: string; country: string | null; logo: string | null; season: number; round: string | null };
  teams: { home: AfTeam; away: AfTeam };
  goals: { home: number | null; away: number | null };
  events?: AfEvent[];
}

export interface AfTeam {
  id: number;
  name: string;
  logo: string | null;
}

export interface AfTeamDetails {
  team: AfTeam & { code: string | null; country: string | null };
}

export interface AfEvent {
  time: { elapsed: number; extra: number | null };
  team: { id: number; name: string };
  player: { id: number | null; name: string | null };
  assist: { id: number | null; name: string | null };
  type: string; // "Goal" | "Card" | "subst" | "Var"
  detail: string; // "Normal Goal" | "Own Goal" | "Penalty" | "Missed Penalty" | "Yellow Card" | "Red Card" | "Second Yellow card" | "Substitution 1"...
}

export interface AfLeague {
  league: { id: number; name: string };
  seasons: { year: number; current: boolean }[];
}
