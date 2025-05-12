import {
  PrismaClient,
  Role,
  MatchStatus,
  PredictionOutcome,
} from "@prisma/client";
import { PasswordService } from "@/services";

const passwordService = new PasswordService();
const prisma = new PrismaClient();

/**
 * Base seeder class that all seeders extend
 */
abstract class BaseSeeder {
  constructor(protected prisma: PrismaClient) {}

  abstract seed(): Promise<void>;
}

/**
 * User seeder class
 */
class UserSeeder extends BaseSeeder {
  async seed(): Promise<void> {
    console.log("Seeding users...");

    // Create admin user
    const adminUser = await this.createUser({
      email: "admin@soccerverse.com",
      username: "admin",
      password: "admin123",
      role: Role.ADMIN,
      is_verified: true,
      phone: "+1234567890",
    });

    // Create verified user
    const verifiedUser = await this.createUser({
      email: "verified@soccerverse.com",
      username: "verified",
      password: "verified123",
      role: Role.VERIFIED,
      is_verified: true,
      phone: "+1987654321",
    });

    // Create regular users
    const regularUser1 = await this.createUser({
      email: "user1@soccerverse.com",
      username: "user1",
      password: "user123",
      role: Role.REGULAR,
      is_verified: true,
    });

    const regularUser2 = await this.createUser({
      email: "user2@soccerverse.com",
      username: "user2",
      password: "user123",
      role: Role.REGULAR,
      is_verified: false,
    });

    // Create profiles for users
    await this.createProfile(adminUser.id, "Admin profile for SoccerVerse");
    await this.createProfile(verifiedUser.id, "Verified soccer enthusiast");
    await this.createProfile(regularUser1.id, "Soccer fan from Brazil");
  }

  private async createUser(userData: {
    email: string;
    username: string;
    password: string;
    role: Role;
    is_verified: boolean;
    phone?: string;
  }) {
    const hashedPassword = await passwordService.hashPassword(
      userData.password
    );

    return await this.prisma.user.upsert({
      where: { email: userData.email },
      update: {},
      create: {
        email: userData.email,
        username: userData.username,
        password: hashedPassword,
        role: userData.role,
        is_verified: userData.is_verified,
        phone: userData.phone,
        credibility_score: userData.role === Role.VERIFIED ? 80 : 0,
      },
    });
  }

  private async createProfile(userId: string, bio: string) {
    return await this.prisma.profile.upsert({
      where: { user_id: userId },
      update: { bio },
      create: {
        user_id: userId,
        bio,
        avatar_url: `https://ui-avatars.com/api/?name=${bio
          .split(" ")
          .join("+")}&background=random`,
      },
    });
  }
}

/**
 * Team seeder class
 */
class TeamSeeder extends BaseSeeder {
  async seed(): Promise<void> {
    console.log("Seeding teams...");

    const teams = [
      {
        name: "Manchester United",
        logo_url:
          "https://resources.premierleague.com/premierleague/badges/t1.png",
        external_id: "team_1",
      },
      {
        name: "Arsenal",
        logo_url:
          "https://resources.premierleague.com/premierleague/badges/t3.png",
        external_id: "team_2",
      },
      {
        name: "Chelsea",
        logo_url:
          "https://resources.premierleague.com/premierleague/badges/t8.png",
        external_id: "team_3",
      },
      {
        name: "Liverpool",
        logo_url:
          "https://resources.premierleague.com/premierleague/badges/t14.png",
        external_id: "team_4",
      },
      {
        name: "Manchester City",
        logo_url:
          "https://resources.premierleague.com/premierleague/badges/t43.png",
        external_id: "team_5",
      },
      {
        name: "Tottenham Hotspur",
        logo_url:
          "https://resources.premierleague.com/premierleague/badges/t6.png",
        external_id: "team_6",
      },
    ];

    for (const team of teams) {
      await this.prisma.team.upsert({
        where: { external_id: team.external_id },
        update: team,
        create: team,
      });
    }
  }
}

/**
 * Match seeder class
 */
class MatchSeeder extends BaseSeeder {
  async seed(): Promise<void> {
    console.log("Seeding matches...");

    // Get all teams
    const teams = await this.prisma.team.findMany();
    if (teams.length < 6) {
      throw new Error("Not enough teams to create matches");
    }

    // Create upcoming matches
    const upcomingMatches = [
      {
        home_team_id: teams[0].id,
        away_team_id: teams[1].id,
        start_time: new Date(Date.now() + 86400000), // Tomorrow
        status: MatchStatus.UPCOMING,
        external_id: "match_1",
      },
      {
        home_team_id: teams[2].id,
        away_team_id: teams[3].id,
        start_time: new Date(Date.now() + 172800000), // Day after tomorrow
        status: MatchStatus.UPCOMING,
        external_id: "match_2",
      },
    ];

    // Create live match
    const liveMatch = {
      home_team_id: teams[4].id,
      away_team_id: teams[5].id,
      start_time: new Date(Date.now() - 3600000), // Started 1 hour ago
      status: MatchStatus.LIVE,
      home_score: 1,
      away_score: 0,
      external_id: "match_3",
    };

    // Create completed matches
    const completedMatches = [
      {
        home_team_id: teams[0].id,
        away_team_id: teams[2].id,
        start_time: new Date(Date.now() - 86400000), // Yesterday
        status: MatchStatus.COMPLETED,
        home_score: 2,
        away_score: 1,
        external_id: "match_4",
      },
      {
        home_team_id: teams[1].id,
        away_team_id: teams[3].id,
        start_time: new Date(Date.now() - 172800000), // 2 days ago
        status: MatchStatus.COMPLETED,
        home_score: 0,
        away_score: 3,
        external_id: "match_5",
      },
    ];

    // Insert all matches
    const allMatches = [...upcomingMatches, liveMatch, ...completedMatches];

    for (const match of allMatches) {
      await this.prisma.match.upsert({
        where: { external_id: match.external_id },
        update: match,
        create: match,
      });
    }
  }
}

/**
 * Content seeder class (kicks, rekicks)
 */
class ContentSeeder extends BaseSeeder {
  async seed(): Promise<void> {
    console.log("Seeding content...");

    // Get users and matches
    const users = await this.prisma.user.findMany();
    const matches = await this.prisma.match.findMany();

    if (users.length === 0 || matches.length === 0) {
      throw new Error("Need users and matches to seed content");
    }

    // Create kicks
    const kicks = [
      {
        content: "What a game yesterday! #football #premierleague",
        author_id: users[0].id,
        media_urls: ["https://example.com/image1.jpg"],
        hashtags: ["football", "premierleague"],
      },
      {
        content: "Looking forward to the match this weekend! #football",
        author_id: users[1].id,
        media_urls: [],
        hashtags: ["football"],
      },
      {
        content: "That goal was incredible! #goal #highlight",
        author_id: users[2].id,
        media_urls: [
          "https://example.com/image2.jpg",
          "https://example.com/image3.jpg",
        ],
        hashtags: ["goal", "highlight"],
      },
    ];

    // Create kicks with match predictions
    const predictionKicks = [
      {
        content: "I think Manchester United will win 2-0 #prediction",
        author_id: users[0].id,
        media_urls: [],
        hashtags: ["prediction"],
        is_prediction: true,
        match_id: matches[0].id,
      },
      {
        content: "Chelsea vs Liverpool will end in a draw #prediction",
        author_id: users[1].id,
        media_urls: [],
        hashtags: ["prediction"],
        is_prediction: true,
        match_id: matches[1].id,
      },
    ];

    // Insert all kicks
    for (const kick of [...kicks, ...predictionKicks]) {
      await this.prisma.kick.create({
        data: kick,
      });
    }

    // Get created kicks for rekicks
    const createdKicks = await this.prisma.kick.findMany({
      take: 2,
    });

    // Create rekicks
    if (createdKicks.length >= 2) {
      await this.prisma.rekick.create({
        data: {
          kick_id: createdKicks[0].id,
          user_id: users[1].id,
          comment: "I agree with this!",
        },
      });

      await this.prisma.rekick.create({
        data: {
          kick_id: createdKicks[1].id,
          user_id: users[2].id,
          comment: "Great point!",
        },
      });
    }
  }
}

/**
 * Prediction seeder class
 */
class PredictionSeeder extends BaseSeeder {
  async seed(): Promise<void> {
    console.log("Seeding predictions...");

    // Get users and matches
    const users = await this.prisma.user.findMany();
    const matches = await this.prisma.match.findMany({
      where: {
        status: {
          in: [MatchStatus.UPCOMING, MatchStatus.LIVE],
        },
      },
    });

    if (users.length === 0 || matches.length === 0) {
      throw new Error(
        "Need users and upcoming/live matches to seed predictions"
      );
    }

    // Create predictions for upcoming matches
    const predictions = [
      {
        user_id: users[0].id,
        match_id: matches[0].id,
        outcome: PredictionOutcome.HOME_WIN,
        confidence: 0.8,
      },
      {
        user_id: users[1].id,
        match_id: matches[0].id,
        outcome: PredictionOutcome.AWAY_WIN,
        confidence: 0.6,
      },
      {
        user_id: users[2].id,
        match_id: matches[0].id,
        outcome: PredictionOutcome.DRAW,
        confidence: 0.5,
      },
    ];

    // Insert predictions
    for (const prediction of predictions) {
      await this.prisma.prediction.create({
        data: prediction,
      });
    }
  }
}

/**
 * Main seeder class that orchestrates all seeders
 */
class DatabaseSeeder {
  private seeders: BaseSeeder[] = [];

  constructor(private prisma: PrismaClient) {
    // Register all seeders in the order they should run
    this.seeders = [
      new UserSeeder(prisma),
      new TeamSeeder(prisma),
      new MatchSeeder(prisma),
      new ContentSeeder(prisma),
      new PredictionSeeder(prisma),
    ];
  }

  async seed(): Promise<void> {
    console.log("Starting database seeding...");

    // Run each seeder in sequence
    for (const seeder of this.seeders) {
      await seeder.seed();
    }

    console.log("Database seeding completed successfully!");
  }
}

// Main function to run the seeder
async function main() {
  try {
    const seeder = new DatabaseSeeder(prisma);
    await seeder.seed();
  } catch (error) {
    console.error("Error seeding database:", error);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
}

// Execute the main function
main();
