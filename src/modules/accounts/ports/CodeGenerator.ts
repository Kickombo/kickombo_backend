export interface CodeGenerator {
  /** A fresh 6-digit code */
  generate(): string;
}
