import { AppError, ErrorCode } from "@/errors";
import { Settings } from "@/shared/settings";
import { ProfileEdit, ProfileView } from "../domain";
import { ProfileImages, ProfileRepository, TeamCatalog } from "../ports";
import { ProfileSettings } from "./profileSettings";
import { EventBus } from "@/shared/events";

const DISPLAY_NAME_MAX = 50;
type Problem = { field: string; rule: string; max?: number };

// Empty text clears a field; null/undefined leaves it as it is
const clean = (value: string | null | undefined) => (value === undefined || value === null ? undefined : value.trim());

/** Edit your own profile: text fields, avatar and banner, favourite clubs (decisions R2-R4) */
export class EditProfile {
  constructor(
    private profiles: ProfileRepository,
    private images: ProfileImages,
    private teams: TeamCatalog,
    private settings: Settings,
    private events: EventBus
  ) {}

  async update(userId: string, input: ProfileEdit): Promise<ProfileView> {
    const edit = { display_name: clean(input.display_name), bio: clean(input.bio), location: clean(input.location), website: clean(input.website) };
    const [bioMax, locationMax] = await Promise.all([this.settings.get(ProfileSettings.bioMax), this.settings.get(ProfileSettings.locationMax)]);
    const problems: Problem[] = [];
    if (edit.display_name !== undefined && (!edit.display_name || [...edit.display_name].length > DISPLAY_NAME_MAX)) {
      problems.push({ field: "display_name", rule: "length", max: DISPLAY_NAME_MAX });
    }
    if (edit.bio && [...edit.bio].length > bioMax) problems.push({ field: "bio", rule: "max", max: bioMax });
    if (edit.location && [...edit.location].length > locationMax) problems.push({ field: "location", rule: "max", max: locationMax });
    if (edit.website && !EditProfile.isWebAddress(edit.website)) problems.push({ field: "website", rule: "url" });
    if (problems.length) throw new AppError(ErrorCode.VALIDATION_FAILED, { details: problems });

    await this.profiles.update(userId, edit);
    return (await this.profiles.byId(userId))!;
  }

  async setImage(userId: string, which: "avatar" | "cover", mediaId: string): Promise<ProfileView> {
    const url = await this.images.imageUrl(userId, mediaId);
    const field = which === "avatar" ? "avatar_url" : "cover_url";
    const previous = (await this.profiles.byId(userId))?.[field];
    await this.profiles.setImage(userId, field, url);
    // The old picture's file can go (the media clean-up decides when)
    if (previous && previous !== url) await this.events.publish("accounts.ProfileImageReplaced", { user_id: userId, previous_url: previous });
    return (await this.profiles.byId(userId))!;
  }

  async setFavouriteTeams(userId: string, teamIds: string[]): Promise<ProfileView> {
    const ids = [...new Set(teamIds)];
    const max = await this.settings.get(ProfileSettings.favouriteTeamsMax);
    if (ids.length > max) throw new AppError(ErrorCode.VALIDATION_FAILED, { details: [{ field: "team_ids", rule: "max", max }] });
    const known = new Set((await this.teams.byIds(ids)).map((t) => t.id));
    if (ids.some((id) => !known.has(id))) throw new AppError(ErrorCode.VALIDATION_FAILED, { details: [{ field: "team_ids", rule: "exists" }] });

    await this.profiles.setFavouriteTeams(userId, ids);
    return (await this.profiles.byId(userId))!;
  }

  private static isWebAddress(value: string): boolean {
    try {
      const url = new URL(value);
      return url.protocol === "https:" || url.protocol === "http:";
    } catch {
      return false;
    }
  }
}
