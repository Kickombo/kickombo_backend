import { AppError, ErrorCode } from "@/errors";

export interface NewAccountInput {
  email: string;
  username: string;
  password: string;
  display_name?: string;
}

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const USERNAME = /^[a-z0-9_]{3,30}$/;
const PASSWORD_MIN = 8;
const DISPLAY_NAME_MAX = 50;

/**
 * Normalises and checks registration input. Emails and usernames are stored
 * lower-case and trimmed, so "Ada@X.com" and "ada@x.com" are one account.
 */
export class AccountRules {
  static normaliseEmail(email: string): string {
    return email.trim().toLowerCase();
  }

  static normaliseUsername(username: string): string {
    return username.trim().toLowerCase();
  }

  static validatePassword(password: string): void {
    if (password.length < PASSWORD_MIN) throw new AppError(ErrorCode.USER_INVALID_PASSWORD, { params: { min: PASSWORD_MIN } });
  }

  static validate(input: NewAccountInput): Required<NewAccountInput> {
    const email = AccountRules.normaliseEmail(input.email);
    const username = AccountRules.normaliseUsername(input.username);
    const display_name = (input.display_name ?? "").trim() || username;

    if (!EMAIL.test(email)) throw new AppError(ErrorCode.USER_INVALID_EMAIL);
    if (!USERNAME.test(username)) throw new AppError(ErrorCode.USER_INVALID_USERNAME);
    AccountRules.validatePassword(input.password);
    if (display_name.length > DISPLAY_NAME_MAX) throw new AppError(ErrorCode.USER_INVALID_DISPLAY_NAME, { params: { max: DISPLAY_NAME_MAX } });

    return { email, username, password: input.password, display_name };
  }
}
