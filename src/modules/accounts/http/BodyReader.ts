import { AppError, ErrorCode } from "@/errors";

/** Reads typed fields from a JSON body, collecting every problem into one VALIDATION_FAILED */
export class BodyReader {
  private problems: { field: string; rule: "required" | "string" }[] = [];

  constructor(private body: unknown) {}

  string(field: string): string {
    const value = this.value(field);
    if (value === undefined || value === null || value === "") {
      this.problems.push({ field, rule: "required" });
      return "";
    }
    if (typeof value !== "string") {
      this.problems.push({ field, rule: "string" });
      return "";
    }
    return value;
  }

  optionalString(field: string): string | undefined {
    const value = this.value(field);
    if (value === undefined || value === null) return undefined;
    if (typeof value !== "string") this.problems.push({ field, rule: "string" });
    return typeof value === "string" ? value : undefined;
  }

  /** Throws when any field read so far was missing or of the wrong type */
  check(): void {
    if (this.problems.length) throw new AppError(ErrorCode.VALIDATION_FAILED, { details: this.problems });
  }

  private value(field: string): unknown {
    return typeof this.body === "object" && this.body !== null ? (this.body as Record<string, unknown>)[field] : undefined;
  }
}
