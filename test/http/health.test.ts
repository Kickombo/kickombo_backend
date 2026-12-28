import { afterAll, beforeAll, describe, expect, it } from "vitest";
import express from "express";
import request from "supertest";
import { HealthRoute } from "@/http/health";
import { errorHandler } from "@/middlewares";
import { TestServer } from "../support/TestServer";

let server: TestServer;
beforeAll(async () => {
  server = await TestServer.start();
});
afterAll(() => server.close());

describe("GET /api/health", () => {
  it("is 200 with no sign-in when the database answers", async () => {
    const res = await server.http().get("/api/health").expect(200);
    expect(res.body).toMatchObject({ success: true, code: "HEALTH_OK", data: { database: "up" } });
  });

  it("is 503 SERVICE_UNAVAILABLE when the database doesn't", async () => {
    const app = express();
    app.use("/api/health", HealthRoute.router({ ping: async () => { throw new Error("connection refused"); } }));
    app.use(errorHandler);
    const res = await request(app).get("/api/health").expect(503);
    expect(res.body).toMatchObject({ success: false, code: "SERVICE_UNAVAILABLE" });
  });
});
