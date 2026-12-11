export const analysisTypeDefs = /* GraphQL */ `
  "Kinds of analysis board; only FORMATION so far"
  enum BoardKind {
    FORMATION
  }

  "Positions as analysts write them"
  enum SlotRole {
    GK
    LB
    CB
    RB
    LWB
    RWB
    DM
    CM
    LM
    RM
    AM
    LW
    RW
    ST
    CF
  }

  "One player. x: own goal line (0) to the opponent's (1); y: left touchline (0) to the right (1)"
  type FormationSlot {
    index: Int!
    role: SlotRole!
    x: Float!
    y: Float!
    label: String
    shirt_number: Int
  }

  "A board on an ANALYSIS kick. Today every board is a FORMATION, version 1"
  type AnalysisBoard {
    id: ID!
    kind: BoardKind!
    schema_version: Int!
    formation: String
    caption: String
    team: Team
    "The club's colour for the dots; null draws the default white"
    team_color: String
    slots: [FormationSlot!]!
  }

  "A shape fans can pick, with its starting positions"
  type FormationPreset {
    formation: String!
    slots: [FormationSlot!]!
  }

  "One player on the board you post; same meaning as FormationSlot"
  input FormationSlotInput {
    index: Int!
    role: SlotRole!
    x: Float!
    y: Float!
    label: String
    shirt_number: Int
  }

  "A formation board to post; checked on the server (VALIDATION_FAILED with details)"
  input FormationInput {
    "One of formationPresets"
    formation: String!
    "Exactly 11, one GK at index 0"
    slots: [FormationSlotInput!]!
    team_id: ID
    caption: String
  }

  extend type Kick {
    "The board behind an ANALYSIS kick"
    board: AnalysisBoard
  }

  extend type Query {
    "The shapes the formation builder offers, e.g. 4-3-3, with starting positions"
    formationPresets: [FormationPreset!]!
  }

  extend type Mutation {
    "Post a formation board as an ANALYSIS kick; content (your take) is optional. An invalid board fails with VALIDATION_FAILED and details"
    postFormation(content: String, match_id: ID, board: FormationInput!): Kick!
  }
`;
