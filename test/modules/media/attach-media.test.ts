import { describe, expect, it } from "vitest";
import { AttachMedia } from "@/modules/media/application";
import { Media } from "@/modules/media/domain";
import { MediaRepository } from "@/modules/media/ports";
import { FixedSettings } from "@/shared/settings";

const file = (id: string, over: Partial<Media> = {}): Media => ({
  id, uploader_id: "ada", kick_id: null, kind: "IMAGE", status: "READY", storage_key: id, url: id,
  mime_type: "image/png", size_bytes: 1, width: null, height: null, duration_ms: null, position: 0, created_at: new Date(), ...over,
});

const repo = (files: Media[]): MediaRepository => ({
  create: async () => files[0],
  findById: async (id) => files.find((f) => f.id === id) ?? null,
  findManyByIds: async (ids) => files.filter((f) => ids.includes(f.id)),
  findByKickIds: async () => [],
  setStatus: async () => undefined,
  attach: async () => true,
});

const files = [
  ...["i1", "i2", "i3", "i4", "i5"].map((id) => file(id)),
  file("v1", { kind: "VIDEO" }), file("v2", { kind: "VIDEO" }),
  file("pending", { status: "PENDING" }), file("used", { kick_id: "k" }), file("bobs", { uploader_id: "bob" }),
];
const attach = new AttachMedia(repo(files), new FixedSettings());
const codeOf = (ids: string[]) => attach.check("ada", ids).then(() => "OK", (e) => e.code);

describe("AttachMedia.check", () => {
  it.each([
    [["i1", "i2", "i3", "i4"], "OK"],
    [["v1"], "OK"],
    [[], "OK"],
    [["i1", "i2", "i3", "i4", "i5"], "MEDIA_SET_NOT_ALLOWED"],
    [["i1", "v1"], "MEDIA_SET_NOT_ALLOWED"],
    [["v1", "v2"], "MEDIA_SET_NOT_ALLOWED"],
    [["i1", "i1"], "MEDIA_SET_NOT_ALLOWED"],
    [["pending"], "MEDIA_NOT_READY"],
    [["used"], "MEDIA_ALREADY_USED"],
    [["bobs"], "MEDIA_NOT_FOUND"],
    [["nope"], "MEDIA_NOT_FOUND"],
  ])("%o -> %s", async (ids, expected) => {
    expect(await codeOf(ids)).toBe(expected);
  });

  it("keeps the order the app chose", async () => {
    expect((await attach.check("ada", ["i3", "i1"])).map((f) => f.id)).toEqual(["i3", "i1"]);
  });

  it("follows the images-per-kick setting", async () => {
    const two = new AttachMedia(repo(files), new FixedSettings({ "media.image.max_per_kick": 2 }));
    await expect(two.check("ada", ["i1", "i2", "i3"])).rejects.toMatchObject({ code: "MEDIA_SET_NOT_ALLOWED" });
  });
});
