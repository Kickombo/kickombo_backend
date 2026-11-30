export const viewTypeDefs = /* GraphQL */ `
  extend type Kick {
    "People who saw it, once per person per day"
    view_count: Int!
  }

  extend type Mutation {
    "Kicks that were on screen (half visible for a second), up to 50 at a time; returns how many counted as new views"
    recordViews(kick_ids: [ID!]!): Int!
  }
`;
