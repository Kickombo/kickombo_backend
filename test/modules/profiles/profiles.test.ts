import { mkdtempSync, rmSync } from "fs";
import { tmpdir } from "os";
import path from "path";
import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";
import prisma from "@/prisma/client";
import { FixedSettings } from "@/shared/settings";
import { AuthClient } from "../../support/AuthClient";
import { DatabaseCleaner } from "../../support/DatabaseCleaner";
import { MailCatcher } from "../../support/MailCatcher";
import { TestServer } from "../../support/TestServer";

const dir = mkdtempSync(path.join(tmpdir(), "kickombo-profiles-"));
let server: TestServer;
const u: Record<string, { id: string; token: string }> = {};
const codeOf = (r: Awaited<ReturnType<TestServer["gql"]>>) => r.errors?.[0]?.extensions.code;

const PROFILE = `id username display_name bio location website avatar_url cover_url is_me joined_at
  favourite_teams { id name } followers_count following_count followed_by_viewer
  prediction_stats { credibility_score is_new accuracy season_rank }`;
const profile = (username: string, as?: string) =>
  server.gql(`query($u: String!) { profile(username: $u) { ${PROFILE} } }`, { u: username }, as && u[as].token);
const mutate = (as: string, field: string, args: string, vars: Record<string, unknown> = {}) =>
  server.gql(`mutation(${Object.keys(vars).map((k) => `$${k}: ${k === "input" ? "ProfileInput!" : k === "ids" ? "[ID!]!" : "ID!"}`).join(", ")}) { ${field}(${args}) { ${PROFILE} } }`, vars, u[as].token);

const upload = async (as: string, kind: "IMAGE" | "VIDEO" = "IMAGE") => {
  const [mime, extra] = kind === "IMAGE" ? ["image/png", {}] : ["video/mp4", { duration_ms: 5000 }];
  const ticket = (await server.http().post("/api/media/uploads").set("Authorization", `Bearer ${u[as].token}`).send({ kind, mime_type: mime, size_bytes: 8, ...extra })).body.data;
  await server.http().put(new URL(ticket.upload.url).pathname).set("Content-Type", mime).send(Buffer.alloc(8));
  await server.http().post(`/api/media/${ticket.media.id}/confirm`).set("Authorization", `Bearer ${u[as].token}`);
  return ticket.media as { id: string; url: string };
};

beforeAll(async () => {
  server = await TestServer.start({
    mailer: new MailCatcher(),
    settings: new FixedSettings({ "profiles.bio_max_length": 20, "profiles.favourite_teams_max": 2 }),
    mediaStorage: { kind: "local", baseDir: dir, apiBaseUrl: "http://localhost:5500", signingSecret: "s" },
  });
});
afterAll(async () => {
  await server.close();
  rmSync(dir, { recursive: true, force: true });
});
beforeEach(async () => {
  await DatabaseCleaner.clean();
  for (const name of ["ada", "bob", "cyd"]) {
    const data = (await new AuthClient(server).register({ email: `${name}@kickombo.test`, username: name, display_name: name.toUpperCase() })).body.data;
    u[name] = { id: data.user.id, token: data.access_token };
  }
});

describe("reading", () => {
  it("serves the whole profile board, by @username in any case", async () => {
    await server.gql(`mutation($id: ID!) { follow(user_id: $id) }`, { id: u.ada.id }, u.bob.token);
    const p = (await profile("@ADA", "bob")).data.profile;
    expect(p).toMatchObject({
      username: "ada", display_name: "ADA", bio: null, avatar_url: null, is_me: false, favourite_teams: [],
      followers_count: 1, following_count: 0, followed_by_viewer: true, // bob follows ada
      prediction_stats: { credibility_score: 40, is_new: true, accuracy: null, season_rank: null },
    });
    expect((await profile("bob", "bob")).data.profile).toMatchObject({ is_me: true, followed_by_viewer: null, following_count: 1 });
    expect((await profile("bob", "ada")).data.profile.followed_by_viewer).toBe(false); // ada doesn't follow bob back
    expect((await profile("nobody")).data.profile).toBeNull();
  });

  it("is hidden from the person blocked; whoever blocked still sees it, to unblock (S8)", async () => {
    await prisma.block.create({ data: { blocker_id: u.ada.id, blocked_id: u.bob.id } });
    expect((await profile("ada", "bob")).data.profile).toBeNull(); // bob, who was blocked, looks at ada
    expect((await profile("bob", "ada")).data.profile).toMatchObject({ username: "bob" }); // ada looks at bob
    expect((await profile("ada", "cyd")).data.profile).not.toBeNull();
  });

  it("shows prediction tiles: credibility, accuracy, season rank", async () => {
    await prisma.user.update({ where: { id: u.ada.id }, data: { email_verified: true, predictions_settled: 12, predictions_correct: 9, prediction_points: 30, credibility_score: 65 } });
    expect((await profile("ada")).data.profile.prediction_stats).toEqual({ credibility_score: 65, is_new: false, accuracy: 0.75, season_rank: 1 });
  });
});

describe("editing", () => {
  it("saves text fields; empty text clears one; others stay", async () => {
    await mutate("ada", "updateProfile", "input: $input", { input: { display_name: " Ada Okafor ", bio: "NPFL nerd", location: "Lagos", website: "https://ada.example" } });
    const p = (await mutate("ada", "updateProfile", "input: $input", { input: { bio: "" } })).data.updateProfile;
    expect(p).toMatchObject({ display_name: "Ada Okafor", bio: null, location: "Lagos", website: "https://ada.example" });
  });

  it("lists every invalid field, with the limits from settings", async () => {
    const r = await mutate("ada", "updateProfile", "input: $input", { input: { display_name: "  ", bio: "x".repeat(21), website: "ada.example" } });
    expect(codeOf(r)).toBe("VALIDATION_FAILED");
    expect(r.errors![0].extensions).toMatchObject({ details: [
      { field: "display_name", rule: "length", max: 50 }, { field: "bio", rule: "max", max: 20 }, { field: "website", rule: "url" },
    ] });
  });

  it("uses an uploaded photo as avatar or banner, and the avatar shows on kicks", async () => {
    const photo = await upload("ada");
    const p = (await mutate("ada", "setAvatar", "media_id: $id", { id: photo.id })).data.setAvatar;
    expect(p.avatar_url).toBe(photo.url);
    const banner = await upload("ada");
    expect((await mutate("ada", "setCover", "media_id: $id", { id: banner.id })).data.setCover.cover_url).toBe(banner.url);

    const kick = (await server.gql(`mutation { createKick(input: { content: "hi" }) { author { avatar_url } } }`, {}, u.ada.token)).data.createKick;
    expect(kick.author.avatar_url).toBe(photo.url);
  });

  it("refuses a video, someone else's photo, or one on a kick", async () => {
    expect(codeOf(await mutate("ada", "setAvatar", "media_id: $id", { id: (await upload("ada", "VIDEO")).id }))).toBe("MEDIA_SET_NOT_ALLOWED");
    expect(codeOf(await mutate("ada", "setAvatar", "media_id: $id", { id: (await upload("bob")).id }))).toBe("MEDIA_NOT_FOUND");
    const used = await upload("ada");
    await server.gql(`mutation($m: [ID!]) { createKick(input: { media_ids: $m }) { id } }`, { m: [used.id] }, u.ada.token);
    expect(codeOf(await mutate("ada", "setAvatar", "media_id: $id", { id: used.id }))).toBe("MEDIA_SET_NOT_ALLOWED");
  });

  it("picks favourite clubs in order, within the limit, from real clubs; club search finds them", async () => {
    const sport = await prisma.sport.create({ data: { slug: "football", name: "Football" } });
    const [ars, che, eny] = await Promise.all(["Arsenal:ARS", "Chelsea:CHE", "Enyimba:ENY"].map((t) =>
      prisma.team.create({ data: { sport_id: sport.id, name: t.split(":")[0], short_code: t.split(":")[1] } })));

    const found = (await server.gql(`{ a: searchTeams(query: "ars") { name } b: searchTeams(query: "eny") { name } }`)).data;
    expect(found).toEqual({ a: [{ name: "Arsenal" }], b: [{ name: "Enyimba" }] });

    const p = (await mutate("ada", "setFavouriteTeams", "team_ids: $ids", { ids: [eny.id, ars.id] })).data.setFavouriteTeams;
    expect(p.favourite_teams.map((t: { name: string }) => t.name)).toEqual(["Enyimba", "Arsenal"]);
    expect(codeOf(await mutate("ada", "setFavouriteTeams", "team_ids: $ids", { ids: [eny.id, ars.id, che.id] }))).toBe("VALIDATION_FAILED");
    expect(codeOf(await mutate("ada", "setFavouriteTeams", "team_ids: $ids", { ids: ["00000000-0000-0000-0000-000000000000"] }))).toBe("VALIDATION_FAILED");
    expect((await mutate("ada", "setFavouriteTeams", "team_ids: $ids", { ids: [] })).data.setFavouriteTeams.favourite_teams).toEqual([]);
  });
});

describe("tabs", () => {
  it("Analysis and Media show only those posts; Kicks shows everything", async () => {
    const post = (content: string, mediaIds?: string[]) =>
      server.gql(`mutation($m: [ID!]) { createKick(input: { content: "${content}", media_ids: $m }) { id } }`, { m: mediaIds ?? null }, u.ada.token);
    await post("plain");
    await post("with photo", [(await upload("ada")).id]);
    const analysis = (await post("board")).data.createKick.id;
    await prisma.kick.update({ where: { id: analysis }, data: { type: "ANALYSIS" } });

    const tab = async (t: string) =>
      (await server.gql(`query($u: ID!) { userKicks(user_id: $u, tab: ${t}) { items { kick { content } } } }`, { u: u.ada.id })).data.userKicks.items.map((i: { kick: { content: string } }) => i.kick.content);
    expect(await tab("KICKS")).toEqual(["board", "with photo", "plain"]);
    expect(await tab("ANALYSIS")).toEqual(["board"]);
    expect(await tab("MEDIA")).toEqual(["with photo"]);
  });
});
