import { ProviderEvent, ProviderFixture } from "../domain";
import { MatchDataProvider } from "../ports";

const MINUTE = 60_000;
const COMPETITION = { external_id: "demo", name: "Kickombo Demo League", short_name: "DEMO", country: null };

// Goals and cards that happen as the demo clock passes their minute
const SCRIPT: [number, ProviderEvent["type"], "home" | "away", string][] = [
  [12, "YELLOW_CARD", "away", "Okafor"],
  [23, "GOAL", "home", "Adeyemi"],
  [41, "PENALTY_GOAL", "away", "Bello"],
  [58, "GOAL", "home", "Eze"],
  [77, "RED_CARD", "away", "Musa"],
];

/**
 * Development without an API key: one match that kicked off when the server
 * started and plays out in real time, so live scores, events and the live
 * thread can be seen working. Never used in production.
 */
export class DemoMatchDataProvider implements MatchDataProvider {
  constructor(private kickoff: Date = new Date(), private now: () => number = Date.now) {}

  // The demo match is offered whatever competitions are configured
  async fixtures(): Promise<ProviderFixture[]> {
    return [this.fixture()];
  }

  async live(): Promise<ProviderFixture[]> {
    const fixture = this.fixture();
    return fixture.status === "LIVE" ? [fixture] : [];
  }

  async byIds(externalIds: string[]): Promise<ProviderFixture[]> {
    return externalIds.includes("demo:match:1") ? [this.fixture()] : [];
  }

  private fixture(): ProviderFixture {
    const played = Math.floor((this.now() - this.kickoff.getTime()) / MINUTE) + 1;
    const minute = Math.min(Math.max(played, 1), 90);
    const status = played > 95 ? "COMPLETED" : played >= 1 ? "LIVE" : "UPCOMING";
    const events = SCRIPT.filter(([at]) => at <= minute).map(([at, type, side, player]) => ({
      external_id: `demo:event:${at}`,
      type,
      minute: at,
      team_external_id: `demo:team:${side}`,
      player_name: player,
      detail: type === "PENALTY_GOAL" ? "pen" : null,
    }));
    const goals = (side: "home" | "away") => events.filter((e) => e.team_external_id === `demo:team:${side}` && e.type.endsWith("GOAL")).length;

    return {
      external_id: "demo:match:1",
      competition: COMPETITION,
      round: "Demo day",
      home: { external_id: "demo:team:home", name: "Lagos Lions", short_code: "LAG" },
      away: { external_id: "demo:team:away", name: "Abuja Eagles", short_code: "ABJ" },
      start_time: this.kickoff,
      status,
      minute: status === "LIVE" ? minute : null,
      home_score: goals("home"),
      away_score: goals("away"),
      events,
    };
  }
}
