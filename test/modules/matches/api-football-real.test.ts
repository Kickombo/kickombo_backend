import { readFileSync } from "fs";
import path from "path";
import { expect, it } from "vitest";
import { ApiFootballMapper } from "@/modules/matches/infrastructure/apiFootball";

// A real API-Football reply (see test/fixtures/api-football/README.md)
const reply = JSON.parse(readFileSync(path.join(__dirname, "../../fixtures/api-football/real-npfl-fixture.json"), "utf8"));

it("translates a real recorded NPFL match", () => {
  expect(reply.errors).toEqual([]);
  const match = ApiFootballMapper.fixture(reply.response[0]);
  expect(match).toMatchObject({
    competition: { external_id: "399", name: "NPFL" },
    status: "COMPLETED",
    minute: null,
    home: { name: "Akwa United", short_code: "AKW" },
    away: { name: "Bendel Insurance" },
    home_score: 0,
    away_score: 2,
  });
  expect(match.events.map((e) => `${e.minute} ${e.type} ${e.player_name}`)).toEqual(["37 GOAL I. Osehenkhoe", "41 GOAL I. Seriki"]);
});
