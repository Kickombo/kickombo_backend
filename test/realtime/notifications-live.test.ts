import { createClient } from "graphql-ws";
import WebSocket from "ws";
import { afterAll, beforeAll, beforeEach, expect, it } from "vitest";
import { AuthClient } from "../support/AuthClient";
import { DatabaseCleaner } from "../support/DatabaseCleaner";
import { MailCatcher } from "../support/MailCatcher";
import { TestServer } from "../support/TestServer";

let server: TestServer;
let wsUrl: string;
const u: Record<string, { id: string; token: string }> = {};

const until = async (check: () => boolean, ms = 5000) => {
  const end = Date.now() + ms;
  while (!check() && Date.now() < end) await new Promise((r) => setTimeout(r, 25));
};

beforeAll(async () => {
  server = await TestServer.start({ mailer: new MailCatcher() });
  wsUrl = await server.listen();
});
afterAll(() => server.close());
beforeEach(async () => {
  await DatabaseCleaner.clean();
  for (const name of ["ada", "bob"]) {
    const data = (await new AuthClient(server).register({ email: `${name}@kickombo.test`, username: name, display_name: name.toUpperCase() })).body.data;
    u[name] = { id: data.user.id, token: data.access_token };
  }
});

it("pushes a new notification to its recipient only, as it happens", async () => {
  const received: Record<string, { type: string; actor: { username: string } }[]> = { ada: [], bob: [] };
  const clients = ["ada", "bob"].map((name) => {
    const client = createClient({ url: wsUrl, webSocketImpl: WebSocket, connectionParams: { authorization: `Bearer ${u[name]!.token}` }, lazy: false });
    client.subscribe(
      { query: `subscription { notificationAdded { type actor { username } } }` },
      { next: (r) => void received[name]!.push((r.data as { notificationAdded: { type: string; actor: { username: string } } }).notificationAdded), error: () => undefined, complete: () => undefined }
    );
    return client;
  });
  await new Promise((r) => setTimeout(r, 300)); // let the subscriptions register

  await server.gql(`mutation($id: ID!) { follow(user_id: $id) }`, { id: u.ada!.id }, u.bob!.token);
  await until(() => received.ada!.length > 0);

  expect(received.ada).toEqual([{ type: "FOLLOW", actor: { username: "bob" } }]);
  expect(received.bob).toEqual([]);
  await Promise.all(clients.map((c) => c.dispose()));
});
