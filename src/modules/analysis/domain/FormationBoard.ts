/** Positions as analysts write them (decision F7) */
export const SLOT_ROLES = ["GK", "LB", "CB", "RB", "LWB", "RWB", "DM", "CM", "LM", "RM", "AM", "LW", "RW", "ST", "CF"] as const;
export type SlotRole = (typeof SLOT_ROLES)[number];

/**
 * One player on the board. x runs from the team's own goal line (0) to the
 * opponent's (1); y from the left touchline (0) to the right (1).
 */
export interface FormationSlot {
  index: number;
  role: SlotRole;
  x: number;
  y: number;
  label?: string | null;
  shirt_number?: number | null;
}

/** The board's stored `data`, version 1 (mvp-implementation-guide, "Formation board") */
export interface FormationBoardData {
  formation: string;
  team_color: string | null;
  caption: string | null;
  slots: FormationSlot[];
}

export const FORMATION_SCHEMA_VERSION = 1;
export const FOOTBALL_PLAYERS = 11;

export interface BoardView {
  id: string;
  kick_id: string;
  kind: "FORMATION";
  schema_version: number;
  formation: string | null;
  team_id: string | null;
  data: FormationBoardData;
}
