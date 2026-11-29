import { afterAll, describe, expect, it } from "vitest";
import prisma from "@/prisma/client";
import { DatabaseCleaner } from "./DatabaseCleaner";

describe("test database", () => {
  afterAll(() => prisma.$disconnect());

  it("is a migrated _test database", async () => {
    const [{ current_database }] = await prisma.$queryRaw<{ current_database: string }[]>`SELECT current_database()`;
    expect(current_database.endsWith("_test")).toBe(true);
    await expect(prisma.user.count()).resolves.toBeTypeOf("number");
  });

  it("is emptied by DatabaseCleaner", async () => {
    await prisma.user.create({ data: { email: "clean@kickombo.test", username: "clean", display_name: "Clean", password: "x" } });
    await DatabaseCleaner.clean();
    await expect(prisma.user.count()).resolves.toBe(0);
  });
});
