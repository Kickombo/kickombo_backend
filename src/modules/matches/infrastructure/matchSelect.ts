import { MatchView } from "../domain";

// The columns that make a MatchView
export const MATCH_SELECT = {
  id: true, round: true, start_time: true, status: true, minute: true, home_score: true, away_score: true,
  home_win_count: true, draw_count: true, away_win_count: true,
  competition: { select: { id: true, name: true, short_name: true, country: true, logo_url: true } },
  home_team: { select: { id: true, name: true, short_code: true, primary_color: true, logo_url: true } },
  away_team: { select: { id: true, name: true, short_code: true, primary_color: true, logo_url: true } },
} as const;

type Row = {
  id: string; round: string | null; start_time: Date; status: MatchView["status"]; minute: number | null;
  home_score: number | null; away_score: number | null; home_win_count: number; draw_count: number; away_win_count: number;
  competition: MatchView["competition"]; home_team: MatchView["home_team"]; away_team: MatchView["away_team"];
};

export const toMatchView = (row: Row): MatchView => ({
  id: row.id,
  competition: row.competition,
  round: row.round,
  home_team: row.home_team,
  away_team: row.away_team,
  start_time: row.start_time.toISOString(),
  status: row.status,
  minute: row.minute,
  home_score: row.home_score,
  away_score: row.away_score,
  split: {
    home_win: row.home_win_count,
    draw: row.draw_count,
    away_win: row.away_win_count,
    total: row.home_win_count + row.draw_count + row.away_win_count,
  },
});
