import { afterAll, beforeAll, describe, expect, it, vi } from "vitest";
import { EventBusFactory, EventBusHandle } from "@/shared/events";

declare module "@/shared/events" {
  interface EventMap {
    "test.CrossedOver": { n: number };
  }
}

// Two separate connections stand in for two processes: the API and the match worker
let api: EventBusHandle;
let worker: EventBusHandle;

const waitFor = async (check: () => boolean) => {
  for (let i = 0; i < 100 && !check(); i++) await new Promise((r) => setTimeout(r, 20));
};

beforeAll(async () => {
  const url = process.env.DATABASE_URL!;
  api = await EventBusFactory.create("postgres", url, { error: vi.fn() });
  worker = await EventBusFactory.create("postgres", url, { error: vi.fn() });
});
afterAll(async () => {
  await api.close();
  await worker.close();
});

describe("PostgresEventBus", () => {
  it("delivers an event published in one process to handlers in another, and in its own", async () => {
    const inApi: number[] = [];
    const inWorker: number[] = [];
    const stopApi = api.bus.subscribe("test.CrossedOver", (e) => void inApi.push(e.payload.n));
    const stopWorker = worker.bus.subscribe("test.CrossedOver", (e) => void inWorker.push(e.payload.n));

    await worker.bus.publish("test.CrossedOver", { n: 7 });
    await waitFor(() => inApi.length > 0 && inWorker.length > 0);
    stopApi();
    stopWorker();

    expect(inApi).toEqual([7]);
    expect(inWorker).toEqual([7]);
  });

  it("runs once-only work in exactly one process per event, each piece of work separately", async () => {
    const runs: string[] = [];
    const stops = [
      api.bus.handleOnce("test.CrossedOver", "test.email", (e) => void runs.push(`email ${e.payload.n}`)),
      worker.bus.handleOnce("test.CrossedOver", "test.email", (e) => void runs.push(`email ${e.payload.n}`)),
      api.bus.handleOnce("test.CrossedOver", "test.record", (e) => void runs.push(`record ${e.payload.n}`)),
      worker.bus.handleOnce("test.CrossedOver", "test.record", (e) => void runs.push(`record ${e.payload.n}`)),
    ];
    await Promise.all([api.bus.publish("test.CrossedOver", { n: 1 }), worker.bus.publish("test.CrossedOver", { n: 2 })]);
    await waitFor(() => runs.length >= 4);
    await new Promise((r) => setTimeout(r, 200)); // time for a second run to show up
    stops.forEach((stop) => stop());

    expect(runs.sort()).toEqual(["email 1", "email 2", "record 1", "record 2"]);
  });

  it("stops delivering after unsubscribe", async () => {
    const seen: number[] = [];
    const stop = api.bus.subscribe("test.CrossedOver", (e) => void seen.push(e.payload.n));
    stop();
    await worker.bus.publish("test.CrossedOver", { n: 1 });
    await new Promise((r) => setTimeout(r, 200));
    expect(seen).toEqual([]);
  });
});
