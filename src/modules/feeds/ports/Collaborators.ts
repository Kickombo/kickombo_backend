/** Kicks rendered for clients; the kicks module provides it */
export interface KickRenderer<K> {
  views(ids: string[], viewerId?: string): Promise<K[]>;
}

/** Person cards; the accounts module provides it */
export interface People<P> {
  summaries(ids: string[]): Promise<P[]>;
}
