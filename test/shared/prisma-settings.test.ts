import { afterAll, beforeEach, describe, expect, it, vi } from "vitest";
import prisma from "@/prisma/client";
import { intSetting, PrismaSettings, SettingsCatalogue } from "@/shared/settings";
import { DatabaseCleaner } from "../support/DatabaseCleaner";

const LIMIT = intSetting("test.limit", 10, "A test limit", { min: 1, max: 100 });

describe("PrismaSettings", () => {
  afterAll(() => prisma.$disconnect());
  beforeEach(() => DatabaseCleaner.clean());

  it("uses the default until a row overrides it, and the default again after reset", async () => {
    const settings = new PrismaSettings(prisma, { warn: vi.fn() });
    expect(await settings.get(LIMIT)).toBe(10);

    await settings.set(LIMIT, 42, "admin-id");
    expect(await settings.get(LIMIT)).toBe(42);
    expect(await settings.stored()).toEqual([expect.objectContaining({ key: "test.limit", value: 42, updated_by: "admin-id" })]);

    await settings.reset(LIMIT);
    expect(await settings.get(LIMIT)).toBe(10);
  });

  it("falls back to the default, and warns, when a stored value is invalid", async () => {
    const warn = vi.fn();
    await prisma.setting.create({ data: { key: "test.limit", value: 1000 } });
    expect(await new PrismaSettings(prisma, { warn }).get(LIMIT)).toBe(10);
    expect(warn).toHaveBeenCalledOnce();
  });

  it("refuses to store an invalid value", async () => {
    await expect(new PrismaSettings(prisma, { warn: vi.fn() }).set(LIMIT, 0)).rejects.toThrow();
  });

  it("caches rows briefly, so another process's change applies within the cache time", async () => {
    let now = 0;
    const settings = new PrismaSettings(prisma, { warn: vi.fn() }, 30_000, () => now);
    expect(await settings.get(LIMIT)).toBe(10);
    await prisma.setting.create({ data: { key: "test.limit", value: 7 } }); // as another server would
    expect(await settings.get(LIMIT)).toBe(10);
    now = 30_001;
    expect(await settings.get(LIMIT)).toBe(7);
  });

  it("the catalogue refuses two settings with one key", () => {
    const catalogue = new SettingsCatalogue();
    catalogue.register([LIMIT]);
    expect(() => catalogue.register([LIMIT])).toThrow();
    expect(catalogue.all().map((s) => s.key)).toEqual(["test.limit"]);
  });
});
