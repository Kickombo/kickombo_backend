import { afterAll, beforeAll, describe, expect, it } from "vitest";
import SwaggerParser from "@apidevtools/swagger-parser";
import { OpenAPIV3 } from "openapi-types";
import { TestServer } from "../support/TestServer";

interface RouteLayer {
  route?: { path: string; methods: Record<string, boolean> };
  handle?: { stack?: RouteLayer[] };
}

let server: TestServer;
let spec: OpenAPIV3.Document;

beforeAll(async () => {
  server = await TestServer.start();
  spec = (await server.http().get("/api/docs.json").expect(200)).body;
});
afterAll(() => server.close());

/** "post /api/auth/login" for every route a router serves, in OpenAPI's `{id}` form */
const served = (prefix: string, stack: RouteLayer[]): string[] =>
  stack.flatMap(({ route }) =>
    route
      ? Object.keys(route.methods).map((method) => `${method} ${prefix}${route.path === "/" ? "" : route.path}`.replace(/:(\w+)/g, "{$1}"))
      : []
  );

const documented = (): string[] =>
  Object.entries(spec.paths).flatMap(([path, item]) =>
    Object.keys(item ?? {}).filter((key) => ["get", "post", "put", "patch", "delete"].includes(key)).map((method) => `${method} ${path}`)
  );

describe("REST API docs", () => {
  it("document every REST route the app serves, and nothing it doesn't", () => {
    const routes = server.apiDocs.mounts.flatMap(({ prefix, api }) => served(prefix, api.router.stack as RouteLayer[]));
    expect(routes.length).toBeGreaterThan(20);
    expect(documented().sort()).toEqual(routes.sort());
  });

  it("serve no REST routes outside the documented routers", () => {
    const routers = new Set(server.apiDocs.mounts.map(({ api }) => api.router as unknown));
    const appStack = (server.app as unknown as { router: { stack: RouteLayer[] } }).router.stack;
    const undocumented = appStack.filter((layer) => layer.handle?.stack && !routers.has(layer.handle) && served("", layer.handle.stack).length);
    expect(undocumented).toEqual([]);
  });

  it("are a valid OpenAPI document", async () => {
    await expect(SwaggerParser.validate(structuredClone(spec) as never)).resolves.toBeTruthy();
  });

  it("serve the Swagger page", async () => {
    const page = await server.http().get("/api/docs/").expect(200);
    expect(page.text).toContain("swagger-ui");
  });
});
