import { mkdtempSync, rmSync } from "fs";
import { tmpdir } from "os";
import path from "path";
import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";
import { FixedSettings } from "@/shared/settings";
import { AuthClient } from "../../support/AuthClient";
import { DatabaseCleaner } from "../../support/DatabaseCleaner";
import { MailCatcher } from "../../support/MailCatcher";
import { TestServer } from "../../support/TestServer";

const MB = 1024 * 1024;
const dir = mkdtempSync(path.join(tmpdir(), "kickombo-media-"));
let server: TestServer;
let auth: AuthClient;
let token: string;

const announce = (body: object, as = token) =>
  server.http().post("/api/media/uploads").set("Authorization", `Bearer ${as}`).send(body);
const send = (url: string, bytes: Buffer, type: string) =>
  server.http().put(new URL(url).pathname).set("Content-Type", type).send(bytes);
const confirm = (id: string, as = token) =>
  server.http().post(`/api/media/${id}/confirm`).set("Authorization", `Bearer ${as}`);
const png = (size: number) => Buffer.alloc(size, 7);

beforeAll(async () => {
  server = await TestServer.start({
    mailer: new MailCatcher(),
    // A smaller image limit than the default, to prove limits come from settings
    settings: new FixedSettings({ "media.image.max_bytes": 2 * MB }),
    mediaStorage: { kind: "local", baseDir: dir, apiBaseUrl: "http://localhost:5500", signingSecret: "test-secret" },
  });
  auth = new AuthClient(server);
});
afterAll(async () => {
  await server.close();
  rmSync(dir, { recursive: true, force: true });
});
beforeEach(async () => {
  await DatabaseCleaner.clean();
  token = (await auth.register()).body.data.access_token;
});

describe("upload an image", () => {
  it("announce, send, confirm, then the file is served", async () => {
    const ticket = await announce({ kind: "IMAGE", mime_type: "image/png", size_bytes: 1000, width: 10, height: 10 });
    expect(ticket.status).toBe(201);
    const { media, upload } = ticket.body.data;
    expect(media).toMatchObject({ status: "PENDING", kind: "IMAGE", size_bytes: 1000 });
    expect(upload).toMatchObject({ method: "PUT", headers: { "Content-Type": "image/png" } });

    expect((await confirm(media.id)).body.code).toBe("MEDIA_UPLOAD_MISSING");
    expect((await send(upload.url, png(1000), "image/png")).status).toBe(200);

    const confirmed = await confirm(media.id);
    expect(confirmed.body.code).toBe("UPLOAD_CONFIRMED");
    expect(confirmed.body.data.status).toBe("READY");

    const file = await server.http().get(new URL(media.url).pathname);
    expect(file.status).toBe(200);
    expect(Buffer.from(file.body).length).toBe(1000);
  });

  it("refuses the wrong size, the wrong type and a tampered link", async () => {
    const { upload } = (await announce({ kind: "IMAGE", mime_type: "image/png", size_bytes: 1000 })).body.data;
    expect((await send(upload.url, png(999), "image/png")).body.code).toBe("MEDIA_UPLOAD_MISMATCH");
    expect((await send(upload.url, png(1001), "image/png")).body.code).toBe("MEDIA_UPLOAD_MISMATCH");
    expect((await send(upload.url, png(1000), "image/jpeg")).status).toBe(403);
    expect((await send(upload.url.replace(/.$/, "x"), png(1000), "image/png")).body.code).toBe("MEDIA_UPLOAD_LINK_INVALID");
  });

  it("only the uploader can confirm, and only when signed in", async () => {
    const { media } = (await announce({ kind: "IMAGE", mime_type: "image/png", size_bytes: 10 })).body.data;
    await auth.register({ email: "bob@kickombo.test", username: "bob" });
    const bob = (await auth.login("bob@kickombo.test")).body.data.access_token;
    expect((await confirm(media.id, bob)).body.code).toBe("MEDIA_NOT_FOUND");
    expect((await server.http().post("/api/media/uploads").send({})).status).toBe(401);
  });
});

describe("limits", () => {
  it.each([
    [{ kind: "IMAGE", mime_type: "image/bmp", size_bytes: 10 }, "MEDIA_TYPE_NOT_ALLOWED"],
    [{ kind: "IMAGE", mime_type: "image/png", size_bytes: 2 * MB + 1 }, "MEDIA_TOO_LARGE"], // from settings
    [{ kind: "VIDEO", mime_type: "video/mp4", size_bytes: 30 * MB + 1, duration_ms: 10_000 }, "MEDIA_TOO_LARGE"],
    [{ kind: "VIDEO", mime_type: "video/mp4", size_bytes: MB, duration_ms: 140_001 }, "MEDIA_TOO_LONG"],
    [{ kind: "VIDEO", mime_type: "video/mp4", size_bytes: MB }, "MEDIA_TOO_LONG"],
    [{ kind: "AUDIO", mime_type: "audio/mp3", size_bytes: 10 }, "VALIDATION_FAILED"],
  ])("%o is refused with %s", async (body, code) => {
    expect((await announce(body)).body.code).toBe(code);
  });

  it("accepts a 30 MB, 2:20 video and an image at the configured limit", async () => {
    expect((await announce({ kind: "VIDEO", mime_type: "video/mp4", size_bytes: 30 * MB, duration_ms: 140_000 })).status).toBe(201);
    expect((await announce({ kind: "IMAGE", mime_type: "image/webp", size_bytes: 2 * MB })).status).toBe(201);
  });
});
