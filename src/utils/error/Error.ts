import { ErrorCode } from "@/interfaces";

export const getErrorCode = (errorMessage: string) => {
  return ErrorCode[errorMessage.split(" ")[0]] ?? null;
};
