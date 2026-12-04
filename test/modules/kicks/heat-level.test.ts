import { describe, expect, it } from "vitest";
import { HeatLevel } from "@/modules/kicks/domain";

const rules = { thresholds: [10, 50, 200] as [number, number, number], minSharePercent: 20 };

describe("HeatLevel", () => {
  it.each([
    [0, 0, 0],
    [9, 9, 0], // not enough hot takes
    [10, 10, 1],
    [10, 50, 1], // exactly 20 %
    [10, 51, 0], // a popular kick, but hot takes are under 20 %
    [50, 100, 2],
    [200, 400, 3],
    [500, 3000, 0], // huge account: many hot takes, small share
  ])("%i hot takes of %i reactions -> level %i", (hot, total, level) => {
    expect(HeatLevel.of(hot, total, rules)).toBe(level);
  });
});
