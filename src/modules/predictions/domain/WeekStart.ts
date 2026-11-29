/**
 * The start of the current leaderboard week (decision P3): the latest
 * `startDay` (0 Sunday ... 1 Monday ... 6 Saturday) at 00:00 in `timeZone`.
 */
export class WeekStart {
  static of(now: Date, timeZone: string, startDay: number): Date {
    const parts = Object.fromEntries(
      new Intl.DateTimeFormat("en-US", {
        timeZone, year: "numeric", month: "numeric", day: "numeric", weekday: "short", timeZoneName: "longOffset",
      }).formatToParts(now).map((p) => [p.type, p.value])
    );
    const weekday = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(parts.weekday);
    const daysBack = (weekday - startDay + 7) % 7;
    // "GMT+01:00" -> 60 minutes ahead of UTC ("GMT" alone means 0)
    const match = /GMT([+-])(\d{2}):(\d{2})/.exec(parts.timeZoneName ?? "");
    const offsetMinutes = match ? (match[1] === "-" ? -1 : 1) * (Number(match[2]) * 60 + Number(match[3])) : 0;
    const localMidnight = Date.UTC(Number(parts.year), Number(parts.month) - 1, Number(parts.day) - daysBack);
    return new Date(localMidnight - offsetMinutes * 60_000);
  }
}
