import bcrypt from "bcryptjs";
import { PasswordHasher } from "../ports";

export class BcryptPasswordHasher implements PasswordHasher {
  constructor(private cost: number = 12) {}

  hash(password: string): Promise<string> {
    return bcrypt.hash(password, this.cost);
  }

  verify(password: string, hash: string): Promise<boolean> {
    return bcrypt.compare(password, hash);
  }
}
