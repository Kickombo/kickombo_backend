import { MatchEventType, MatchStatus } from "@/prisma/generated/client";
import { BaseSeeder } from "./BaseSeeder";
import { t } from "@/messages";
import { log } from "@/services/logger";

const HOUR = 3600000;
const DAY = 24 * HOUR;

interface SeedMatch {
  external_id: string;
  competition: string;
  round: string;
  home: string;
  away: string;
  start_offset_ms: number; // relative to now
  status: MatchStatus;
  minute?: number;
  home_score?: number;
  away_score?: number;
  events?: [MatchEventType, number, string, string][]; // type, minute, team, player
}

const MATCHES: SeedMatch[] = [
  { external_id: "seed:match:LIV-MCI", competition: "EPL", round: "Matchday 9", home: "LIV", away: "MCI", start_offset_ms: DAY, status: MatchStatus.UPCOMING },
  { external_id: "seed:match:ENY-RAN", competition: "NPFL", round: "Matchday 9", home: "ENY", away: "RAN", start_offset_ms: 2 * DAY, status: MatchStatus.UPCOMING },
  {
    external_id: "seed:match:ARS-CHE", competition: "EPL", round: "Matchday 8", home: "ARS", away: "CHE",
    start_offset_ms: -HOUR, status: MatchStatus.LIVE, minute: 67, home_score: 2, away_score: 1,
    events: [
      [MatchEventType.GOAL, 23, "ARS", "Saka"],
      [MatchEventType.PENALTY_GOAL, 41, "CHE", "Palmer"],
      [MatchEventType.GOAL, 58, "ARS", "Ødegaard"],
    ],
  },
  {
    external_id: "seed:match:MUN-TOT", competition: "EPL", round: "Matchday 7", home: "MUN", away: "TOT",
    start_offset_ms: -DAY, status: MatchStatus.COMPLETED, home_score: 2, away_score: 1,
    events: [
      [MatchEventType.GOAL, 12, "MUN", "Fernandes"],
      [MatchEventType.GOAL, 49, "TOT", "Son"],
      [MatchEventType.GOAL, 81, "MUN", "Mount"],
    ],
  },
  {
    external_id: "seed:match:KAN-RIV", competition: "NPFL", round: "Matchday 8", home: "KAN", away: "RIV",
    start_offset_ms: -2 * DAY, status: MatchStatus.COMPLETED, home_score: 1, away_score: 0,
    events: [[MatchEventType.GOAL, 70, "KAN", "Musa"]],
  },
  {
    external_id: "seed:match:ENY-REM", competition: "NPFL", round: "Matchday 8", home: "ENY", away: "REM",
    start_offset_ms: -3 * DAY, status: MatchStatus.COMPLETED, home_score: 1, away_score: 1,
    events: [
      [MatchEventType.GOAL, 33, "ENY", "Okeke"],
      [MatchEventType.GOAL, 77, "REM", "Adebayo"],
    ],
  },
];

/**
 * Match seeder class: fixtures, live and completed matches with their events
 */
export class MatchSeeder extends BaseSeeder {
  async seed(): Promise<void> {
    log.info(t("log.SEED_MATCHES"));

    for (const match of MATCHES) {
      await this.createMatch(match);
    }
  }

  private async createMatch(match: SeedMatch) {
    const events = await Promise.all(
      (match.events ?? []).map(async ([type, minute, team, player_name]) => ({
        type,
        minute,
        player_name,
        team_id: await this.lookup.teamId(team),
      }))
    );

    return this.prisma.match.create({
      data: {
        external_id: match.external_id,
        competition_id: await this.lookup.competitionId(`seed:competition:${match.competition}`),
        season: "2026/27",
        round: match.round,
        home_team_id: await this.lookup.teamId(match.home),
        away_team_id: await this.lookup.teamId(match.away),
        start_time: new Date(Date.now() + match.start_offset_ms),
        status: match.status,
        minute: match.minute,
        home_score: match.home_score,
        away_score: match.away_score,
        events: { create: events },
      },
    });
  }
}
