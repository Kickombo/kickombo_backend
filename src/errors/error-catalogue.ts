import { ErrorCode } from "./ErrorCode";

// HTTP status for every error code. A missing code is a type error.
export const ERROR_STATUS: Record<ErrorCode, number> = {
  [ErrorCode.INTERNAL_ERROR]: 500,
  [ErrorCode.ROUTE_NOT_FOUND]: 404,
  [ErrorCode.INVALID_REQUEST_BODY]: 400,
  [ErrorCode.VALIDATION_FAILED]: 422,
  [ErrorCode.RESOURCE_NOT_FOUND]: 404,
  [ErrorCode.RESOURCE_ALREADY_EXISTS]: 409,
  [ErrorCode.RELATED_RESOURCE_MISSING]: 409,
  [ErrorCode.RATE_LIMITED]: 429,

  [ErrorCode.AUTH_INVALID_CREDENTIALS]: 401,
  [ErrorCode.AUTH_TOKEN_MISSING]: 401,
  [ErrorCode.AUTH_TOKEN_INVALID]: 401,
  [ErrorCode.AUTH_TOKEN_EXPIRED]: 401,
  [ErrorCode.AUTH_FORBIDDEN]: 403,
  [ErrorCode.AUTH_ADMIN_ONLY]: 403,
  [ErrorCode.AUTH_CODE_INVALID]: 400,
  [ErrorCode.AUTH_CODE_EXPIRED]: 400,

  [ErrorCode.USER_NOT_FOUND]: 404,
  [ErrorCode.USER_ALREADY_EXISTS]: 409,
  [ErrorCode.USER_INVALID_EMAIL]: 400,
  [ErrorCode.USER_INVALID_PHONE]: 400,
  [ErrorCode.USER_INVALID_PASSWORD]: 400,
  [ErrorCode.USER_INVALID_USERNAME]: 400,
  [ErrorCode.USER_INVALID_DISPLAY_NAME]: 400,

  [ErrorCode.MATCH_NOT_FOUND]: 404,
  [ErrorCode.MATCH_SCORE_MISSING]: 409,

  [ErrorCode.PREDICTION_LOCKED]: 409,
  [ErrorCode.PREDICTION_ALREADY_MADE]: 409,
};
