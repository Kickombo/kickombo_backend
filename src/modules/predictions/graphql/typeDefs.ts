export const predictionTypeDefs = /* GraphQL */ `
  "A full-time result"
  enum Outcome {
    HOME_WIN
    DRAW
    AWAY_WIN
  }

  "A person's pick on a match, settled when the match ends"
  type Prediction {
    id: ID!
    match_id: ID!
    match: Match!
    outcome: Outcome!
    "0 to 1; shown on the prediction card, doesn't change points"
    confidence: Float!
    "The PREDICTION kick it was posted as, if any"
    kick_id: ID
    "null until the match is settled"
    is_correct: Boolean
    "Points won; null until settled"
    points: Int
    settled_at: String
    created_at: String!
  }

  "Newest first. Pass next_cursor as 'after'; null means the end."
  type PredictionPage {
    items: [Prediction!]!
    next_cursor: String
  }

  "Which leaderboard"
  enum LeaderboardPeriod {
    "From the start of this week (Monday 00:00 Lagos time by default)"
    WEEK
    "All points so far"
    SEASON
  }

  "One row of the leaderboard"
  type LeaderboardEntry {
    "Ties share a rank: 1, 2, 2, 4"
    rank: Int!
    user: UserSummary!
    points: Int!
    "Correct predictions in the period"
    correct: Int!
    "Settled predictions in the period"
    settled: Int!
  }

  "Best first. Pass next_cursor as 'after'; null means the end."
  type LeaderboardPage {
    items: [LeaderboardEntry!]!
    next_cursor: String
  }

  "The profile's tiles (concept: Credibility, Accuracy, Leaderboard)"
  type PredictionStats {
    credibility_score: Float!
    "Show credibility as New while true (fewer than 10 settled, a setting)"
    is_new: Boolean!
    "0 to 1; null with nothing settled"
    accuracy: Float
    season_rank: Int
    prediction_points: Int!
    predictions_settled: Int!
    predictions_correct: Int!
  }

  extend type Profile {
    prediction_stats: PredictionStats!
  }

  extend type Match {
    "Your prediction on this match; null when you haven't made one or are signed out"
    my_prediction: Prediction
  }

  extend type Kick {
    "The pick behind a PREDICTION kick (the prediction card)"
    prediction: Prediction
  }

  extend type Query {
    "A person's predictions, newest first: the profile's Predictions tab"
    userPredictions(user_id: ID!, first: Int, after: String): PredictionPage!
    "Only people with a confirmed email are ranked"
    leaderboard(period: LeaderboardPeriod!, first: Int, after: String): LeaderboardPage!
    "Your own place; null when you aren't ranked yet"
    myRank(period: LeaderboardPeriod!): LeaderboardEntry
  }

  extend type Mutation {
    "Make or change your prediction; refused from kick-off (PREDICTION_LOCKED). share posts it as a PREDICTION kick with content as your take"
    predict(match_id: ID!, outcome: Outcome!, confidence: Float, share: Boolean, content: String): Prediction!
    "Take your prediction back before kick-off; its kick, if any, is removed too"
    withdrawPrediction(match_id: ID!): Boolean!
  }
`;
