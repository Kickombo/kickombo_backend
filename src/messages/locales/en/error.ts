import { ErrorCode } from "@/errors/ErrorCode";

// One message per error code; a missing code is a type error
export const error: Record<ErrorCode, string> = {
  [ErrorCode.INTERNAL_ERROR]: "Something went wrong on our side. Please try again.",
  [ErrorCode.ROUTE_NOT_FOUND]: "There is nothing at {path}.",
  [ErrorCode.INVALID_REQUEST_BODY]: "The request body is not valid JSON.",
  [ErrorCode.VALIDATION_FAILED]: "Some fields are missing or invalid.",
  [ErrorCode.RESOURCE_NOT_FOUND]: "We couldn't find what you were looking for.",
  [ErrorCode.RESOURCE_ALREADY_EXISTS]: "That already exists.",
  [ErrorCode.RELATED_RESOURCE_MISSING]: "Something this depends on doesn't exist.",
  [ErrorCode.RATE_LIMITED]: "Too many requests. Slow down and try again shortly.",

  [ErrorCode.AUTH_INVALID_CREDENTIALS]: "Invalid email or password.",
  [ErrorCode.AUTH_TOKEN_MISSING]: "Please sign in to continue.",
  [ErrorCode.AUTH_TOKEN_INVALID]: "Your session is not valid. Please sign in again.",
  [ErrorCode.AUTH_TOKEN_EXPIRED]: "Your session has expired. Please sign in again.",
  [ErrorCode.AUTH_FORBIDDEN]: "You don't have permission to do that.",
  [ErrorCode.AUTH_ADMIN_ONLY]: "Only admins can do that.",
  [ErrorCode.AUTH_CODE_INVALID]: "That code is not valid.",
  [ErrorCode.AUTH_CODE_EXPIRED]: "That code has expired. Request a new one.",

  [ErrorCode.USER_NOT_FOUND]: "User not found.",
  [ErrorCode.USER_ALREADY_EXISTS]: "An account with this email or username already exists.",
  [ErrorCode.USER_INVALID_EMAIL]: "Enter a valid email address.",
  [ErrorCode.USER_INVALID_PHONE]: "Enter a valid phone number.",
  [ErrorCode.USER_INVALID_PASSWORD]: "Use a password of at least {min} characters.",
  [ErrorCode.USER_INVALID_USERNAME]: "Usernames are 3 to 30 letters, numbers or underscores.",
  [ErrorCode.USER_INVALID_DISPLAY_NAME]: "Display names can be at most {max} characters.",

  [ErrorCode.MATCH_NOT_FOUND]: "Match not found.",
  [ErrorCode.MATCH_SCORE_MISSING]: "This match has no final score yet.",

  [ErrorCode.PREDICTION_LOCKED]: "Predictions for this match closed at kick-off.",
  [ErrorCode.PREDICTION_ALREADY_MADE]: "You've already predicted this match.",
};
