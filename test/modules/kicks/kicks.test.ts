import { mkdtempSync, rmSync } from "fs";
import { tmpdir } from "os";
import path from "path";
import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";
import prisma from "@/prisma/client";
import { AuthClient } from "../../support/AuthClient";
import { DatabaseCleaner } from "../../support/DatabaseCleaner";
import { MailCatcher } from "../../support/MailCatcher";
import { SocialGraph } from "../../support/SocialGraph";
import { TestServer } from "../../support/TestServer";

const dir = mkdtempSync(path.join(tmpdir(), "kickombo-kicks-"));
let server: TestServer;
let auth: AuthClient;
let ada: string;
let bob: string;

const KICK = `id type deleted content hashtags match_id reply_to_id created_at
  author { id username display_name is_verified credibility_score }
  media { id kind url } counts { replies rekicks quotes reactions }
  reactions { like agree disagree hot_take } quoted_kick { id content }`;
const post = (input: object, token = ada) =>
  server.gql(`mutation($input: CreateKickInput!) { createKick(input: $input) { ${KICK} } }`, { input }, token);
const remove = (id: string, token = ada) => server.gql(`mutation($id: ID!) { deleteKick(id: $id) }`, { id }, token);
const thread = (id: string, first?: number, after?: string) =>
  server.gql(`query($id: ID!, $first: Int, $after: String) { thread(id: $id, first: $first, after: $after) {
    kick { ${KICK} } ancestors { id } replies { items { id deleted content } next_cursor } } }`, { id, first, after });
const codeOf = (result: Awaited<ReturnType<TestServer["gql"]>>) => result.errors?.[0]?.extensions.code;

const upload = async (kind: "IMAGE" | "VIDEO", token = ada) => {
  const [mime, extra] = kind === "IMAGE" ? ["image/png", {}] : ["video/mp4", { duration_ms: 5000 }];
  const ticket = (await server.http().post("/api/media/uploads").set("Authorization", `Bearer ${token}`)
    .send({ kind, mime_type: mime, size_bytes: 8, ...extra })).body.data;
  await server.http().put(new URL(ticket.upload.url).pathname).set("Content-Type", mime).send(Buffer.alloc(8));
  await server.http().post(`/api/media/${ticket.media.id}/confirm`).set("Authorization", `Bearer ${token}`);
  return ticket.media.id as string;
};

beforeAll(async () => {
  server = await TestServer.start({
    mailer: new MailCatcher(),
    mediaStorage: { kind: "local", baseDir: dir, apiBaseUrl: "http://localhost:5500", signingSecret: "s" },
  });
  auth = new AuthClient(server);
});
afterAll(async () => {
  await server.close();
  rmSync(dir, { recursive: true, force: true });
});
beforeEach(async () => {
  await DatabaseCleaner.clean();
  ada = (await auth.register()).body.data.access_token;
  bob = (await auth.register({ email: "bob@kickombo.test", username: "bob", display_name: "Bob" })).body.data.access_token;
});

describe("posting", () => {
  it("posts text with hashtags and shows the author", async () => {
    const { data } = await post({ content: "What a game #ARSCHE #Arsche #tactics" });
    expect(data.createKick).toMatchObject({
      type: "STANDARD", deleted: false, content: "What a game #ARSCHE #Arsche #tactics", hashtags: ["arsche", "tactics"],
      author: { username: "ada", display_name: "Ada", is_verified: false, credibility_score: 40 },
      counts: { replies: 0, rekicks: 0, quotes: 0, reactions: 0 }, reactions: { like: 0, agree: 0, disagree: 0, hot_take: 0 },
    });
    const tags = await prisma.hashtag.findMany({ orderBy: { tag: "asc" }, select: { tag: true, kick_count: true } });
    expect(tags).toEqual([{ tag: "arsche", kick_count: 1 }, { tag: "tactics", kick_count: 1 }]);
  });

  it("allows exactly the configured length, counting emoji as one character", async () => {
    // 🔥 is two UTF-16 units; the limit counts characters
    expect((await post({ content: "🔥".repeat(500) })).data?.createKick.content).toHaveLength(1000);
    expect(codeOf(await post({ content: "🔥".repeat(501) }))).toBe("KICK_TOO_LONG");
    expect(codeOf(await post({ content: "x".repeat(501) }))).toBe("KICK_TOO_LONG");
    expect(codeOf(await post({ content: "   " }))).toBe("KICK_EMPTY");
  });

  it("needs a signed-in user", async () => {
    expect(codeOf(await server.gql(`mutation { createKick(input: { content: "hi" }) { id } }`))).toBe("AUTH_TOKEN_MISSING");
  });

  it("attaches uploaded files in order, and refuses a mixed or reused set", async () => {
    const [a, b] = [await upload("IMAGE"), await upload("IMAGE")];
    const { data } = await post({ content: "", media_ids: [b, a] });
    expect(data.createKick.media.map((m: { id: string }) => m.id)).toEqual([b, a]);

    expect(codeOf(await post({ content: "again", media_ids: [a] }))).toBe("MEDIA_ALREADY_USED");
    expect(codeOf(await post({ media_ids: [await upload("IMAGE"), await upload("VIDEO")] }))).toBe("MEDIA_SET_NOT_ALLOWED");
    expect(codeOf(await post({ media_ids: [await upload("IMAGE", bob)] }))).toBe("MEDIA_NOT_FOUND");
  });

  it("tags an existing match only", async () => {
    expect(codeOf(await post({ content: "x", match_id: "00000000-0000-0000-0000-000000000000" }))).toBe("MATCH_NOT_FOUND");
    const match = await SocialGraph.match();
    expect((await post({ content: "live!", match_id: match.id })).data.createKick.match_id).toBe(match.id);
  });

  it("announces mentions of real users, not of the author or unknown names", async () => {
    const mentioned: string[] = [];
    const stop = server.events.subscribe("kicks.UserMentioned", (e) => void mentioned.push(e.payload.mentioned_user_id));
    await post({ content: "@bob @ada @nobody_here look" });
    stop();
    const bobId = (await prisma.user.findFirstOrThrow({ where: { username: "bob" } })).id;
    expect(mentioned).toEqual([bobId]);
  });
});

describe("replies, quotes and threads", () => {
  it("replies and quotes bump the original's counters and announce it", async () => {
    const root = (await post({ content: "root" })).data.createKick;
    const replied: string[] = [];
    const stop = server.events.subscribe("kicks.KickReplied", (e) => void replied.push(e.payload.parent_author_id));
    const reply = (await post({ content: "reply", reply_to_id: root.id }, bob)).data.createKick;
    const quote = (await post({ content: "quote", quoted_kick_id: root.id }, bob)).data.createKick;
    stop();

    expect(reply.reply_to_id).toBe(root.id);
    expect(quote.quoted_kick).toEqual({ id: root.id, content: "root" });
    expect(replied).toEqual([root.author.id]);
    expect((await thread(root.id)).data.thread.kick.counts).toMatchObject({ replies: 1, quotes: 1 });
  });

  it("keeps every count exact when many people reply, quote and use the same hashtags at once", async () => {
    const root = (await post({ content: "viral" })).data.createKick;
    const other = (await post({ content: "other" }, bob)).data.createKick;
    // Half reply to root quoting other, half reply to other quoting root: the shared rows in both orders
    const saves = Array.from({ length: 20 }, (_, i) => {
      const [parent, quoted] = i % 2 ? [root.id, other.id] : [other.id, root.id];
      return post({ content: `#ARSCHE #derby take ${i}`, reply_to_id: parent, quoted_kick_id: quoted }, i % 3 ? ada : bob);
    });
    const results = await Promise.all(saves);
    expect(results.filter((r) => r.errors)).toEqual([]);

    expect((await thread(root.id)).data.thread.kick.counts).toMatchObject({ replies: 10, quotes: 10 });
    expect((await thread(other.id)).data.thread.kick.counts).toMatchObject({ replies: 10, quotes: 10 });
    const tags = await prisma.hashtag.findMany({ orderBy: { tag: "asc" }, select: { tag: true, kick_count: true } });
    expect(tags).toEqual([{ tag: "arsche", kick_count: 20 }, { tag: "derby", kick_count: 20 }]);
    expect(await prisma.kickHashtag.count()).toBe(40);
  });

  it("shows ancestors oldest first and pages replies without gaps or repeats", async () => {
    const root = (await post({ content: "root" })).data.createKick;
    const mid = (await post({ content: "mid", reply_to_id: root.id }, bob)).data.createKick;
    const leaf = (await post({ content: "leaf", reply_to_id: mid.id })).data.createKick;
    expect((await thread(leaf.id)).data.thread.ancestors.map((k: { id: string }) => k.id)).toEqual([root.id, mid.id]);

    const ids: string[] = [];
    for (let i = 0; i < 5; i++) ids.push((await post({ content: `r${i}`, reply_to_id: root.id })).data.createKick.id);
    const seen: string[] = [];
    let after: string | undefined;
    do {
      const page = (await thread(root.id, 2, after)).data.thread.replies;
      seen.push(...page.items.map((k: { id: string }) => k.id));
      after = page.next_cursor ?? undefined;
    } while (after);
    expect(seen).toEqual([...ids.reverse(), mid.id]);
  });
});

describe("deleting", () => {
  it("only the author can delete; the kick stays in the thread as a placeholder", async () => {
    const image = await upload("IMAGE");
    const root = (await post({ content: "root #gone", media_ids: [image] })).data.createKick;
    const reply = (await post({ content: "reply", reply_to_id: root.id }, bob)).data.createKick;

    expect(codeOf(await remove(root.id, bob))).toBe("AUTH_FORBIDDEN");
    expect((await remove(root.id)).data.deleteKick).toBe(true);
    expect((await remove(root.id)).data.deleteKick).toBe(true); // again: no error

    const view = (await thread(reply.id)).data.thread;
    expect(view.ancestors).toEqual([{ id: root.id }]);
    const deleted = (await thread(root.id)).data.thread.kick;
    expect(deleted).toMatchObject({ deleted: true, author: null, content: null, hashtags: [], media: [] });
    expect(codeOf(await post({ content: "late", reply_to_id: root.id }))).toBe("KICK_NOT_FOUND");
  });

  it("counters stay equal to a full recount after posts, replies, quotes and deletes", async () => {
    const root = (await post({ content: "#a #b" })).data.createKick;
    await post({ content: "#a", reply_to_id: root.id }, bob);
    const q = (await post({ content: "#b", quoted_kick_id: root.id }, bob)).data.createKick;
    await remove(q.id, bob);

    const before = await SocialGraph.counters();
    await SocialGraph.recount();
    expect(before).toEqual(await SocialGraph.counters());
  });
});
