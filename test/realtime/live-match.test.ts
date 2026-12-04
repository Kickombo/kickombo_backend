import { Client, createClient } from "graphql-ws";
import WebSocket from "ws";
import { afterAll, beforeAll, beforeEach, expect, it } from "vitest";
import prisma from "@/prisma/client";
import { FakeMatchDataProvider } from "@/modules/matches/infrastructure";
import { AuthClient } from "../support/AuthClient";
import { DatabaseCleaner } from "../support/DatabaseCleaner";
import { fixture } from "../support/Fixtures";
import { MailCatcher } from "../support/MailCatcher";
import { TestServer } from "../support/TestServer";

let server: TestServer;
let provider: FakeMatchDataProvider;
let wsUrl: string;
let token: string;
let client: Client;

// Collects what a subscription pushes, so the test can wait for it
const subscribe = <T>(query: string) => {
  const received: T[] = [];
  const ready = new Promise<void>((resolve) => {
    client.subscribe({ query }, { next: (r) => void received.push(r.data as T), error: () => undefined, complete: () => undefined });
    setTimeout(resolve, 300); // let the subscription register on the server
  });
  return { received, ready };
};
const until = async (check: () => boolean, ms = 5000) => {
  const end = Date.now() + ms;
  while (!check() && Date.now() < end) await new Promise((r) => setTimeout(r, 25));
};

beforeAll(async () => {
  provider = new FakeMatchDataProvider();
  server = await TestServer.start({ mailer: new MailCatcher(), matchProvider: { kind: "custom", provider } });
  wsUrl = await server.listen();
});
afterAll(() => server.close());
beforeEach(async () => {
  await DatabaseCleaner.clean();
  token = (await new AuthClient(server).register()).body.data.access_token;
  client = createClient({ url: wsUrl, webSocketImpl: WebSocket, connectionParams: { authorization: `Bearer ${token}` }, lazy: false });
});

it("pushes score, minute and new goals to the app within seconds of the provider, without polling", async () => {
  provider.set(fixture("ARS", 5));
  await server.matches.sync.fixtures();
  const matchId = (await prisma.match.findUniqueOrThrow({ where: { external_id: "af:ARS" } })).id;

  const updates = subscribe<{ matchUpdated: { minute: number; home_score: number; status: string } }>(
    `subscription { matchUpdated(match_id: "${matchId}") { status minute home_score away_score } }`
  );
  const goals = subscribe<{ matchEventAdded: { minute: number; player_name: string } }>(
    `subscription { matchEventAdded(match_id: "${matchId}") { minute player_name type } }`
  );
  await Promise.all([updates.ready, goals.ready]);

  provider.set(fixture("ARS", -1, {
    status: "LIVE", minute: 23, home_score: 1, away_score: 0,
    events: [{ external_id: "af:event:23", type: "GOAL", minute: 23, team_external_id: "af:team:ARS:home", player_name: "Saka", detail: null }],
  }));
  const started = Date.now();
  await server.matches.sync.live();
  await until(() => updates.received.length > 0 && goals.received.length > 0);

  expect(updates.received[0].matchUpdated).toMatchObject({ status: "LIVE", minute: 23, home_score: 1 });
  expect(goals.received[0].matchEventAdded).toMatchObject({ minute: 23, player_name: "Saka" });
  expect(Date.now() - started).toBeLessThan(3000);
  await client.dispose();
});

it("pushes new kicks on a match to its live thread", async () => {
  provider.set(fixture("CHE", -10, { status: "LIVE", minute: 10, home_score: 0, away_score: 0 }));
  await server.matches.sync.fixtures();
  const matchId = (await prisma.match.findUniqueOrThrow({ where: { external_id: "af:CHE" } })).id;

  const thread = subscribe<{ liveThreadKick: { content: string; author: { username: string } } }>(
    `subscription { liveThreadKick(match_id: "${matchId}") { content author { username } } }`
  );
  await thread.ready;
  await server.gql(`mutation($m: ID!) { createKick(input: { content: "What a press!", match_id: $m }) { id } }`, { m: matchId }, token);
  await server.gql(`mutation { createKick(input: { content: "Not about this match" }) { id } }`, {}, token);
  await until(() => thread.received.length > 0);
  await new Promise((r) => setTimeout(r, 200)); // anything else would have arrived by now

  expect(thread.received.map((r) => r.liveThreadKick.content)).toEqual(["What a press!"]);
  expect(thread.received[0].liveThreadKick.author.username).toBe("ada");
  await client.dispose();
});
