import { Express } from "express";
import request from "supertest";
import startServer, { ServerOverrides } from "@/app";
import prisma from "@/prisma/client";

/** The real app, wired exactly as in production, without listening on a port */
export class TestServer {
  private constructor(readonly app: Express, private stop: () => Promise<void>) {}

  static async start(overrides: ServerOverrides = {}): Promise<TestServer> {
    const { app, apolloServer } = await startServer(overrides);
    return new TestServer(app, () => apolloServer.stop());
  }

  http() {
    return request(this.app);
  }

  async close(): Promise<void> {
    await this.stop();
    await prisma.$disconnect();
  }
}
