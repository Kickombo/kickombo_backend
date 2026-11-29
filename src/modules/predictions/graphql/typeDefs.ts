export const predictionTypeDefs = /* GraphQL */ `
  enum Outcome {
    HOME_WIN
    DRAW
    AWAY_WIN
  }

  type Prediction {
    id: ID!
    match_id: ID!
    outcome: Outcome!
    "0 to 1; shown on the prediction card, doesn't change points"
    confidence: Float!
    "null until the match is settled"
    is_correct: Boolean
    points: Int
    settled_at: String
    created_at: String!
  }

  extend type Match {
    "Your prediction on this match; null when you haven't made one or are signed out"
    my_prediction: Prediction
  }

  extend type Mutation {
    "Make or change your prediction; refused from kick-off (PREDICTION_LOCKED)"
    predict(match_id: ID!, outcome: Outcome!, confidence: Float): Prediction!
    "Take your prediction back before kick-off"
    withdrawPrediction(match_id: ID!): Boolean!
  }
`;
