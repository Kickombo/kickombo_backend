export const kickTypeDefs = /* GraphQL */ `
  enum KickType {
    STANDARD
    PREDICTION
    ANALYSIS
  }

  enum MediaKind {
    IMAGE
    VIDEO
  }

  type KickMedia {
    id: ID!
    kind: MediaKind!
    url: String!
    mime_type: String!
    width: Int
    height: Int
    duration_ms: Int
  }

  type KickCounts {
    replies: Int!
    rekicks: Int!
    quotes: Int!
    reactions: Int!
  }

  enum ReactionType {
    LIKE
    AGREE
    DISAGREE
    HOT_TAKE
  }

  "What the signed-in viewer did with a kick"
  type KickViewerState {
    reaction: ReactionType
    rekicked: Boolean!
  }

  "Reactions by type, for the Agree / Disagree / Hot take buttons"
  type ReactionCounts {
    like: Int!
    agree: Int!
    disagree: Int!
    hot_take: Int!
  }

  """
  A kick. A deleted kick keeps its place in threads: deleted is true and
  author, content and media are empty.
  """
  type Kick {
    id: ID!
    type: KickType!
    deleted: Boolean!
    author: UserSummary
    content: String
    hashtags: [String!]!
    media: [KickMedia!]!
    match_id: ID
    reply_to_id: ID
    quoted_kick: Kick
    counts: KickCounts!
    reactions: ReactionCounts!
    "Decided by the community: 0 none, 1 Hot take, 2 Heating up, 3 On fire"
    heat: Int!
    "Null when signed out"
    viewer: KickViewerState
    created_at: String!
  }

  "Newest first. Pass next_cursor as 'after' for the next page; null means the end."
  type KickPage {
    items: [Kick!]!
    next_cursor: String
  }

  type Thread {
    kick: Kick!
    "The kicks above it, oldest first"
    ancestors: [Kick!]!
    replies: KickPage!
  }

  input CreateKickInput {
    content: String
    "Uploaded and confirmed through REST /api/media first"
    media_ids: [ID!]
    match_id: ID
    reply_to_id: ID
    quoted_kick_id: ID
  }

  extend type Query {
    kick(id: ID!): Kick
    thread(id: ID!, first: Int, after: String): Thread!
  }

  extend type Subscription {
    "New kicks tagged to this match, as they are posted: the Match Hub's live thread"
    liveThreadKick(match_id: ID!): Kick!
  }

  extend type Mutation {
    createKick(input: CreateKickInput!): Kick!
    deleteKick(id: ID!): Boolean!
    "Set or change your one reaction on a kick; repeating it changes nothing"
    react(kick_id: ID!, type: ReactionType!): Kick!
    unreact(kick_id: ID!): Kick!
    rekick(kick_id: ID!): Kick!
    undoRekick(kick_id: ID!): Kick!
  }
`;
