import { createClient } from "graphql-ws";
import WebSocket from "ws";
import { afterAll, beforeAll, beforeEach, expect, it, vi } from "vitest";
import prisma from "@/prisma/client";
import { AuthClient } from "../support/AuthClient";
import { DatabaseCleaner } from "../support/DatabaseCleaner";
import { MailCatcher } from "../support/MailCatcher";
import { TestServer } from "../support/TestServer";

// Two app instances sharing the database and the Postgres event bus stand in for two
// processes or servers (backend plan 0012, finding 8). Set before the app reads its config.
vi.hoisted(() => {
  process.env.EVENT_BUS = "postgres";
});

const mail = [new MailCatcher(), new MailCatcher()];
let servers: TestServer[];

const until = async (check: () => boolean | Promise<boolean>, ms = 5000) => {
  const end = Date.now() + ms;
  while (!(await check()) && Date.now() < end) await new Promise((r) => setTimeout(r, 25));
};
const settle = () => new Promise((r) => setTimeout(r, 400)); // time for a stray second run to show up

beforeAll(async () => {
  servers = [await TestServer.start({ mailer: mail[0] }), await TestServer.start({ mailer: mail[1] })];
});
afterAll(async () => {
  for (const server of servers) await server.close();
});
beforeEach(async () => {
  await DatabaseCleaner.clean();
  mail.forEach((m) => m.clear());
});

it("sends one verification email for a sign-up, whichever process takes the request", async () => {
  await new AuthClient(servers[0]).register({ email: "ada@kickombo.test", username: "ada" });
  await until(() => mail[0].sent.length + mail[1].sent.length > 0);
  await settle();

  expect(mail[0].sent.length + mail[1].sent.length).toBe(1);
  expect(await prisma.verificationCode.count()).toBe(1);
});

it("stores a notification once and pushes it live from the other process", async () => {
  const [ada, bob] = await Promise.all(["ada", "bob"].map(async (name) =>
    (await new AuthClient(servers[0]).register({ email: `${name}@kickombo.test`, username: name })).body.data));
  // Ada is connected to the second process; Bob's follow is handled by the first
  const received: string[] = [];
  const client = createClient({ url: await servers[1].listen(), webSocketImpl: WebSocket, connectionParams: { authorization: `Bearer ${ada.access_token}` }, lazy: false });
  client.subscribe({ query: `subscription { notificationAdded { type actor { username } } }` }, {
    next: (r) => void received.push(`${(r.data as any).notificationAdded.type} from ${(r.data as any).notificationAdded.actor.username}`),
    error: () => undefined, complete: () => undefined,
  });
  await new Promise((r) => setTimeout(r, 300)); // let the subscription register

  await servers[0].gql(`mutation($id: ID!) { follow(user_id: $id) }`, { id: ada.user.id }, bob.access_token);
  await until(() => received.length > 0);
  await settle();

  expect(received).toEqual(["FOLLOW from bob"]);
  expect(await prisma.notification.count()).toBe(1);
  await client.dispose();
});
