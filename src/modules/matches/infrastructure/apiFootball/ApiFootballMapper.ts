import { MatchEventType, MatchStatus, ProviderEvent, ProviderFixture, ProviderTeam, shortCode } from "../../domain";
import { AfEvent, AfFixture, AfTeamDetails } from "./types";

// API-Football status codes (fixture.status.short) to ours
const STATUS: Record<string, MatchStatus> = {
  TBD: "UPCOMING", NS: "UPCOMING",
  "1H": "LIVE", HT: "LIVE", "2H": "LIVE", ET: "LIVE", BT: "LIVE", P: "LIVE", SUSP: "LIVE", INT: "LIVE", LIVE: "LIVE",
  FT: "COMPLETED", AET: "COMPLETED", PEN: "COMPLETED",
  PST: "POSTPONED",
  CANC: "CANCELLED", ABD: "CANCELLED", AWD: "CANCELLED", WO: "CANCELLED",
};

const eventType = (e: AfEvent): MatchEventType | null => {
  if (e.type === "Goal") {
    if (e.detail === "Own Goal") return "OWN_GOAL";
    if (e.detail === "Penalty") return "PENALTY_GOAL";
    if (e.detail === "Missed Penalty") return null;
    return "GOAL";
  }
  if (e.type === "Card") return /red|second yellow/i.test(e.detail) ? "RED_CARD" : "YELLOW_CARD";
  if (e.type === "subst") return "SUBSTITUTION";
  return null; // VAR decisions and anything new are not shown
};

/** Translates API-Football's fixture shape into the provider-neutral one */
export class ApiFootballMapper {
  static fixture(f: AfFixture): ProviderFixture {
    const status = STATUS[f.fixture.status.short] ?? "UPCOMING";
    return {
      external_id: `af:${f.fixture.id}`,
      competition: { external_id: String(f.league.id), name: f.league.name, country: f.league.country, logo_url: f.league.logo },
      season: String(f.league.season),
      round: f.league.round,
      home: ApiFootballMapper.team(f.teams.home),
      away: ApiFootballMapper.team(f.teams.away),
      start_time: new Date(f.fixture.date),
      status,
      minute: status === "LIVE" ? (f.fixture.status.elapsed ?? null) : null,
      home_score: f.goals.home,
      away_score: f.goals.away,
      events: (f.events ?? []).map((e) => ApiFootballMapper.event(f.fixture.id, e)).filter((e): e is ProviderEvent => e !== null),
    };
  }

  static teamDetails({ team }: AfTeamDetails): ProviderTeam {
    return { external_id: `af:team:${team.id}`, name: team.name, short_code: team.code, country: team.country, logo_url: team.logo };
  }

  // Fixtures carry no team code, so one is made from the name until team details are synced
  private static team(team: AfFixture["teams"]["home"]) {
    return { external_id: `af:team:${team.id}`, name: team.name, short_code: shortCode(team.name), logo_url: team.logo };
  }

  // Events have no id in API-Football; this key stays the same on every poll
  private static event(fixtureId: number, e: AfEvent): ProviderEvent | null {
    const type = eventType(e);
    if (!type) return null;
    const who = e.player.id ?? e.player.name ?? "unknown";
    return {
      external_id: `af:${fixtureId}:${e.type}:${e.time.elapsed}:${e.time.extra ?? 0}:${who}`,
      type,
      minute: e.time.elapsed,
      team_external_id: `af:team:${e.team.id}`,
      player_name: e.player.name,
      detail: type === "SUBSTITUTION" ? e.assist.name : e.assist.name ? `assist: ${e.assist.name}` : null,
    };
  }
}
