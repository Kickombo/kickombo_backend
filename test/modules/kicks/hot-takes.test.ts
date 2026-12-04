import { afterAll, beforeAll, beforeEach, expect, it } from "vitest";
import { FixedSettings } from "@/shared/settings";
import { AuthClient } from "../../support/AuthClient";
import { DatabaseCleaner } from "../../support/DatabaseCleaner";
import { MailCatcher } from "../../support/MailCatcher";
import { TestServer } from "../../support/TestServer";

let server: TestServer;
let auth: AuthClient;
const tokens: Record<string, string> = {};
let kickId: string;

// Small thresholds so a handful of people can move a kick: levels at 2, 3, 4 hot takes; at least 50 % of reactions
const settings = new FixedSettings({
  "kicks.hot_take.level_1": 2, "kicks.hot_take.level_2": 3, "kicks.hot_take.level_3": 4, "kicks.hot_take.min_share_percent": 50,
});
const react = (who: string, type: string) =>
  server.gql(`mutation($id: ID!) { react(kick_id: $id, type: ${type}) { heat reactions { hot_take } } }`, { id: kickId }, tokens[who]);
const heat = async () => (await server.gql(`query($id: ID!) { kick(id: $id) { heat } }`, { id: kickId })).data.kick.heat;

beforeAll(async () => {
  server = await TestServer.start({ mailer: new MailCatcher(), settings });
  auth = new AuthClient(server);
});
afterAll(() => server.close());
beforeEach(async () => {
  await DatabaseCleaner.clean();
  for (const name of ["ada", "bob", "cyd", "dee", "eve", "fay", "gus"]) {
    tokens[name] = (await auth.register({ email: `${name}@kickombo.test`, username: name })).body.data.access_token;
  }
  kickId = (await server.gql(`mutation { createKick(input: { content: "The false nine is back" }) { id } }`, {}, tokens.ada)).data.createKick.id;
});

it("the community turns a kick into a hot take, and it grows stronger", async () => {
  const rises: number[] = [];
  const stop = server.events.subscribe("kicks.KickHeatRose", (e) => void rises.push(e.payload.level));

  expect((await react("bob", "HOT_TAKE")).data.react.heat).toBe(0);
  expect((await react("cyd", "HOT_TAKE")).data.react.heat).toBe(1);
  expect((await react("dee", "HOT_TAKE")).data.react.heat).toBe(2);
  expect((await react("eve", "HOT_TAKE")).data.react.heat).toBe(3);
  stop();
  expect(rises).toEqual([1, 2, 3]);
});

it("a kick that's mostly liked doesn't count as a hot take", async () => {
  await react("bob", "HOT_TAKE");
  await react("cyd", "HOT_TAKE");
  expect(await heat()).toBe(1);
  for (const who of ["dee", "eve", "fay"]) await react(who, "LIKE"); // 2 of 5 = 40 %, under 50 %
  expect(await heat()).toBe(0);
});

it("cools down when people take their hot takes back", async () => {
  await react("bob", "HOT_TAKE");
  await react("cyd", "HOT_TAKE");
  await server.gql(`mutation($id: ID!) { unreact(kick_id: $id) { id } }`, { id: kickId }, tokens.cyd);
  expect(await heat()).toBe(0);
});

it("the author can't hot-take their own kick, but can react otherwise", async () => {
  expect((await react("ada", "HOT_TAKE")).errors?.[0].extensions.code).toBe("KICK_OWN_HOT_TAKE");
  expect((await react("ada", "AGREE")).errors).toBeUndefined();
});
