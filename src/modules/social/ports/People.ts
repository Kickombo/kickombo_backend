/** Person cards; the accounts module provides them */
export interface People {
  summaries(ids: string[]): Promise<{ id: string }[]>;
}
