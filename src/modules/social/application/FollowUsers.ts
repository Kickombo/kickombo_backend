import { AppError, ErrorCode } from "@/errors";
import { EventBus } from "@/shared/events";
import { FollowRepository, People } from "../ports";
import { Throttle } from "@/shared/ratelimit";

/** Follow and unfollow. Safe to repeat. Blocked pairs can't follow each other */
export class FollowUsers {
  constructor(
    private follows: FollowRepository,
    private people: People,
    private events: EventBus,
    private throttle: Throttle
  ) {}

  async follow(followerId: string, followedId: string): Promise<void> {
    if (followerId === followedId) throw new AppError(ErrorCode.SOCIAL_CANNOT_FOLLOW_SELF);
    await this.throttle.check("follow", followerId);
    // A block looks like a missing user, so blocking can't be detected this way
    const [target] = await this.people.summaries([followedId]);
    if (!target || (await this.follows.blockedEitherWay(followerId, followedId))) throw new AppError(ErrorCode.USER_NOT_FOUND);

    if (await this.follows.follow(followerId, followedId)) {
      await this.events.publish("social.UserFollowed", { follower_id: followerId, followed_id: followedId });
    }
  }

  async unfollow(followerId: string, followedId: string): Promise<void> {
    await this.follows.unfollow(followerId, followedId);
  }
}
