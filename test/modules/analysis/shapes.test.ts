import { describe, expect, it } from "vitest";
import { FormationShape } from "@/modules/analysis/domain/FormationShape";

const roles = (shape: string) => FormationShape.parse(shape)!.startingSlots().map((s) => s.role).join(" ");

describe("formation shapes", () => {
  it("gives each preset sensible positions, left to right", () => {
    expect(roles("4-4-2")).toBe("GK LB CB CB RB LM CM CM RM ST ST");
    expect(roles("4-3-3")).toBe("GK LB CB CB RB CM CM CM LW ST RW");
    expect(roles("4-2-3-1")).toBe("GK LB CB CB RB DM DM LW AM RW ST");
    expect(roles("4-1-4-1")).toBe("GK LB CB CB RB DM LM CM CM RM ST");
    expect(roles("3-5-2")).toBe("GK CB CB CB LWB CM CM CM RWB ST ST");
    expect(roles("3-4-3")).toBe("GK CB CB CB LM CM CM RM LW ST RW");
    expect(roles("5-3-2")).toBe("GK LWB CB CB CB RWB CM CM CM ST ST");
  });

  it("places lines from defence to attack and spreads each across the pitch", () => {
    const slots = FormationShape.parse("4-3-3")!.startingSlots();
    expect(slots[0]).toEqual({ index: 0, role: "GK", x: 0.06, y: 0.5 });
    expect(slots.slice(1, 5).map((s) => s.y)).toEqual([0.2, 0.4, 0.6, 0.8]);
    expect(new Set(slots.slice(1, 5).map((s) => s.x))).toEqual(new Set([0.24]));
    expect(slots[9]!.x).toBe(0.8);
  });

  it("only accepts shapes whose lines add up to 10", () => {
    for (const bad of ["4-4-3", "433", "10", "0-5-5", "4-3-3-", "7-2-1"]) expect(FormationShape.parse(bad)).toBeNull();
    expect(FormationShape.parse("4-1-2-1-2")).not.toBeNull();
  });
});
