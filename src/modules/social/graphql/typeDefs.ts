export const socialTypeDefs = /* GraphQL */ `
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
  }

  extend type Query {
    followers(user_id: ID!, first: Int, after: String): FollowPage!
    following(user_id: ID!, first: Int, after: String): FollowPage!
  }

  extend type Mutation {
    "Repeating it changes nothing"
    follow(user_id: ID!): Boolean!
    unfollow(user_id: ID!): Boolean!
  }
`;
