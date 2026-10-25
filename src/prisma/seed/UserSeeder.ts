import { Role, Tier, Verification } from "@/prisma/generated/client";
import { PasswordService } from "@/services";
import { BaseSeeder } from "./BaseSeeder";
import { t } from "@/messages";
import { log } from "@/services/logger";

const passwordService = new PasswordService();

interface SeedUser {
  username: string;
  display_name: string;
  password: string;
  role: Role;
  email_verified: boolean;
  tier?: Tier;
  premium_days?: number; // premium_until = now + days
  verification?: Verification;
  phone?: string;
  bio: string;
  location?: string;
  favorite_teams: string[];
}

const USERS: SeedUser[] = [
  {
    username: "admin",
    display_name: "Kickombo Admin",
    password: "admin123",
    role: Role.ADMIN,
    email_verified: true,
    phone: "+1234567890",
    bio: "Admin profile for Kickombo",
    favorite_teams: [],
  },
  {
    username: "moderator",
    display_name: "Kickombo Moderator",
    password: "moderator123",
    role: Role.MODERATOR,
    email_verified: true,
    bio: "Keeps the conversation fair.",
    favorite_teams: [],
  },
  {
    username: "tacticslab",
    display_name: "Tactics Lab",
    password: "verified123",
    role: Role.USER,
    email_verified: true,
    verification: Verification.ANALYST, // verified only
    phone: "+1987654321",
    bio: "Tactical breakdowns, every matchday.",
    location: "London",
    favorite_teams: ["ARS"],
  },
  {
    username: "adapredicts",
    display_name: "Ada Okafor",
    password: "user123",
    role: Role.USER,
    email_verified: true,
    tier: Tier.PREMIUM, // premium only
    premium_days: 30,
    bio: "I call results before kick-off. Enyimba till I die.",
    location: "Aba",
    favorite_teams: ["ENY", "LIV"],
  },
  {
    username: "kunleonthewing",
    display_name: "Kunle Daramola",
    password: "user123",
    role: Role.USER,
    email_verified: true,
    bio: "Clips, press triggers and wing play.",
    location: "Lagos",
    favorite_teams: ["REM", "CHE"],
  },
  {
    username: "terracetalk",
    display_name: "Terrace Talk",
    password: "user123",
    role: Role.USER,
    email_verified: true,
    tier: Tier.PREMIUM, // premium and verified
    verification: Verification.JOURNALIST,
    bio: "Hot takes from the stands.",
    favorite_teams: ["MUN"],
  },
  {
    username: "newfan",
    display_name: "New Fan",
    password: "user123",
    role: Role.USER,
    email_verified: false, // email not confirmed: neither verified nor premium
    bio: "Just got here.",
    favorite_teams: [],
  },
];

/**
 * User seeder class: users, profiles and favourite teams
 */
export class UserSeeder extends BaseSeeder {
  async seed(): Promise<void> {
    log.info(t("log.SEED_USERS"));

    for (const user of USERS) {
      await this.createUser(user);
    }
  }

  private async createUser(user: SeedUser) {
    const favoriteTeamIds = await Promise.all(
      user.favorite_teams.map((code) => this.lookup.teamId(code))
    );

    return this.prisma.user.create({
      data: {
        email: `${user.username}@kickombo.com`,
        username: user.username,
        display_name: user.display_name,
        password: await passwordService.hashPassword(user.password),
        role: user.role,
        email_verified: user.email_verified,
        tier: user.tier,
        premium_until: user.premium_days ? new Date(Date.now() + user.premium_days * 86400000) : null,
        verification: user.verification,
        verified_at: user.verification ? new Date() : null,
        phone: user.phone,
        profile: {
          create: {
            bio: user.bio,
            location: user.location,
            avatar_url: `https://ui-avatars.com/api/?name=${encodeURIComponent(
              user.display_name
            )}&background=random`,
          },
        },
        favorite_teams: {
          create: favoriteTeamIds.map((team_id) => ({ team_id })),
        },
      },
    });
  }
}
