import { stringSetting } from "@/shared/settings";

const validZone = (tz: string) => {
  try {
    new Intl.DateTimeFormat("en-US", { timeZone: tz });
    return true;
  } catch {
    return false;
  }
};

export const ViewSettings = {
  timeZone: stringSetting("views.time_zone", "Africa/Lagos", "Time zone whose day a view is counted once in", validZone),
};

export const VIEW_SETTINGS = Object.values(ViewSettings);
