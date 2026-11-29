import { AppError, ErrorCode } from "@/errors";
import { CodePurpose } from "../domain";
import { Clock, CodeGenerator, CodeRepository, PasswordHasher } from "../ports";
import { Settings } from "@/shared/settings";
import { AccountSettings } from "./accountSettings";

/**
 * Issues and checks one-time codes. Codes are stored hashed, expire, die after
 * a few wrong guesses, can't be re-issued too often, and a new code voids the old ones.
 */
export class OneTimeCodes {
  constructor(
    private codes: CodeRepository,
    private generator: CodeGenerator,
    private hasher: PasswordHasher,
    private clock: Clock,
    private settings: Settings
  ) {}

  /** A new code to send; RATE_LIMITED when the last one is too recent */
  async issue(userId: string, purpose: CodePurpose): Promise<string> {
    const now = this.clock.now();
    const last = await this.codes.lastIssuedAt(userId, purpose);
    const resendSeconds = await this.settings.get(AccountSettings.codeResendSeconds);
    if (last && now.getTime() - last.getTime() < resendSeconds * 1000) {
      throw new AppError(ErrorCode.RATE_LIMITED);
    }

    const code = this.generator.generate();
    await this.codes.voidAll(userId, purpose);
    await this.codes.create({
      user_id: userId,
      purpose,
      code_hash: await this.hasher.hash(code),
      expires_at: new Date(now.getTime() + (await this.ttlMinutes()) * 60_000),
    });
    return code;
  }

  /** Uses up a correct code; AUTH_CODE_EXPIRED when there is none, AUTH_CODE_INVALID when wrong */
  async consume(userId: string, purpose: CodePurpose, code: string): Promise<void> {
    const stored = await this.codes.findActive(userId, purpose, this.clock.now());
    if (!stored) throw new AppError(ErrorCode.AUTH_CODE_EXPIRED);

    if (!(await this.hasher.verify(code, stored.code_hash))) {
      const attempts = await this.codes.recordFailedAttempt(stored.id);
      if (attempts >= (await this.settings.get(AccountSettings.codeMaxAttempts))) await this.codes.markUsed(stored.id);
      throw new AppError(ErrorCode.AUTH_CODE_INVALID);
    }
    await this.codes.markUsed(stored.id);
  }

  ttlMinutes(): Promise<number> {
    return this.settings.get(AccountSettings.codeTtlMinutes);
  }
}
