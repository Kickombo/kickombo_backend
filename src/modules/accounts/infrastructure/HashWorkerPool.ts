import { availableParallelism } from "node:os";
import { Worker } from "node:worker_threads";
import { t } from "@/messages";

type Job = { op: "hash"; password: string; cost: number } | { op: "verify"; password: string; hash: string };
type Slot = { worker: Worker; busy: number };
type Pending = { slot: Slot; resolve: (value: string | boolean) => void; reject: (error: Error) => void };

// Each worker runs bcryptjs synchronously: a whole thread is given to one password at a time
const WORKER_CODE = `
const { parentPort, workerData } = require("node:worker_threads");
const bcrypt = require(workerData.bcrypt);
parentPort.on("message", ({ id, job }) => {
  try {
    const value = job.op === "hash" ? bcrypt.hashSync(job.password, job.cost) : bcrypt.compareSync(job.password, job.hash);
    parentPort.postMessage({ id, value });
  } catch (error) {
    parentPort.postMessage({ id, error: String(error && error.message || error) });
  }
});`;

/**
 * Password hashing on worker threads (backend plan 0012): bcrypt at the production cost takes
 * hundreds of milliseconds of CPU, and on the main thread it froze every other request during a
 * sign-in rush. Threads are started on first use and don't keep the process alive.
 */
export class HashWorkerPool {
  private workers: Slot[] = [];
  private pending = new Map<number, Pending>();
  private nextId = 1;

  constructor(private size = HashWorkerPool.defaultSize()) {}

  static defaultSize(): number {
    const set = Number(process.env.PASSWORD_HASH_THREADS);
    return set > 0 ? set : Math.max(1, Math.min(4, availableParallelism() - 1));
  }

  run(job: Job): Promise<string | boolean> {
    const slot = this.leastBusy();
    const id = this.nextId++;
    slot.busy++;
    return new Promise<string | boolean>((resolve, reject) => {
      this.pending.set(id, { slot, resolve, reject });
      slot.worker.postMessage({ id, job });
    }).finally(() => slot.busy--);
  }

  private leastBusy() {
    if (this.workers.length < this.size) return this.spawn();
    return this.workers.reduce((a, b) => (b.busy < a.busy ? b : a));
  }

  private spawn() {
    const worker = new Worker(WORKER_CODE, { eval: true, workerData: { bcrypt: require.resolve("bcryptjs") } });
    worker.unref();
    const slot: Slot = { worker, busy: 0 };
    worker.on("message", ({ id, value, error }: { id: number; value?: string | boolean; error?: string }) => {
      const waiting = this.pending.get(id);
      this.pending.delete(id);
      if (error !== undefined) waiting?.reject(new Error(error));
      else waiting?.resolve(value!);
    });
    // A crashed worker is replaced on the next job; its jobs fail rather than hang
    worker.on("error", (error) => this.retire(slot, error));
    worker.on("exit", (code) => code !== 0 && this.retire(slot, new Error(t("log.HASH_WORKER_EXITED", { code }))));
    this.workers.push(slot);
    return slot;
  }

  /** Drops a crashed worker and fails only the jobs it held */
  private retire(slot: Slot, error: Error) {
    this.workers = this.workers.filter((w) => w !== slot);
    for (const [id, waiting] of this.pending) {
      if (waiting.slot !== slot) continue;
      this.pending.delete(id);
      waiting.reject(error);
    }
  }
}
