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

  "Who wrote a kick, with what the kick card shows next to the name"
  type KickAuthor {
    id: ID!
    username: String!
    display_name: String!
    avatar_url: String
    verification: Verification
    is_verified: Boolean!
    is_premium: Boolean!
    credibility_score: Float!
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
    author: KickAuthor
    content: String
    hashtags: [String!]!
    media: [KickMedia!]!
    match_id: ID
    reply_to_id: ID
    quoted_kick: Kick
    counts: KickCounts!
    reactions: ReactionCounts!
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
