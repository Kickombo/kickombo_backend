import { describe, expect, it, vi } from "vitest";
import { InMemoryEventBus } from "@/shared/events";

declare module "@/shared/events" {
  interface EventMap {
    "test.Happened": { id: string };
  }
}

describe("InMemoryEventBus", () => {
  it("delivers a published event to every subscriber", async () => {
    const bus = new InMemoryEventBus({ error: vi.fn() });
    const first = vi.fn();
    const second = vi.fn();
    bus.subscribe("test.Happened", first);
    bus.subscribe("test.Happened", second);

    await bus.publish("test.Happened", { id: "42" });

    expect(first).toHaveBeenCalledWith(expect.objectContaining({ name: "test.Happened", payload: { id: "42" } }));
    expect(second).toHaveBeenCalledOnce();
  });

  it("keeps going and logs when a handler fails", async () => {
    const log = { error: vi.fn() };
    const bus = new InMemoryEventBus(log);
    const healthy = vi.fn();
    bus.subscribe("test.Happened", () => {
      throw new Error("boom");
    });
    bus.subscribe("test.Happened", healthy);

    await expect(bus.publish("test.Happened", { id: "1" })).resolves.toBeUndefined();
    expect(healthy).toHaveBeenCalledOnce();
    expect(log.error).toHaveBeenCalledOnce();
  });

  it("stops delivering after unsubscribe", async () => {
    const bus = new InMemoryEventBus({ error: vi.fn() });
    const handler = vi.fn();
    const unsubscribe = bus.subscribe("test.Happened", handler);
    unsubscribe();

    await bus.publish("test.Happened", { id: "1" });
    expect(handler).not.toHaveBeenCalled();
  });
});
