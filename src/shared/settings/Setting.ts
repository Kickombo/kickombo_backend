/**
 * One changeable value: its key, a default that applies until someone changes
 * it, and a check that rejects bad values (which then fall back to the default).
 */
export interface Setting<T> {
  key: string;
  description: string;
  default: T;
  parse(value: unknown): T | undefined;
}

interface IntRange {
  min?: number;
  max?: number;
}

export const intSetting = (key: string, defaultValue: number, description: string, range: IntRange = {}): Setting<number> => ({
  key,
  description,
  default: defaultValue,
  parse: (value) =>
    typeof value === "number" &&
    Number.isInteger(value) &&
    value >= (range.min ?? Number.MIN_SAFE_INTEGER) &&
    value <= (range.max ?? Number.MAX_SAFE_INTEGER)
      ? value
      : undefined,
});

export const stringSetting = (key: string, defaultValue: string, description: string, valid: (value: string) => boolean = () => true): Setting<string> => ({
  key,
  description,
  default: defaultValue,
  parse: (value) => (typeof value === "string" && value.length > 0 && valid(value) ? value : undefined),
});

export const stringListSetting = (key: string, defaultValue: string[], description: string): Setting<string[]> => ({
  key,
  description,
  default: defaultValue,
  parse: (value) =>
    Array.isArray(value) && value.length > 0 && value.every((item) => typeof item === "string" && item.length > 0)
      ? (value as string[])
      : undefined,
});
