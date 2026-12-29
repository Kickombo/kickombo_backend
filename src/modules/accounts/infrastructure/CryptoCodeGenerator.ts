import { randomInt } from "crypto";
import { CodeGenerator } from "../ports";

export class CryptoCodeGenerator implements CodeGenerator {
  generate(): string {
    return randomInt(0, 1_000_000).toString().padStart(6, "0");
  }
}
