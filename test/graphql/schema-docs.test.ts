import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { TestServer } from "../support/TestServer";

interface IntrospectedType {
  name: string;
  kind: string;
  description: string | null;
  fields: { name: string; description: string | null }[] | null;
}

let server: TestServer;
let types: IntrospectedType[];

beforeAll(async () => {
  server = await TestServer.start();
  const { data } = await server.gql(`{ __schema { types { name kind description fields { name description } } } }`);
  types = data.__schema.types.filter((type: IntrospectedType) => !type.name.startsWith("__") && type.kind !== "SCALAR");
});
afterAll(() => server.close());

const ROOTS = ["Query", "Mutation", "Subscription"];

describe("GraphQL schema docs (what the explorer at /api/graphql shows)", () => {
  it("describe every query, mutation and subscription", () => {
    const missing = types
      .filter((type) => ROOTS.includes(type.name))
      .flatMap((type) => type.fields!.filter((field) => !field.description).map((field) => `${type.name}.${field.name}`));
    expect(missing).toEqual([]);
  });

  it("describe every type, input and enum", () => {
    expect(types.filter((type) => !type.description).map((type) => type.name)).toEqual([]);
  });

  it("have no placeholder operations left from before the modules", () => {
    const names = types.filter((type) => ROOTS.includes(type.name)).flatMap((type) => type.fields!.map((field) => field.name));
    expect(names.filter((name) => ["hello", "users", "createUser", "updateUser"].includes(name))).toEqual([]);
  });
});
