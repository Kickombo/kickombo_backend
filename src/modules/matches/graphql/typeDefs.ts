export const matchTypeDefs = /* GraphQL */ `
  "Where a match is in its life; matches(status:) lists one at a time"
  enum MatchStatus {
    UPCOMING
    LIVE
    COMPLETED
    POSTPONED
    CANCELLED
  }

  "What happened on the pitch"
  enum MatchEventType {
    GOAL
    PENALTY_GOAL
    OWN_GOAL
    YELLOW_CARD
    RED_CARD
    SUBSTITUTION
  }

  "A league or cup, e.g. the Premier League"
  type Competition {
    id: ID!
    name: String!
    short_name: String
    country: String
    logo_url: String
  }

  "A club"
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

  "A fixture, kept current from the data provider; subscribe to matchUpdated for live changes"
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
    "null until the provider sends a score, usually before kick-off"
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
    "Matches with one status, optionally for one competition or team"
    matches(status: MatchStatus!, competition_id: ID, team_id: ID, first: Int, after: String): MatchPage!
    "One match; null when there is no such match"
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
