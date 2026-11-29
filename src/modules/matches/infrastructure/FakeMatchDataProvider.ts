import { ProviderFixture } from "../domain";
import { MatchDataProvider } from "../ports";

/** An in-memory provider for tests: set fixtures, change them, and the sync sees it */
export class FakeMatchDataProvider implements MatchDataProvider {
  private store = new Map<string, ProviderFixture>();
  readonly calls: string[] = [];

  set(fixture: ProviderFixture): void {
    this.store.set(fixture.external_id, structuredClone(fixture));
  }

  async fixtures(competitionIds: string[], from: Date, to: Date): Promise<ProviderFixture[]> {
    this.calls.push("fixtures");
    return this.all().filter((f) => competitionIds.includes(f.competition.external_id) && f.start_time >= from && f.start_time <= to);
  }

  async live(competitionIds: string[]): Promise<ProviderFixture[]> {
    this.calls.push("live");
    return this.all().filter((f) => competitionIds.includes(f.competition.external_id) && f.status === "LIVE");
  }

  async byIds(externalIds: string[]): Promise<ProviderFixture[]> {
    this.calls.push("byIds");
    return this.all().filter((f) => externalIds.includes(f.external_id));
  }

  private all(): ProviderFixture[] {
    return [...this.store.values()].map((f) => structuredClone(f));
  }
}
