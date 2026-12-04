import prisma from "@/prisma/client";
import { CounterSeeder } from "@/prisma/seed/CounterSeeder";
import { SeedLookup } from "@/prisma/seed/SeedLookup";

/** Rows touching user `ada` from every side, so deletion has counters to fix */
export class SocialGraph {
  static async around(adaId: string) {
    const bob = await prisma.user.create({ data: { email: "bob@kickombo.test", username: "bob", display_name: "Bob", password: "x" } });
    const cy = await prisma.user.create({ data: { email: "cy@kickombo.test", username: "cy", display_name: "Cy", password: "x" } });

    const match = await SocialGraph.match();

    const bobKick = await prisma.kick.create({ data: { author_id: bob.id, content: "Bob's take #derby" } });
    const adaKick = await prisma.kick.create({ data: { author_id: adaId, content: "Ada's take #derby #tactics" } });
    const derby = await prisma.hashtag.create({ data: { tag: "derby" } });
    const tactics = await prisma.hashtag.create({ data: { tag: "tactics" } });
    await prisma.kickHashtag.createMany({
      data: [
        { kick_id: bobKick.id, hashtag_id: derby.id },
        { kick_id: adaKick.id, hashtag_id: derby.id },
        { kick_id: adaKick.id, hashtag_id: tactics.id },
      ],
    });

    await prisma.follow.createMany({
      data: [
        { follower_id: adaId, following_id: bob.id },
        { follower_id: bob.id, following_id: adaId },
        { follower_id: cy.id, following_id: bob.id },
      ],
    });
    await prisma.reaction.createMany({ data: [{ user_id: adaId, kick_id: bobKick.id, type: "AGREE" }, { user_id: cy.id, kick_id: bobKick.id, type: "LIKE" }] });
    await prisma.rekick.create({ data: { user_id: adaId, kick_id: bobKick.id } });
    await prisma.kick.create({ data: { author_id: adaId, content: "reply", reply_to_id: bobKick.id } });
    await prisma.kick.create({ data: { author_id: adaId, content: "quote", quoted_kick_id: bobKick.id } });
    const bobReplyToAda = await prisma.kick.create({ data: { author_id: bob.id, content: "reply to Ada", reply_to_id: adaKick.id } });
    await prisma.prediction.createMany({
      data: [
        { user_id: adaId, match_id: match.id, outcome: "HOME_WIN" },
        { user_id: bob.id, match_id: match.id, outcome: "HOME_WIN" },
        { user_id: cy.id, match_id: match.id, outcome: "DRAW" },
      ],
    });

    await SocialGraph.recount();
    return { bob, cy, match, bobKick, bobReplyToAda, derby, tactics };
  }

  /** A football match between two new teams, by default kicking off tomorrow */
  static async match(status: "UPCOMING" | "LIVE" = "UPCOMING") {
    const sport = await prisma.sport.upsert({ where: { slug: "football" }, create: { slug: "football", name: "Football" }, update: {} });
    const competition = await prisma.competition.create({ data: { sport_id: sport.id, name: "League" } });
    const [home, away] = await Promise.all(["Home", "Away"].map((name) => prisma.team.create({ data: { sport_id: sport.id, name } })));
    return prisma.match.create({
      data: { competition_id: competition.id, home_team_id: home.id, away_team_id: away.id, status, start_time: new Date(Date.now() + 86_400_000) },
    });
  }

  /** Recomputes every counter from the rows, exactly as the seed does */
  static recount(): Promise<void> {
    return new CounterSeeder(prisma, {} as SeedLookup).seed();
  }

  /** Every counter in the database, to compare before and after a recount */
  static async counters() {
    const [users, kicks, matches, hashtags] = await Promise.all([
      prisma.user.findMany({ select: { id: true, followers_count: true, following_count: true }, orderBy: { id: "asc" } }),
      prisma.kick.findMany({ select: { id: true, reply_count: true, quote_count: true, rekick_count: true, reaction_count: true }, orderBy: { id: "asc" } }),
      prisma.match.findMany({ select: { id: true, home_win_count: true, draw_count: true, away_win_count: true }, orderBy: { id: "asc" } }),
      prisma.hashtag.findMany({ select: { id: true, kick_count: true }, orderBy: { id: "asc" } }),
    ]);
    return { users, kicks, matches, hashtags };
  }
}
