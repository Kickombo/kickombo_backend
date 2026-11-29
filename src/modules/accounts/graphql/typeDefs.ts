export const accountTypeDefs = /* GraphQL */ `
  "A person as shown next to their content: name, avatar, badges, credibility"
  type UserSummary {
    id: ID!
    username: String!
    display_name: String!
    avatar_url: String
    verification: Verification
    is_verified: Boolean!
    is_premium: Boolean!
    credibility_score: Float!
    "Show credibility as New until 10 (a setting) are settled"
    predictions_settled: Int!
  }

  "A profile page (concept board: Mobile Profile). Follows and predictions add their own fields"
  type Profile {
    id: ID!
    username: String!
    display_name: String!
    avatar_url: String
    "The banner"
    cover_url: String
    bio: String
    location: String
    website: String
    verification: Verification
    is_verified: Boolean!
    is_premium: Boolean!
    joined_at: String!
    "In the order they were picked"
    favourite_teams: [Team!]!
    "True on your own profile: show Edit profile instead of Follow"
    is_me: Boolean!
  }

  input ProfileInput {
    display_name: String
    "Empty text clears it"
    bio: String
    location: String
    "http(s) address"
    website: String
  }

  extend type Query {
    "null when there's no such person, or either of you blocked the other"
    profile(username: String!): Profile
  }

  extend type Mutation {
    updateProfile(input: ProfileInput!): Profile!
    "An image uploaded and confirmed through REST /api/media"
    setAvatar(media_id: ID!): Profile!
    setCover(media_id: ID!): Profile!
    "Replaces your favourite clubs (up to 3 by default)"
    setFavouriteTeams(team_ids: [ID!]!): Profile!
  }
`;
