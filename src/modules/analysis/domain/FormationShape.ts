import { FormationSlot, SlotRole } from "./FormationBoard";

/**
 * A shape such as "4-3-3": outfield lines from defence to attack, adding up to 10.
 * Starting positions come from the numbers alone, so a shape added in settings
 * needs no code.
 */
export class FormationShape {
  private constructor(
    readonly label: string,
    readonly lines: number[]
  ) {}

  static parse(label: string): FormationShape | null {
    if (!/^\d(-\d){1,4}$/.test(label)) return null;
    const lines = label.split("-").map(Number);
    if (lines.some((n) => n < 1 || n > 6) || lines.reduce((a, b) => a + b, 0) !== 10) return null;
    return new FormationShape(label, lines);
  }

  /** Keeper on the goal line, then each line spread evenly up the pitch and across it */
  startingSlots(): FormationSlot[] {
    const slots: FormationSlot[] = [{ index: 0, role: "GK", x: 0.06, y: 0.5 }];
    const [first, last] = [0.24, 0.8];
    const step = this.lines.length > 1 ? (last - first) / (this.lines.length - 1) : 0;
    this.lines.forEach((count, line) => {
      for (let i = 0; i < count; i++) {
        slots.push({ index: slots.length, role: this.roleOf(line, i, count), x: round(first + step * line), y: round((i + 1) / (count + 1)) });
      }
    });
    return slots;
  }

  /** A sensible position for each player, left touchline (i = 0) to right */
  private roleOf(line: number, i: number, count: number): SlotRole {
    const wide = (left: SlotRole, middle: SlotRole, right: SlotRole) => (i === 0 ? left : i === count - 1 ? right : middle);
    const last = this.lines.length - 1;
    if (line === 0) return count >= 5 ? wide("LWB", "CB", "RWB") : count === 4 ? wide("LB", "CB", "RB") : "CB";
    if (line === last) return count === 3 ? wide("LW", "ST", "RW") : "ST";
    const severalLines = last > 2;
    // The deepest of several midfield lines sits in front of the defence
    if (severalLines && line === 1) return "DM";
    // Three behind a lone striker are an attacking line (4-2-3-1)
    if (severalLines && line === last - 1 && count === 3) return wide("LW", "AM", "RW");
    if (count === 5) return wide("LWB", "CM", "RWB");
    return count === 4 ? wide("LM", "CM", "RM") : "CM";
  }

}

const round = (n: number) => Math.round(n * 1000) / 1000;
