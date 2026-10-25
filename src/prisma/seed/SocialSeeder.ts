import { NotificationType, ReactionType } from "@/prisma/generated/client";
import { BaseSeeder } from "./BaseSeeder";
import { t } from "@/messages";
import { log } from "@/services/logger";

// [follower, following]
const FOLLOWS: [string, string][] = [
  ["adapredicts", "tacticslab"],
  ["kunleonthewing", "tacticslab"],
  ["terracetalk", "tacticslab"],
  ["newfan", "tacticslab"],
  ["tacticslab", "kunleonthewing"],
  ["adapredicts", "terracetalk"],
  ["newfan", "adapredicts"],
];

// [username, kick key]
const REKICKS: [string, string][] = [
  ["tacticslab", "press-clip"],
  ["adapredicts", "arsenal-433"],
];

// [username, kick key, reaction]
const REACTIONS: [string, string, ReactionType][] = [
  ["adapredicts", "false-nine", ReactionType.DISAGREE],
  ["kunleonthewing", "false-nine", ReactionType.HOT_TAKE],
  ["tacticslab", "false-nine", ReactionType.AGREE],
  ["newfan", "arsenal-433", ReactionType.LIKE],
  ["kunleonthewing", "arsenal-433", ReactionType.LIKE],
  ["terracetalk", "ada-prediction", ReactionType.HOT_TAKE],
];

/**
 * Social seeder class: follows, rekicks, reactions and a few notifications
 */
export class SocialSeeder extends BaseSeeder {
  async seed(): Promise<void> {
    log.info(t("log.SEED_SOCIAL"));

    for (const [follower, following] of FOLLOWS) {
      const follower_id = await this.lookup.userId(follower);
      const following_id = await this.lookup.userId(following);
      await this.prisma.follow.create({ data: { follower_id, following_id } });
      await this.notify(following_id, follower_id, NotificationType.FOLLOW);
    }

    for (const [username, kickKey] of REKICKS) {
      await this.prisma.rekick.create({
        data: { user_id: await this.lookup.userId(username), kick_id: this.lookup.kickId(kickKey) },
      });
    }

    for (const [username, kickKey, type] of REACTIONS) {
      await this.prisma.reaction.create({
        data: { user_id: await this.lookup.userId(username), kick_id: this.lookup.kickId(kickKey), type },
      });
    }
  }

  private notify(recipient_id: string, actor_id: string, type: NotificationType) {
    return this.prisma.notification.create({ data: { recipient_id, actor_id, type } });
  }
}
