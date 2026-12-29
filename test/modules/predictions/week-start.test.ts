import { describe, expect, it } from "vitest";
import { WeekStart } from "@/modules/predictions/domain";

describe("WeekStart", () => {
  it("Monday 00:00 Lagos time (UTC+1) is Sunday 23:00 UTC", () => {
    expect(WeekStart.of(new Date("2026-12-02T10:00:00Z"), "Africa/Lagos", 1).toISOString()).toBe("2026-11-29T23:00:00.000Z");
  });

  it("just after midnight on Monday in Lagos already counts as the new week", () => {
    // 23:30 UTC on Sunday is 00:30 Monday in Lagos
    expect(WeekStart.of(new Date("2026-11-29T23:30:00Z"), "Africa/Lagos", 1).toISOString()).toBe("2026-11-29T23:00:00.000Z");
    // 22:30 UTC on Sunday is still Sunday in Lagos: last week's Monday
    expect(WeekStart.of(new Date("2026-11-29T22:30:00Z"), "Africa/Lagos", 1).toISOString()).toBe("2026-11-22T23:00:00.000Z");
  });

  it("follows other zones and start days", () => {
    expect(WeekStart.of(new Date("2026-12-02T10:00:00Z"), "UTC", 0).toISOString()).toBe("2026-11-29T00:00:00.000Z");
    expect(WeekStart.of(new Date("2026-12-02T10:00:00Z"), "America/New_York", 1).toISOString()).toBe("2026-11-30T05:00:00.000Z");
  });
});
