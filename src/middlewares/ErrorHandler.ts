import { NextFunction, Request, Response } from "express";
import { AppError, ErrorCode, ErrorNormalizer } from "@/errors";
import { ApiResponse } from "@/http";
import { t } from "@/messages";
import { log } from "@/services/logger";

const notFound = (req: Request, _res: Response, next: NextFunction) => {
  next(new AppError(ErrorCode.ROUTE_NOT_FOUND, { params: { path: req.originalUrl } }));
};

// Express recognises an error handler by its four parameters
const errorHandler = (error: unknown, req: Request, res: Response, _next: NextFunction) => {
  const appError = ErrorNormalizer.normalize(error);

  if (appError.isUnexpected) {
    log.error({ err: appError.cause ?? appError }, t("log.REQUEST_FAILED", { method: req.method, path: req.originalUrl }));
  }

  ApiResponse.error(req, res, appError);
};

export { notFound, errorHandler };
