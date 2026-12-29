import { existsSync, mkdtempSync, rmSync } from "fs";
import { tmpdir } from "os";
import path from "path";
import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";
import prisma from "@/prisma/client";
import { CleanUpMedia } from "@/modules/media/application";
import { LocalDiskStorage, PrismaMediaRepository } from "@/modules/media/infrastructure";
import { FixedSettings } from "@/shared/settings";
import { AuthClient } from "../../support/AuthClient";
import { DatabaseCleaner } from "../../support/DatabaseCleaner";
import { MailCatcher } from "../../support/MailCatcher";
import { TestServer } from "../../support/TestServer";

const dir = mkdtempSync(path.join(tmpdir(), "kickombo-cleanup-"));
const PASSWORD = "correct-horse";
const HOUR = 3_600_000;
const DAY = 24 * HOUR;
let server: TestServer;
const u: Record<string, { id: string; token: string }> = {};

const upload = async (name: string, confirm = true) => {
  const auth = `Bearer ${u[name]!.token}`;
  const ticket = (await server.http().post("/api/media/uploads").set("Authorization", auth).send({ kind: "IMAGE", mime_type: "image/png", size_bytes: 8 })).body.data;
  await server.http().put(new URL(ticket.upload.url).pathname).set("Content-Type", "image/png").send(Buffer.alloc(8));
  if (confirm) await server.http().post(`/api/media/${ticket.media.id}/confirm`).set("Authorization", auth);
  return ticket.media as { id: string; url: string };
};
const row = (id: string) => prisma.media.findUnique({ where: { id } });
const fileOf = async (id: string) => path.join(dir, (await prisma.media.findUniqueOrThrow({ where: { id } })).storage_key);
const dueIn = async (id: string) => {
  const at = (await row(id))?.delete_after;
  return at ? Math.round((at.getTime() - Date.now()) / HOUR) : null;
};
const runNow = () => server.http().post("/api/admin/media/cleanup").set("Authorization", `Bearer ${u.admin!.token}`);
const makeDue = (id: string) => prisma.media.update({ where: { id }, data: { delete_after: new Date(Date.now() - 1000) } });

beforeAll(async () => {
  server = await TestServer.start({
    mailer: new MailCatcher(),
    mediaStorage: { kind: "local", baseDir: dir, apiBaseUrl: "http://localhost:5500", signingSecret: "s" },
  });
});
afterAll(async () => {
  await server.close();
  rmSync(dir, { recursive: true, force: true });
});
beforeEach(async () => {
  await DatabaseCleaner.clean();
  for (const name of ["ada", "admin"]) {
    const data = (await new AuthClient(server).register({ email: `${name}@kickombo.test`, username: name, password: PASSWORD })).body.data;
    u[name] = { id: data.user.id, token: data.access_token };
  }
  await prisma.user.update({ where: { id: u.admin!.id }, data: { role: "ADMIN" } });
});

describe("marking files", () => {
  it("unfinished after a day, unused after a week, kept while posted or a profile picture", async () => {
    const unfinished = await upload("ada", false);
    expect(await dueIn(unfinished.id)).toBe(24);
    const unused = await upload("ada");
    expect(await dueIn(unused.id)).toBe(7 * 24);

    const posted = await upload("ada");
    await server.gql(`mutation($m: [ID!]) { createKick(input: { media_ids: $m }) { id } }`, { m: [posted.id] }, u.ada!.token);
    expect(await dueIn(posted.id)).toBeNull();

    const avatar = await upload("ada");
    await server.gql(`mutation($id: ID!) { setAvatar(media_id: $id) { id } }`, { id: avatar.id }, u.ada!.token);
    expect(await dueIn(avatar.id)).toBeNull();
  });

  it("a replaced avatar becomes unused; a deleted kick's files go 30 days later", async () => {
    const first = await upload("ada");
    const second = await upload("ada");
    await server.gql(`mutation($id: ID!) { setAvatar(media_id: $id) { id } }`, { id: first.id }, u.ada!.token);
    await server.gql(`mutation($id: ID!) { setAvatar(media_id: $id) { id } }`, { id: second.id }, u.ada!.token);
    expect(await dueIn(first.id)).toBe(7 * 24);
    expect(await dueIn(second.id)).toBeNull();

    const posted = await upload("ada");
    const kick = (await server.gql(`mutation($m: [ID!]) { createKick(input: { media_ids: $m }) { id } }`, { m: [posted.id] }, u.ada!.token)).data.createKick.id;
    await server.gql(`mutation($id: ID!) { deleteKick(id: $id) }`, { id: kick }, u.ada!.token);
    expect(await dueIn(posted.id)).toBe(30 * 24);
  });
});

describe("removing files", () => {
  it("removes due files from storage and the table, but never a current avatar", async () => {
    const unused = await upload("ada");
    const avatar = await upload("ada");
    await server.gql(`mutation($id: ID!) { setAvatar(media_id: $id) { id } }`, { id: avatar.id }, u.ada!.token);
    const [unusedFile, avatarFile] = [await fileOf(unused.id), await fileOf(avatar.id)];
    await makeDue(unused.id);
    await makeDue(avatar.id); // as if marked by mistake

    expect((await runNow()).body.data).toEqual({ removed: 1, kept: 1, failed: 0 });
    expect(await row(unused.id)).toBeNull();
    expect(existsSync(unusedFile)).toBe(false);
    expect(await dueIn(avatar.id)).toBeNull();
    expect(existsSync(avatarFile)).toBe(true);
    expect((await server.http().post("/api/admin/media/cleanup").set("Authorization", `Bearer ${u.ada!.token}`)).body.code).toBe("AUTH_ADMIN_ONLY");
  });

  it("a deleted account's files go at the next run, posted ones too", async () => {
    const posted = await upload("ada");
    await server.gql(`mutation($m: [ID!]) { createKick(input: { content: "x", media_ids: $m }) { id } }`, { m: [posted.id] }, u.ada!.token);
    const file = await fileOf(posted.id);
    await server.http().delete("/api/users/me").set("Authorization", `Bearer ${u.ada!.token}`).send({ password: PASSWORD });

    expect(await row(posted.id)).toMatchObject({ uploader_id: null, kick_id: null });
    expect((await runNow()).body.data.removed).toBe(1);
    expect(existsSync(file)).toBe(false);
    expect(await prisma.media.count()).toBe(0);
  });

  it("two servers at once take different files; a failed removal is kept and retried later", async () => {
    const ids = [];
    for (let i = 0; i < 6; i++) ids.push((await upload("ada")).id);
    for (const id of ids) await makeDue(id);
    const local = new LocalDiskStorage(dir, "http://localhost:5500", "s");
    const repository = new PrismaMediaRepository(prisma);
    const settings = new FixedSettings({ "media.cleanup.batch": 4 });
    const job = () => new CleanUpMedia(repository, local, { inUse: async () => new Set() }, settings).run();

    const [a, b] = await Promise.all([job(), job()]);
    expect(a.removed + b.removed).toBe(6);
    expect(await prisma.media.count()).toBe(0);

    const stuck = (await upload("ada")).id;
    await makeDue(stuck);
    const broken = { ...local, remove: async () => { throw new Error("storage down"); } } as unknown as LocalDiskStorage;
    expect(await new CleanUpMedia(repository, broken, { inUse: async () => new Set() }, settings).run()).toEqual({ removed: 0, kept: 0, failed: 1 });
    expect(await dueIn(stuck)).toBe(1); // held for an hour, then tried again
  });
});
