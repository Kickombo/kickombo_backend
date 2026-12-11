export const accountTypeDefs = /* GraphQL */ `
  "What a person may do; plans and badges are separate fields"
  enum Role {
    ADMIN
    MODERATOR
    USER
  }

  "The plan: PREMIUM unlocks premium features until premium_until"
  enum Tier {
    REGULAR
    PREMIUM
  }

  "Kind of verified account (the verified badge)"
  enum Verification {
    ANALYST
    JOURNALIST
    SCOUT
    CLUB
    PLAYER
  }

  "The signed-in person's own account, with private fields (email, plan). Other people appear as UserSummary or Profile"
  type User {
    id: ID!
    username: String!
    display_name: String!
    email: String!
    role: Role!
    tier: Tier!
    "When premium ends; null with no end date or no premium"
    premium_until: String
    "Premium right now (tier PREMIUM and not expired): show the premium badge"
    is_premium: Boolean!
    verification: Verification
    "Has a verification: show the verified badge"
    is_verified: Boolean!
    "Email confirmed. Says nothing about the verified or premium badges"
    email_verified: Boolean!
    "Owned by predictions: grows with correct predictions"
    credibility_score: Float!
    prediction_points: Int!
    created_at: String!
    updated_at: String!
  }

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

  "Profile fields to change; leave out what stays the same. Limits (bio 160, location 30 by default) come from settings; too long fails with VALIDATION_FAILED"
  input ProfileInput {
    display_name: String
    "Empty text clears it"
    bio: String
    location: String
    "http(s) address"
    website: String
  }

  extend type Query {
    "You, from the access token; null when signed out or the token is invalid"
    me: User
    "null when there's no such person, or either of you blocked the other"
    profile(username: String!): Profile
  }

  extend type Mutation {
    "Edit your name, bio, location and website"
    updateProfile(input: ProfileInput!): Profile!
    "An image uploaded and confirmed through REST /api/media"
    setAvatar(media_id: ID!): Profile!
    "Your banner: an image uploaded and confirmed through REST /api/media"
    setCover(media_id: ID!): Profile!
    "Replaces your favourite clubs (up to 3 by default)"
    setFavouriteTeams(team_ids: [ID!]!): Profile!
  }
`;
