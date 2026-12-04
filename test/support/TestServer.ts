import { Express } from "express";
import request from "supertest";
import startServer, { ServerOverrides } from "@/app";
import prisma from "@/prisma/client";
import { EventBus } from "@/shared/events";

/** The real app, wired exactly as in production, without listening on a port */
export class TestServer {
  private constructor(readonly app: Express, readonly events: EventBus, private stop: () => Promise<void>) {}

  static async start(overrides: ServerOverrides = {}): Promise<TestServer> {
    const { app, apolloServer, events } = await startServer(overrides);
    return new TestServer(app, events, () => apolloServer.stop());
  }

  http() {
    return request(this.app);
  }

  /** A GraphQL call, as the app makes it; returns { data, errors } */
  async gql(query: string, variables: Record<string, unknown> = {}, token?: string) {
    const call = this.http().post("/api/graphql").send({ query, variables });
    if (token) call.set("Authorization", `Bearer ${token}`);
    return (await call).body as { data?: any; errors?: { message: string; extensions: { code: string } }[] };
  }

  async close(): Promise<void> {
    await this.stop();
    await prisma.$disconnect();
  }
}
