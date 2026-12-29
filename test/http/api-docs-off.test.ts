import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import { TestServer } from "../support/TestServer";

// Production by default: the docs stay off unless API_DOCS is "true". Set before the app reads its config
vi.hoisted(() => {
  process.env.API_DOCS = "false";
});

let server: TestServer;
beforeAll(async () => {
  server = await TestServer.start();
});
afterAll(() => server.close());

describe("API docs switched off (API_DOCS=false, the production default)", () => {
  it("serve no Swagger page or spec", async () => {
    await server.http().get("/api/docs/").expect(404);
    await server.http().get("/api/docs.json").expect(404);
  });

  it("refuse GraphQL schema browsing, but still answer queries", async () => {
    const browse = await server.gql(`{ __schema { queryType { name } } }`);
    expect(browse.errors?.[0]?.message).toMatch(/introspection/i);
    const query = await server.gql(`{ me { id } }`);
    expect(query).toMatchObject({ data: { me: null } });
  });
});
