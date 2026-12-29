import { CreateKickInput } from "@/modules/kicks";

/** Posting and removing ANALYSIS kicks; the kicks module provides it */
export interface AnalysisKicks {
  postAnalysis(authorId: string, input: CreateKickInput): Promise<string>;
  remove(authorId: string, kickId: string): Promise<void>;
  views(ids: string[], viewerId?: string): Promise<{ id: string }[]>;
}

/** Clubs and sports; the matches module provides it */
export interface TeamCatalog {
  byIds(ids: string[]): Promise<{ id: string; primary_color: string | null }[]>;
}

export interface SportCatalog {
  idBySlug(slug: string): Promise<string | null>;
}
