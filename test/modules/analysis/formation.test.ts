import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";
import prisma from "@/prisma/client";
import { FixedSettings } from "@/shared/settings";
import { AuthClient } from "../../support/AuthClient";
import { DatabaseCleaner } from "../../support/DatabaseCleaner";
import { MailCatcher } from "../../support/MailCatcher";
import { TestServer } from "../../support/TestServer";

type Slot = { index: number; role: string; x: number; y: number; label?: string | null; shirt_number?: number | null };

let server: TestServer;
let token: string;
let userId: string;
let arsenal: string;
const codeOf = (r: Awaited<ReturnType<TestServer["gql"]>>) => r.errors?.[0]?.extensions.code;

const BOARD = `board { kind schema_version formation caption team_color team { name } slots { index role x y label shirt_number } }`;
const presets = async (): Promise<{ formation: string; slots: Slot[] }[]> =>
  (await server.gql(`{ formationPresets { formation slots { index role x y } } }`)).data.formationPresets;
const post = (board: Record<string, unknown>, content: string | null = null, as = token) =>
  server.gql(
    `mutation($c: String, $b: FormationInput!) { postFormation(content: $c, board: $b) { id type content ${BOARD} } }`,
    { c: content, b: board },
    as
  );
const fourThreeThree = async () => (await presets()).find((p) => p.formation === "4-3-3")!.slots;

beforeAll(async () => {
  server = await TestServer.start({
    mailer: new MailCatcher(),
    settings: new FixedSettings({ "analysis.formations": ["4-3-3", "4-4-2", "4-4-3", "433"], "analysis.player_label_max_length": 8 }),
  });
});
afterAll(() => server.close());
beforeEach(async () => {
  await DatabaseCleaner.clean();
  const data = (await new AuthClient(server).register({ email: "ada@kickombo.test", username: "ada", display_name: "Ada" })).body.data;
  [token, userId] = [data.access_token, data.user.id];
  const sport = await prisma.sport.create({ data: { slug: "football", name: "Football" } });
  arsenal = (await prisma.team.create({ data: { sport_id: sport.id, name: "Arsenal", short_code: "ARS", primary_color: "#C8102E" } })).id;
});

describe("presets", () => {
  it("lists the shapes from settings, skipping ones that don't add up, each with 11 starting positions", async () => {
    const list = await presets();
    expect(list.map((p) => p.formation)).toEqual(["4-3-3", "4-4-2"]); // "4-4-3" is 11 outfield, "433" isn't a shape
    for (const { slots } of list) {
      expect(slots).toHaveLength(11);
      expect(slots[0]).toMatchObject({ index: 0, role: "GK" });
      expect(slots.every((s) => s.x >= 0 && s.x <= 1 && s.y >= 0 && s.y <= 1)).toBe(true);
    }
    expect((await fourThreeThree()).map((s) => s.role).join()).toBe("GK,LB,CB,CB,RB,CM,CM,CM,LW,ST,RW");
  });
});

describe("posting", () => {
  it("posts the board as an ANALYSIS kick: labels, club colour from the club, caption, text optional", async () => {
    const slots = (await fourThreeThree()).map((s, i) => ({ ...s, shirt_number: i + 1, label: i === 0 ? " Raya " : null }));
    slots[2] = { ...slots[2]!, x: 0.45 }; // dragged forward: the shape keeps its name
    const kick = (await post({ formation: "4-3-3", slots: [...slots].reverse(), team_id: arsenal, caption: "In possession · 2-3-5" })).data.postFormation;

    expect(kick).toMatchObject({ type: "ANALYSIS", content: "" });
    expect(kick.board).toMatchObject({
      kind: "FORMATION", schema_version: 1, formation: "4-3-3", caption: "In possession · 2-3-5",
      team_color: "#C8102E", team: { name: "Arsenal" },
    });
    expect(kick.board.slots.map((s: Slot) => s.index)).toEqual([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]); // stored in order
    expect(kick.board.slots[0]).toMatchObject({ label: "Raya", shirt_number: 1 });
    expect(kick.board.slots[2].x).toBe(0.45);

    const tab = (await server.gql(`query($u: ID!) { userKicks(user_id: $u, tab: ANALYSIS) { items { kick { content ${BOARD} } } } }`, { u: userId })).data.userKicks.items;
    expect(tab).toHaveLength(1);
    expect(tab[0].kick.board.formation).toBe("4-3-3");
  });

  it("without a club the dots stay default; other kicks have no board", async () => {
    const kick = (await post({ formation: "4-4-2", slots: (await presets())[1]!.slots }, "Plain 4-4-2 #NPFL")).data.postFormation;
    expect(kick.board).toMatchObject({ team: null, team_color: null, caption: null });
    const plain = (await server.gql(`mutation { createKick(input: { content: "hi" }) { ${BOARD} } }`, {}, token)).data.createKick;
    expect(plain.board).toBeNull();
  });

  it("refuses an invalid board with every problem listed, and posts nothing", async () => {
    const slots = await fourThreeThree();
    const bad = slots.map((s) => ({ ...s }));
    bad[1] = { ...bad[1]!, role: "GK" };
    bad[2] = { ...bad[2]!, x: 1.2 };
    bad[3] = { ...bad[3]!, shirt_number: 7, label: "Much too long" };
    bad[4] = { ...bad[4]!, shirt_number: 7 };
    bad[5] = { ...bad[5]!, shirt_number: 100 };
    const r = await post({ formation: "4-3-3", slots: bad, caption: "x".repeat(41), team_id: "00000000-0000-0000-0000-000000000000" });
    expect(codeOf(r)).toBe("VALIDATION_FAILED");
    expect(r.errors![0].extensions.details).toEqual([
      { field: "caption", rule: "max", max: 40 },
      { field: "slots", rule: "one_keeper" },
      { field: "slots[2].x", rule: "range" },
      { field: "slots[3].label", rule: "max", max: 8 },
      { field: "slots[4].shirt_number", rule: "unique" },
      { field: "slots[5].shirt_number", rule: "range" },
      { field: "team_id", rule: "exists" },
    ]);

    const shape = await post({ formation: "4-4-3", slots: slots.slice(0, 10) });
    expect(shape.errors![0].extensions.details).toEqual([{ field: "formation", rule: "allowed" }, { field: "slots", rule: "count", count: 11 }]);
    const repeated = await post({ formation: "4-3-3", slots: slots.map((s) => ({ ...s, index: s.index === 10 ? 9 : s.index })) });
    expect(repeated.errors![0].extensions.details).toEqual([{ field: "slots", rule: "indexes" }]);

    expect(await prisma.kick.count()).toBe(0);
    expect(await prisma.analysisBoard.count()).toBe(0);
  });

  it("needs a signed-in fan and a real match", async () => {
    const slots = await fourThreeThree();
    expect(codeOf(await server.gql(`mutation($b: FormationInput!) { postFormation(board: $b) { id } }`, { b: { formation: "4-3-3", slots } }))).toBe("AUTH_TOKEN_MISSING");
    const r = await server.gql(`mutation($b: FormationInput!) { postFormation(match_id: "00000000-0000-0000-0000-000000000000", board: $b) { id } }`, { b: { formation: "4-3-3", slots } }, token);
    expect(codeOf(r)).toBe("MATCH_NOT_FOUND");
    expect(await prisma.analysisBoard.count()).toBe(0);
  });
});
