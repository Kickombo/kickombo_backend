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
`;
