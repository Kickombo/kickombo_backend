import { intSetting } from "@/shared/settings";

/** Profile limits an admin can change without a deploy (decision R3) */
export const ProfileSettings = {
  bioMax: intSetting("profiles.bio_max_length", 160, "Most characters in a bio", { min: 0, max: 2000 }),
  locationMax: intSetting("profiles.location_max_length", 30, "Most characters in a location", { min: 0, max: 200 }),
  favouriteTeamsMax: intSetting("profiles.favourite_teams_max", 3, "Most favourite clubs a person can pick", { min: 0, max: 20 }),
};

export const PROFILE_SETTINGS = Object.values(ProfileSettings);
