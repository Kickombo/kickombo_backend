import { ProfileEdit, ProfileView } from "../domain";

/** Reads and writes profiles and favourite clubs */
export interface ProfileRepository {
  byUsername(username: string): Promise<ProfileView | null>;
  byId(id: string): Promise<ProfileView | null>;
  update(userId: string, edit: ProfileEdit): Promise<void>;
  setImage(userId: string, field: "avatar_url" | "cover_url", url: string): Promise<void>;
  /** Which of these addresses are someone's avatar or banner now */
  imagesInUse(urls: string[]): Promise<Set<string>>;
  setFavouriteTeams(userId: string, teamIds: string[]): Promise<void>;
}
