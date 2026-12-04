import { Prisma, PrismaClient } from "@/prisma/generated/client";
import { CursorPosition } from "@/shared/pagination";
import { FeedEntry, FeedKind, ProfileTab } from "../domain";
import { FeedQuery } from "../ports";

const sql = Prisma.sql;
const NOBODY = sql`(SELECT NULL::text WHERE false)`;

/**
 * Feeds as SQL. This is the one place allowed to read across modules' tables
 * (kicks, rekicks, follows, blocks, mutes, favourite teams, matches), like a
 * reporting view (decision K1); it only reads. Entry ids compare with the "C"
 * collation, in SQL, so ordering and the cursor always agree.
 */
export class SqlFeedQuery implements FeedQuery {
  constructor(private prisma: PrismaClient) {}

  feed(kind: FeedKind, viewerId: string | null, after: CursorPosition | null, take: number): Promise<FeedEntry[]> {
    if (kind === "LIVE") return this.run(this.live(viewerId), after, take);
    if (!viewerId) return Promise.resolve([]);
    const following = this.following(viewerId);
    return this.run(kind === "FOLLOWING" ? following : sql`${following} UNION ${this.favouriteTeams(viewerId)}`, after, take);
  }

  matchThread(matchId: string, viewerId: string | null, after: CursorPosition | null, take: number): Promise<FeedEntry[]> {
    const hidden = viewerId ? this.hidden(viewerId) : NOBODY;
    return this.run(sql`SELECT k.id AS kick_id, NULL::text AS rekicked_by, k.created_at AS at, 'k:' || k.id AS entry_id
      FROM kicks k WHERE k.match_id = ${matchId} AND k.deleted_at IS NULL AND k.author_id NOT IN ${hidden}`, after, take);
  }

  userKicks(userId: string, viewerId: string | null, after: CursorPosition | null, take: number, tab: ProfileTab = "KICKS"): Promise<FeedEntry[]> {
    // Visiting a profile ignores mutes but not blocks
    const blocked = viewerId ? this.blocked(viewerId) : NOBODY;
    const people = sql`(SELECT ${userId}::text WHERE ${userId}::text NOT IN ${blocked})`;
    if (tab === "KICKS") return this.run(sql`${this.posts(people, blocked)} UNION ALL ${this.rekicks(people, blocked)}`, after, take);
    // Analysis and Media tabs: their own posts only, no rekicks
    const only = tab === "ANALYSIS"
      ? sql`k.type = 'ANALYSIS'`
      : sql`EXISTS (SELECT 1 FROM media m WHERE m.kick_id = k.id AND m.status = 'READY')`;
    return this.run(sql`SELECT k.id AS kick_id, NULL::text AS rekicked_by, k.created_at AS at, 'k:' || k.id AS entry_id
      FROM kicks k WHERE k.author_id IN ${people} AND k.reply_to_id IS NULL AND k.deleted_at IS NULL AND ${only}`, after, take);
  }

  // Your posts and those of people you follow, plus their rekicks; no replies (K5)
  private following(viewerId: string) {
    const hidden = this.hidden(viewerId);
    const people = sql`(SELECT following_id FROM follows WHERE follower_id = ${viewerId} UNION SELECT ${viewerId}::text)`;
    return sql`${this.posts(people, hidden)} UNION ALL ${this.rekicks(people, hidden)}`;
  }

  // Posts tagged to matches of the viewer's favourite teams
  private favouriteTeams(viewerId: string) {
    const teams = sql`(SELECT team_id FROM team_users WHERE user_id = ${viewerId})`;
    const matches = sql`(SELECT id FROM matches WHERE home_team_id IN ${teams} OR away_team_id IN ${teams})`;
    return sql`SELECT k.id AS kick_id, NULL::text AS rekicked_by, k.created_at AS at, 'k:' || k.id AS entry_id
      FROM kicks k WHERE k.match_id IN ${matches} AND k.reply_to_id IS NULL AND k.deleted_at IS NULL
      AND k.author_id NOT IN ${this.hidden(viewerId)}`;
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

  private run(entries: Prisma.Sql, after: CursorPosition | null, take: number): Promise<FeedEntry[]> {
    const cursor = after
      ? sql`WHERE e.at < ${after.at} OR (e.at = ${after.at} AND e.entry_id COLLATE "C" < ${after.id})`
      : Prisma.empty;
    return this.prisma.$queryRaw<FeedEntry[]>`SELECT e.kick_id, e.rekicked_by, e.at, e.entry_id FROM (${entries}) e
      ${cursor} ORDER BY e.at DESC, e.entry_id COLLATE "C" DESC LIMIT ${take}`;
  }
}
