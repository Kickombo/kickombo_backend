import { Prisma, PrismaClient } from "@/prisma/generated/client";
import { CursorPosition } from "@/shared/pagination";
import { FeedEntry, FeedKind, ProfileTab } from "../domain";
import { FeedQuery } from "../ports";
import { FeedWindow } from "./FeedWindow";

const sql = Prisma.sql;
const NOBODY = sql`(SELECT NULL::text WHERE false)`;

/**
 * Feeds as SQL. This is the one place allowed to read across modules' tables
 * (kicks, rekicks, follows, blocks, mutes, favourite teams, matches), like a
 * reporting view (decision K1); it only reads. Each feed is a few parts (posts,
 * rekicks, one per favourite match); each part reads only its newest page
 * (FeedWindow), so a feed's cost stays flat as history grows.
 */
export class SqlFeedQuery implements FeedQuery {
  constructor(private prisma: PrismaClient) {}

  feed(kind: FeedKind, viewerId: string | null, after: CursorPosition | null, take: number): Promise<FeedEntry[]> {
    const page = new FeedWindow(after, take);
    if (kind === "LIVE") return this.run(page, [page.top(this.live(viewerId))]);
    if (!viewerId) return Promise.resolve([]);
    const following = this.following(viewerId, page);
    return this.run(page, kind === "FOLLOWING" ? following : [...following, this.favouriteTeams(viewerId, page)]);
  }

  matchThread(matchId: string, viewerId: string | null, after: CursorPosition | null, take: number): Promise<FeedEntry[]> {
    const page = new FeedWindow(after, take);
    const hidden = viewerId ? this.hidden(viewerId) : NOBODY;
    return this.run(page, [page.top(sql`SELECT k.id AS kick_id, NULL::text AS rekicked_by, k.created_at AS at, 'k:' || k.id AS entry_id
      FROM kicks k WHERE k.match_id = ${matchId} AND k.deleted_at IS NULL AND k.author_id NOT IN ${hidden}`)]);
  }

  userKicks(userId: string, viewerId: string | null, after: CursorPosition | null, take: number, tab: ProfileTab = "KICKS"): Promise<FeedEntry[]> {
    const page = new FeedWindow(after, take);
    // Visiting a profile ignores mutes but not blocks
    const blocked = viewerId ? this.blocked(viewerId) : NOBODY;
    const people = sql`(SELECT ${userId}::text WHERE ${userId}::text NOT IN ${blocked})`;
    if (tab === "KICKS") return this.run(page, [page.top(this.posts(people, blocked)), page.top(this.rekicks(people, blocked))]);
    // Analysis and Media tabs: their own posts only, no rekicks
    const only = tab === "ANALYSIS"
      ? sql`k.type = 'ANALYSIS'`
      : sql`EXISTS (SELECT 1 FROM media m WHERE m.kick_id = k.id AND m.status = 'READY')`;
    return this.run(page, [page.top(sql`SELECT k.id AS kick_id, NULL::text AS rekicked_by, k.created_at AS at, 'k:' || k.id AS entry_id
      FROM kicks k WHERE k.author_id IN ${people} AND k.reply_to_id IS NULL AND k.deleted_at IS NULL AND ${only}`)]);
  }

  // Your posts and those of people you follow, plus their rekicks; no replies (K5)
  private following(viewerId: string, page: FeedWindow) {
    const hidden = this.hidden(viewerId);
    const people = sql`(SELECT following_id FROM follows WHERE follower_id = ${viewerId} UNION SELECT ${viewerId}::text)`;
    return [page.top(this.posts(people, hidden)), page.top(this.rekicks(people, hidden))];
  }

  // Posts tagged to matches of the viewer's favourite teams: the newest page of each match, through its index
  private favouriteTeams(viewerId: string, page: FeedWindow) {
    const teams = sql`(SELECT team_id FROM team_users WHERE user_id = ${viewerId})`;
    const perMatch = page.top(sql`SELECT k.id AS kick_id, NULL::text AS rekicked_by, k.created_at AS at, 'k:' || k.id AS entry_id
      FROM kicks k WHERE k.match_id = m.id AND k.reply_to_id IS NULL AND k.deleted_at IS NULL
      AND k.author_id NOT IN ${this.hidden(viewerId)}`);
    return sql`(SELECT x.kick_id, x.rekicked_by, x.at, x.entry_id
      FROM (SELECT id FROM matches WHERE home_team_id IN ${teams} OR away_team_id IN ${teams}) m CROSS JOIN LATERAL ${perMatch} x)`;
  }

  // Everything tagged to a match being played now, replies included: the live threads
  private live(viewerId: string | null) {
    const hidden = viewerId ? this.hidden(viewerId) : NOBODY;
    return sql`SELECT k.id AS kick_id, NULL::text AS rekicked_by, k.created_at AS at, 'k:' || k.id AS entry_id
      FROM kicks k WHERE k.match_id IN (SELECT id FROM matches WHERE status = 'LIVE') AND k.deleted_at IS NULL
      AND k.author_id NOT IN ${hidden}`;
  }

  private posts(people: Prisma.Sql, hidden: Prisma.Sql) {
    return sql`SELECT k.id AS kick_id, NULL::text AS rekicked_by, k.created_at AS at, 'k:' || k.id AS entry_id
      FROM kicks k WHERE k.author_id IN ${people} AND k.reply_to_id IS NULL AND k.deleted_at IS NULL
      AND k.author_id NOT IN ${hidden}`;
  }

  private rekicks(people: Prisma.Sql, hidden: Prisma.Sql) {
    return sql`SELECT r.kick_id, r.user_id AS rekicked_by, r.created_at AS at, 'r:' || r.user_id || ':' || r.kick_id AS entry_id
      FROM rekicks r JOIN kicks k ON k.id = r.kick_id
      WHERE r.user_id IN ${people} AND r.user_id NOT IN ${hidden} AND k.deleted_at IS NULL AND k.author_id NOT IN ${hidden}`;
  }

  // People the viewer must not see: blocked either way, or muted by the viewer
  private hidden(viewerId: string) {
    return sql`(SELECT blocked_id FROM blocks WHERE blocker_id = ${viewerId}
      UNION SELECT blocker_id FROM blocks WHERE blocked_id = ${viewerId}
      UNION SELECT muted_id FROM mutes WHERE muter_id = ${viewerId})`;
  }

  private blocked(viewerId: string) {
    return sql`(SELECT blocked_id FROM blocks WHERE blocker_id = ${viewerId}
      UNION SELECT blocker_id FROM blocks WHERE blocked_id = ${viewerId})`;
  }

  private run(page: FeedWindow, parts: Prisma.Sql[]): Promise<FeedEntry[]> {
    return this.prisma.$queryRaw<FeedEntry[]>(page.merge(parts));
  }
}
