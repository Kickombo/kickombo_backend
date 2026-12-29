import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";
import { AuthClient } from "../../support/AuthClient";
import { DatabaseCleaner } from "../../support/DatabaseCleaner";
import { MailCatcher } from "../../support/MailCatcher";
import { SocialGraph } from "../../support/SocialGraph";
import { TestServer } from "../../support/TestServer";

let server: TestServer;
let auth: AuthClient;
let ada: string;
let bob: string;
let kickId: string;

const STATE = `counts { reactions rekicks } reactions { like agree disagree hot_take } viewer { reaction rekicked }`;
const act = (mutation: string, extra = "", token = bob) =>
  server.gql(`mutation($id: ID!) { ${mutation}(kick_id: $id${extra}) { ${STATE} } }`, { id: kickId }, token);
const react = (type: string, token = bob) => act("react", `, type: ${type}`, token);
const codeOf = (r: Awaited<ReturnType<TestServer["gql"]>>) => r.errors?.[0]?.extensions.code;

beforeAll(async () => {
  server = await TestServer.start({ mailer: new MailCatcher() });
  auth = new AuthClient(server);
});
afterAll(() => server.close());
beforeEach(async () => {
  await DatabaseCleaner.clean();
  ada = (await auth.register()).body.data.access_token;
  bob = (await auth.register({ email: "bob@kickombo.test", username: "bob" })).body.data.access_token;
  kickId = (await server.gql(`mutation { createKick(input: { content: "hot take" }) { id } }`, {}, ada)).data.createKick.id;
});

describe("reactions", () => {
  it("one reaction per person: add, repeat, change, remove", async () => {
    expect((await react("AGREE")).data.react).toEqual({
      counts: { reactions: 1, rekicks: 0 }, reactions: { like: 0, agree: 1, disagree: 0, hot_take: 0 }, viewer: { reaction: "AGREE", rekicked: false },
    });
    expect((await react("AGREE")).data.react.counts.reactions).toBe(1);
    const changed = (await react("HOT_TAKE")).data.react;
    expect(changed.counts.reactions).toBe(1);
    expect(changed.reactions).toEqual({ like: 0, agree: 0, disagree: 0, hot_take: 1 });

    const removed = (await act("unreact")).data.unreact;
    expect(removed).toMatchObject({ counts: { reactions: 0 }, viewer: { reaction: null } });
    expect((await act("unreact")).data.unreact.counts.reactions).toBe(0);
  });

  it("counts each person once, by type", async () => {
    await react("AGREE");
    await react("DISAGREE", ada);
    const view = (await react("AGREE", ada)).data.react;
    expect(view.counts.reactions).toBe(2);
    expect(view.reactions).toMatchObject({ agree: 2, disagree: 0 });
  });

  it("stays right when the same person taps many times at once", async () => {
    await Promise.all(["AGREE", "LIKE", "AGREE", "HOT_TAKE", "LIKE"].map((t) => react(t)));
    const view = (await server.gql(`query($id: ID!) { kick(id: $id) { ${STATE} } }`, { id: kickId }, bob)).data.kick;
    expect(view.counts.reactions).toBe(1);
    expect(Object.values(view.reactions).reduce((a, b) => (a as number) + (b as number), 0)).toBe(1);
  });

  it("tells the author once, on the first reaction only", async () => {
    const seen: string[] = [];
    const stop = server.events.subscribe("kicks.KickReacted", (e) => void seen.push(e.payload.type));
    await react("AGREE");
    await react("AGREE");
    await react("LIKE");
    stop();
    expect(seen).toEqual(["AGREE"]);
  });
});

describe("rekicks", () => {
  it("rekick is idempotent and undo brings the count back", async () => {
    await Promise.all([act("rekick"), act("rekick"), act("rekick")]);
    const view = (await act("rekick")).data.rekick;
    expect(view).toMatchObject({ counts: { rekicks: 1 }, viewer: { rekicked: true } });
    expect((await act("undoRekick")).data.undoRekick).toMatchObject({ counts: { rekicks: 0 }, viewer: { rekicked: false } });
    expect((await act("undoRekick")).data.undoRekick.counts.rekicks).toBe(0);
  });
});

describe("rules", () => {
  it("needs a signed-in user, and a kick that exists and isn't deleted", async () => {
    expect(codeOf(await server.gql(`mutation($id: ID!) { rekick(kick_id: $id) { id } }`, { id: kickId }))).toBe("AUTH_TOKEN_MISSING");
    await react("AGREE");
    await server.gql(`mutation($id: ID!) { deleteKick(id: $id) }`, { id: kickId }, ada);
    expect(codeOf(await react("LIKE"))).toBe("KICK_NOT_FOUND");
    expect(codeOf(await act("rekick"))).toBe("KICK_NOT_FOUND");
    expect((await act("unreact")).errors).toBeUndefined(); // undoing still works
  });

  it("signed-out readers get no viewer state", async () => {
    expect((await server.gql(`query($id: ID!) { kick(id: $id) { viewer { rekicked } } }`, { id: kickId })).data.kick.viewer).toBeNull();
  });

  it("counters equal a full recount after a burst of everything", async () => {
    await Promise.all([react("AGREE"), react("LIKE", ada), act("rekick"), act("rekick", "", ada)]);
    await act("unreact");
    const before = await SocialGraph.counters();
    await SocialGraph.recount();
    expect(before).toEqual(await SocialGraph.counters());
  });
});
