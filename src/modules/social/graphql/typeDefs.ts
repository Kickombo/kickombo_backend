export const socialTypeDefs = /* GraphQL */ `
  "One person in a followers or following list"
  type FollowItem {
    user: UserSummary!
    followed_at: String!
    "Whether you follow this person; null when signed out"
    followed_by_viewer: Boolean
  }

  "Newest first. Pass next_cursor as 'after' for the next page; null means the end."
  type FollowPage {
    items: [FollowItem!]!
    next_cursor: String
  }

  extend type Profile {
    followers_count: Int!
    following_count: Int!
    "Whether you follow this person; null when signed out or on your own profile"
    followed_by_viewer: Boolean
    "Whether you blocked this person; null when signed out or on your own profile"
    blocked_by_viewer: Boolean
    "Whether you muted this person; null when signed out or on your own profile"
    muted_by_viewer: Boolean
  }

  extend type Query {
    "People who follow this person, newest first"
    followers(user_id: ID!, first: Int, after: String): FollowPage!
    "People this person follows, newest first"
    following(user_id: ID!, first: Int, after: String): FollowPage!
  }

  extend type Mutation {
    "Repeating it changes nothing. USER_NOT_FOUND for a missing person or either of you blocked the other. Rate limited"
    follow(user_id: ID!): Boolean!
    "Repeating it changes nothing"
    unfollow(user_id: ID!): Boolean!
    "Hides you both from each other and ends follows both ways. They aren't told. Repeating it changes nothing"
    block(user_id: ID!): Boolean!
    "Repeating it changes nothing. Follows ended by the block don't come back"
    unblock(user_id: ID!): Boolean!
    "Hides their kicks and notifications from you. They aren't told"
    mute(user_id: ID!): Boolean!
    "Repeating it changes nothing"
    unmute(user_id: ID!): Boolean!
  }
`;
