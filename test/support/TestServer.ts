import { Express } from "express";
import { AddressInfo } from "net";
import { Server } from "http";
import request from "supertest";
import startServer, { ServerOverrides } from "@/app";
import prisma from "@/prisma/client";
import { EventBus } from "@/shared/events";
import type { MatchesModule } from "@/modules/matches";
import type { PredictionsModule } from "@/modules/predictions";
import { UnlimitedThrottle } from "@/shared/ratelimit";
import type { ApiDocs } from "@/shared/apidocs";

/** The real app, wired exactly as in production, without listening on a port */
export class TestServer {
  private constructor(
    readonly app: Express,
    readonly events: EventBus,
    readonly matches: MatchesModule,
    readonly predictions: PredictionsModule,
    readonly apiDocs: ApiDocs,
    private httpServer: Server,
    private stop: () => Promise<void>
  ) {}

  static async start(overrides: ServerOverrides = {}): Promise<TestServer> {
    // Limits are off unless a test is about them (it passes its own throttle)
    const { app, apolloServer, events, matches, predictions, apiDocs, httpServer } = await startServer({ throttle: new UnlimitedThrottle(), ...overrides });
    return new TestServer(app, events, matches, predictions, apiDocs, httpServer, () => apolloServer.stop());
  }

  /** Listens on a free port, for WebSocket tests; returns the GraphQL WebSocket URL */
  async listen(): Promise<string> {
    await new Promise<void>((resolve) => this.httpServer.listen(0, resolve));
    return `ws://localhost:${(this.httpServer.address() as AddressInfo).port}/api/graphql`;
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
    if (this.httpServer.listening) await new Promise((resolve) => this.httpServer.close(resolve));
    await prisma.$disconnect();
  }
}
