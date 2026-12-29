import { describe, expect, it } from "vitest";
import { S3Storage } from "@/modules/media/infrastructure";

// Signing happens locally, so this needs no bucket; uploading to a real one is not tested here
describe("S3Storage", () => {
  const storage = new S3Storage(
    { bucket: "kickombo-media", region: "auto", endpoint: "https://account.r2.cloudflarestorage.com", accessKeyId: "AKIA", secretAccessKey: "secret", publicBaseUrl: "https://media.kickombo.com/" },
    () => Date.parse("2026-11-29T12:00:00Z")
  );

  it("presigns a PUT bound to the type and exact size", async () => {
    const target = await storage.uploadTarget("media/u/x.png", "image/png", 1234, new Date("2026-11-29T12:15:00Z"));
    const url = new URL(target.url);
    expect(url.host).toBe("account.r2.cloudflarestorage.com");
    expect(url.pathname).toBe("/kickombo-media/media/u/x.png");
    expect(url.searchParams.get("X-Amz-Expires")).toBe("900");
    expect(url.searchParams.get("X-Amz-SignedHeaders")).toContain("content-length");
    expect(url.searchParams.get("X-Amz-SignedHeaders")).toContain("content-type");
    expect(target.headers).toEqual({ "Content-Type": "image/png" });
  });

  it("builds public URLs from the configured base", () => {
    expect(storage.publicUrl("media/u/x.png")).toBe("https://media.kickombo.com/media/u/x.png");
  });
});
