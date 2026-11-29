import { Verification } from "./Account";

/** The parts of a profile the accounts feature owns; other features add theirs (follows, predictions) */
export interface ProfileView {
  id: string;
  username: string;
  display_name: string;
  avatar_url: string | null;
  cover_url: string | null;
  bio: string | null;
  location: string | null;
  website: string | null;
  verification: Verification | null;
  is_verified: boolean;
  is_premium: boolean;
  joined_at: string;
  favourite_team_ids: string[];
}

export interface ProfileEdit {
  display_name?: string | null;
  bio?: string | null;
  location?: string | null;
  website?: string | null;
}
