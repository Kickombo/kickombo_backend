/**
 * Collects lookups made in the same tick and answers them with one batched
 * call, so a list of 20 kicks asks for their predictions once, not 20 times.
 * Nothing is cached after the batch.
 */
export class BatchLoader<K, V> {
  private queue: { key: K; resolve: (value: V | null) => void; reject: (error: unknown) => void }[] = [];

  constructor(private batch: (keys: K[]) => Promise<Map<K, V>>) {}

  load(key: K): Promise<V | null> {
    return new Promise((resolve, reject) => {
      this.queue.push({ key, resolve, reject });
      if (this.queue.length === 1) queueMicrotask(() => void this.flush());
    });
  }

  private async flush(): Promise<void> {
    const pending = this.queue;
    this.queue = [];
    try {
      const results = await this.batch([...new Set(pending.map((p) => p.key))]);
      pending.forEach((p) => p.resolve(results.get(p.key) ?? null));
    } catch (error) {
      pending.forEach((p) => p.reject(error));
    }
  }
}
