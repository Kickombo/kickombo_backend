import { describe, expect, it } from "vitest";
import bcrypt from "bcryptjs";
import { BcryptPasswordHasher } from "@/modules/accounts/infrastructure";
import { HashWorkerPool } from "@/modules/accounts/infrastructure/HashWorkerPool";

const pool = new HashWorkerPool(2);
const hasher = new BcryptPasswordHasher(4, pool);

describe("password hashing on worker threads", () => {
  it("hashes and verifies, compatible with hashes made before (same bcrypt)", async () => {
    const hash = await hasher.hash("correct-horse");
    expect(hash).toMatch(/^\$2[aby]\$04\$/);
    expect(await hasher.verify("correct-horse", hash)).toBe(true);
    expect(await hasher.verify("wrong-horse", hash)).toBe(false);
    const older = bcrypt.hashSync("battery-staple", 4); // as stored before this change
    expect(await hasher.verify("battery-staple", older)).toBe(true);
  });

  it("runs many at once across its threads, each answer going to the right caller", async () => {
    const words = Array.from({ length: 12 }, (_, i) => `pass-${i}`);
    const hashes = await Promise.all(words.map((w) => hasher.hash(w)));
    const checks = await Promise.all(words.map((w, i) => hasher.verify(w, hashes[(i + 1) % words.length]!)));
    expect(checks.every((ok) => ok === false)).toBe(true);
    expect(await Promise.all(words.map((w, i) => hasher.verify(w, hashes[i]!)))).toEqual(words.map(() => true));
  });

  it("keeps the main thread free while hashing", async () => {
    let ticks = 0;
    const timer = setInterval(() => ticks++, 5);
    await new BcryptPasswordHasher(10, pool).hash("slow-one"); // ~tens of ms of CPU
    clearInterval(timer);
    expect(ticks).toBeGreaterThan(1);
  });
});
