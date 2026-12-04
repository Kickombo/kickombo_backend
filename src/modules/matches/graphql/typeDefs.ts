export const matchTypeDefs = /* GraphQL */ `
  enum MatchStatus {
    UPCOMING
    LIVE
    COMPLETED
    POSTPONED
    CANCELLED
  }

  enum MatchEventType {
    GOAL
    PENALTY_GOAL
    OWN_GOAL
    YELLOW_CARD
    RED_CARD
    SUBSTITUTION
  }

  type Competition {
    id: ID!
    name: String!
    short_name: String
    country: String
    logo_url: String
  }

  type Team {
    id: ID!
    name: String!
    "Three-letter code, e.g. ARS"
    short_code: String
    "Hex colour for badges"
    primary_color: String
    logo_url: String
  }

  "A goal, card or substitution on the scoreboard"
  type MatchEvent {
    id: ID!
    type: MatchEventType!
    minute: Int!
    "Which side: compare with home_team.id and away_team.id"
    team_id: ID
    player_name: String
    "Extra detail from the provider, e.g. the assist"
    detail: String
  }

  "The fans' prediction split (filled once predictions launch)"
  type PredictionSplit {
    home_win: Int!
    draw: Int!
    away_win: Int!
    total: Int!
  }

  type Match {
    id: ID!
    competition: Competition!
    "e.g. Matchday 8"
    round: String
    home_team: Team!
    away_team: Team!
    start_time: String!
    status: MatchStatus!
    "The live clock; null outside LIVE"
    minute: Int
    home_score: Int
    away_score: Int
    events: [MatchEvent!]!
    split: PredictionSplit!
  }

  "Upcoming and live: soonest first. Completed: most recent first. Pass next_cursor as 'after'."
  type MatchPage {
    items: [Match!]!
    next_cursor: String
  }

  extend type Query {
    matches(status: MatchStatus!, competition_id: ID, team_id: ID, first: Int, after: String): MatchPage!
    match(id: ID!): Match
    "Clubs by name or three-letter code, for picking favourite clubs"
    searchTeams(query: String!, first: Int): [Team!]!
  }

  """
  Live updates over WebSocket (graphql-ws) at /api/graphql; the access token
  goes in the connection params as { authorization: "Bearer <token>" }
  """
  type Subscription {
    "The whole match whenever its score, minute or status changes"
    matchUpdated(match_id: ID!): Match!
    "Each new goal, card or substitution"
    matchEventAdded(match_id: ID!): MatchEvent!
  }
`;
