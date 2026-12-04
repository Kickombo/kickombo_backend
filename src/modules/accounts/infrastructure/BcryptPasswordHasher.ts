import { PasswordHasher } from "../ports";
import { HashWorkerPool } from "./HashWorkerPool";

/** bcrypt, computed on worker threads so a sign-in rush doesn't freeze other requests (backend plan 0012) */
export class BcryptPasswordHasher implements PasswordHasher {
  constructor(
    private cost: number = 12,
    private pool: HashWorkerPool = new HashWorkerPool()
  ) {}

  async hash(password: string): Promise<string> {
    return (await this.pool.run({ op: "hash", password, cost: this.cost })) as string;
  }

  async verify(password: string, hash: string): Promise<boolean> {
    return (await this.pool.run({ op: "verify", password, hash })) as boolean;
  }
}
