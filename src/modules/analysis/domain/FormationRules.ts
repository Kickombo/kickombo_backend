import { FOOTBALL_PLAYERS, FormationSlot, SLOT_ROLES } from "./FormationBoard";

export interface FormationDraft {
  formation: string;
  slots: FormationSlot[];
  caption?: string | null;
}

export interface FormationLimits {
  formations: string[];
  labelMax: number;
  captionMax: number;
}

export interface Problem {
  field: string;
  rule: string;
  max?: number;
  count?: number;
}

/** Every reason a football formation board is invalid; empty when it's fine */
export class FormationRules {
  static problems(draft: FormationDraft, limits: FormationLimits): Problem[] {
    const problems: Problem[] = [];
    if (!limits.formations.includes(draft.formation)) problems.push({ field: "formation", rule: "allowed" });
    if ((draft.caption ?? "").trim() && [...draft.caption!.trim()].length > limits.captionMax) {
      problems.push({ field: "caption", rule: "max", max: limits.captionMax });
    }

    const slots = draft.slots;
    if (slots.length !== FOOTBALL_PLAYERS) return [...problems, { field: "slots", rule: "count", count: FOOTBALL_PLAYERS }];
    const indexes = new Set(slots.map((s) => s.index));
    if (indexes.size !== FOOTBALL_PLAYERS || slots.some((s) => s.index < 0 || s.index >= FOOTBALL_PLAYERS)) {
      problems.push({ field: "slots", rule: "indexes" });
    }
    const keepers = slots.filter((s) => s.role === "GK");
    if (keepers.length !== 1 || keepers[0]!.index !== 0) problems.push({ field: "slots", rule: "one_keeper" });

    const numbers = new Map<number, number>();
    slots.forEach((slot, i) => {
      const at = (key: string) => `slots[${i}].${key}`;
      if (!(SLOT_ROLES as readonly string[]).includes(slot.role)) problems.push({ field: at("role"), rule: "allowed" });
      if (!inside(slot.x)) problems.push({ field: at("x"), rule: "range" });
      if (!inside(slot.y)) problems.push({ field: at("y"), rule: "range" });
      if (slot.label && [...slot.label.trim()].length > limits.labelMax) problems.push({ field: at("label"), rule: "max", max: limits.labelMax });
      const n = slot.shirt_number;
      if (n === null || n === undefined) return;
      if (!Number.isInteger(n) || n < 1 || n > 99) problems.push({ field: at("shirt_number"), rule: "range" });
      else if (numbers.has(n)) problems.push({ field: at("shirt_number"), rule: "unique" });
      else numbers.set(n, i);
    });
    return problems;
  }
}

const inside = (n: number) => Number.isFinite(n) && n >= 0 && n <= 1;
