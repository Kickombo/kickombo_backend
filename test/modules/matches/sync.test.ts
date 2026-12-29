import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it } from "vitest";
import prisma from "@/prisma/client";
import { FakeMatchDataProvider } from "@/modules/matches/infrastructure";
import { AuthClient } from "../../support/AuthClient";
import { DatabaseCleaner } from "../../support/DatabaseCleaner";
import { fixture } from "../../support/Fixtures";
import { MailCatcher } from "../../support/MailCatcher";
import { TestServer } from "../../support/TestServer";

let server: TestServer;
let provider: FakeMatchDataProvider;
let seen: string[];
let stop: (() => void)[];

const listen = () => {
  seen = [];
  stop = (["matches.MatchUpdated", "matches.MatchEventAdded", "matches.MatchCompleted"] as const).map((name) =>
    server.events.subscribe(name, (e) => void seen.push(name.split(".")[1]))
  );
};
const goal = (minute: number, player: string) => ({
  external_id: `af:event:${minute}`, type: "GOAL" as const, minute, team_external_id: "af:team:ARS:home", player_name: player, detail: null,
});

beforeAll(async () => {
  provider = new FakeMatchDataProvider();
  server = await TestServer.start({ mailer: new MailCatcher(), matchProvider: { kind: "custom", provider } });
});
afterAll(() => server.close());
afterEach(() => stop.forEach((unsubscribe) => unsubscribe()));
beforeEach(async () => {
  await DatabaseCleaner.clean();
  provider = new FakeMatchDataProvider();
  // The server holds the provider it started with; swap its contents instead
  Object.assign((server.matches.sync as unknown as { provider: FakeMatchDataProvider }), { provider });
  listen();
});

describe("match sync", () => {
  it("stores fixtures once and announces only real changes", async () => {
    provider.set(fixture("ARS", 24 * 60));
    provider.set(fixture("OTHER", 24 * 60, { competition: { external_id: "999", name: "Not synced" } }));
    expect(await server.matches.sync.fixtures()).toEqual({ fetched: 1, changed: 1, new_events: 0 });
    expect(await server.matches.sync.fixtures()).toEqual({ fetched: 1, changed: 0, new_events: 0 });
    expect(seen).toEqual(["MatchUpdated"]);
    expect(await prisma.match.count()).toBe(1);
    expect(await prisma.team.count()).toBe(2);
  });

  it("doesn't call the provider for live data when nothing is in play", async () => {
    provider.set(fixture("ARS", 24 * 60));
    await server.matches.sync.fixtures();
    await server.matches.sync.live();
    expect(provider.calls).toEqual(["fixtures"]);
  });

  it("follows a match from kick-off to full time: score, minute, events, finish", async () => {
    provider.set(fixture("ARS", 5));
    await server.matches.sync.fixtures(); // kicks off within the window: now worth a live poll
    seen = [];

    provider.set(fixture("ARS", -1, { status: "LIVE", minute: 23, home_score: 1, away_score: 0, events: [goal(23, "Saka")] }));
    await server.matches.sync.live();
    await server.matches.sync.live(); // nothing new the second time
    expect(seen, JSON.stringify(seen)).toEqual(["MatchUpdated", "MatchEventAdded"]);

    provider.set(fixture("ARS", -95, { status: "COMPLETED", home_score: 2, away_score: 0, events: [goal(23, "Saka"), goal(58, "Ødegaard")] }));
    seen = [];
    await server.matches.sync.live(); // no longer live at the provider: fetched by id to finish it
    expect(seen).toEqual(["MatchUpdated", "MatchEventAdded", "MatchCompleted"]);

    const match = await prisma.match.findUniqueOrThrow({ where: { external_id: "af:ARS" }, include: { events: true } });
    expect(match).toMatchObject({ status: "COMPLETED", minute: null, home_score: 2, away_score: 0 });
    expect(match.events.map((e) => e.player_name).sort()).toEqual(["Saka", "Ødegaard"]);
    expect(provider.calls).toContain("byIds");
  });
});

describe("admin trigger", () => {
  it("runs a sync for admins only", async () => {
    const auth = new AuthClient(server);
    const data = (await auth.register()).body.data;
    const call = () => server.http().post("/api/admin/matches/sync").set("Authorization", `Bearer ${data.access_token}`);
    expect((await call()).status).toBe(403);

    await prisma.user.update({ where: { id: data.user.id }, data: { role: "ADMIN" } });
    provider.set(fixture("ARS", 60));
    const response = await call();
    expect(response.status).toBe(200);
    expect(response.body.data.fixtures).toEqual({ fetched: 1, changed: 1, new_events: 0 });
  });
});
