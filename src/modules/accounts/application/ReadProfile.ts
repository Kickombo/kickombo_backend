import { ProfileView } from "../domain";
import { ProfileRepository, ProfileVisibility } from "../ports";

/** A profile by @username; hidden when either person blocked the other (decision R5) */
export class ReadProfile {
  constructor(private profiles: ProfileRepository, private visibility: ProfileVisibility) {}

  async byUsername(username: string, viewerId?: string): Promise<ProfileView | null> {
    const profile = await this.profiles.byUsername(username.trim().toLowerCase().replace(/^@/, ""));
    if (!profile) return null;
    if (viewerId && viewerId !== profile.id && (await this.visibility.hidden(viewerId, profile.id))) return null;
    return profile;
  }
}
