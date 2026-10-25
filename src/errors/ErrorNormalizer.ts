import { JsonWebTokenError, TokenExpiredError } from "jsonwebtoken";
import { Prisma } from "@/prisma/generated/client";
import { AppError } from "./AppError";
import { ErrorCode } from "./ErrorCode";

// Prisma error codes we can explain to a client; anything else is internal
const PRISMA_CODES: Record<string, ErrorCode> = {
  P2000: ErrorCode.VALIDATION_FAILED, // value too long
  P2002: ErrorCode.RESOURCE_ALREADY_EXISTS, // unique constraint
  P2003: ErrorCode.RELATED_RESOURCE_MISSING, // foreign key
  P2025: ErrorCode.RESOURCE_NOT_FOUND, // record not found
};

/**
 * Turns anything thrown (AppError, Prisma, JWT, body-parser, unknown)
 * into an AppError, so every response is built from a code.
 */
export class ErrorNormalizer {
  static normalize(error: unknown): AppError {
    if (error instanceof AppError) return error;

    if (error instanceof TokenExpiredError) {
      return new AppError(ErrorCode.AUTH_TOKEN_EXPIRED, { cause: error });
    }
    if (error instanceof JsonWebTokenError) {
      return new AppError(ErrorCode.AUTH_TOKEN_INVALID, { cause: error });
    }

    if (error instanceof Prisma.PrismaClientKnownRequestError && error.code in PRISMA_CODES) {
      return new AppError(PRISMA_CODES[error.code], { cause: error });
    }

    if (ErrorNormalizer.isMalformedJson(error)) {
      return new AppError(ErrorCode.INVALID_REQUEST_BODY, { cause: error });
    }

    return new AppError(ErrorCode.INTERNAL_ERROR, { cause: error });
  }

  // express.json() rejects unparsable bodies with a SyntaxError carrying status 400
  private static isMalformedJson(error: unknown): boolean {
    return error instanceof SyntaxError && (error as SyntaxError & { status?: number }).status === 400;
  }
}
