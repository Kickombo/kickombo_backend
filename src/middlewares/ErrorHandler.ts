import { Prisma } from "@/prisma/generated/client";
import { getErrorCode } from "@/utils/error";
import { prismaErrorMessages } from "@/utils/prisma/errorCodes";
import { env } from "@/config";

const notFound = (
  req: { originalUrl: any },
  res: { status: (arg0: number) => void },
  next: (arg0: Error) => void
) => {
  const error = new Error(`Not Found - ${req.originalUrl}`);
  res.status(404);
  next(error);
};

const errorHandler = (
  error: { message: any; stack: any; code: any },
  req: any,
  res: {
    statusCode: number;
    status: (arg0: any) => void;
    json: (arg0: {
      message: any;
      stack: any;
      error: boolean;
      code?: string;
    }) => void;
  },
  next: any
) => {
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;
  res.status(statusCode);

  let errorMessage = error.message;

  // Check for specific Prisma error message and extract readable part

  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    if (error.code && error.code in prismaErrorMessages) {
      errorMessage =
        prismaErrorMessages[error.code as keyof typeof prismaErrorMessages];
    }
    // Handle known Prisma errors
    res.json({
      error: true,
      message: `${errorMessage}`,
      stack: env.NODE_ENV === "production" ? null : error.stack,
    });
  } else if (error instanceof Prisma.PrismaClientUnknownRequestError) {
    // Handle unknown Prisma errors
    res.json({
      error: true,
      message: `Prisma unknown request error: ${errorMessage}`,
      stack: env.NODE_ENV === "production" ? null : error.stack,
    });
  } else if (error instanceof Error) {
    // Handle generic errors
    res.json({
      error: true,
      message: errorMessage,
      code: getErrorCode(errorMessage),
      stack: env.NODE_ENV === "production" ? null : error.stack,
    });
  } else {
    // Handle unknown errors
    res.json({
      error: true,
      message: "An unexpected error occurred.",
      stack: env.NODE_ENV === "production" ? null : error,
    });
  }
};

export { notFound, errorHandler };
