import { readFileSync } from "fs";
import path from "path";
import type { Fetch } from "@/modules/matches/infrastructure/apiFootball";

const sample = (name: string) => JSON.parse(readFileSync(path.join(__dirname, "../fixtures/api-football", `${name}.json`), "utf8"));
const empty = { errors: [], results: 0, response: [] };

/** Answers API-Football requests from the sample files and remembers what was asked */
export class FakeApiFootball {
  readonly requests: { url: URL; key: string }[] = [];
  routes: Record<string, string> = {};

  fetch: Fetch = async (url, init) => {
    const parsed = new URL(url);
    this.requests.push({ url: parsed, key: init.headers["x-apisports-key"] });
    const route = `${parsed.pathname}?${[...parsed.searchParams.keys()].sort().join("&")}`;
    const name = this.routes[route];
    return { ok: true, status: 200, json: async () => (name ? sample(name) : empty) };
  };
}
