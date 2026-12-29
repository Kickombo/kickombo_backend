export const kickTypeDefs = /* GraphQL */ `
  "STANDARD: a post. PREDICTION: posted with a pick (see prediction). ANALYSIS: posted with a formation board (see board)"
  enum KickType {
    STANDARD
    PREDICTION
    ANALYSIS
  }

  "A photo or a video"
  enum MediaKind {
    IMAGE
    VIDEO
  }

  "A photo or video on a kick, in the order it was attached"
  type KickMedia {
    id: ID!
    kind: MediaKind!
    url: String!
    mime_type: String!
    width: Int
    height: Int
    duration_ms: Int
  }

  "How often a kick was replied to, rekicked, quoted and reacted to"
  type KickCounts {
    replies: Int!
    rekicks: Int!
    quotes: Int!
    reactions: Int!
  }

  "One reaction per person per kick. You can't give your own kick HOT_TAKE (KICK_OWN_HOT_TAKE)"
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

  "A kick with the kicks it replies to (up to 10 by default, a setting) and a page of its replies"
  type Thread {
    kick: Kick!
    "The kicks above it, oldest first"
    ancestors: [Kick!]!
    replies: KickPage!
  }

  "Needs content or media (KICK_EMPTY); content up to 500 characters by default, a setting (KICK_TOO_LONG)"
  input CreateKickInput {
    content: String
    "Uploaded and confirmed through REST /api/media first"
    media_ids: [ID!]
    "Tags the kick to a match: it shows in the Match Hub's live thread"
    match_id: ID
    "Makes it a reply to that kick"
    reply_to_id: ID
    "Quotes that kick"
    quoted_kick_id: ID
  }

  extend type Query {
    "One kick; null when there is no such kick"
    kick(id: ID!): Kick
    "A kick's page: the kick, what it replies to, and its replies (first: page size, default 20, at most 50). KICK_NOT_FOUND when missing"
    thread(id: ID!, first: Int, after: String): Thread!
  }

  extend type Subscription {
    "New kicks tagged to this match, as they are posted: the Match Hub's live thread"
    liveThreadKick(match_id: ID!): Kick!
  }

  extend type Mutation {
    "Post a kick, a reply or a quote. Mentions (@username) notify people. Rate limited (RATE_LIMITED)"
    createKick(input: CreateKickInput!): Kick!
    "Delete your own kick (AUTH_FORBIDDEN for anyone else's). It keeps its place in threads as deleted"
    deleteKick(id: ID!): Boolean!
    "Set or change your one reaction on a kick; repeating it changes nothing"
    react(kick_id: ID!, type: ReactionType!): Kick!
    "Remove your reaction; repeating it changes nothing"
    unreact(kick_id: ID!): Kick!
    "Share a kick to your followers' feeds; repeating it changes nothing"
    rekick(kick_id: ID!): Kick!
    "Take your rekick back; repeating it changes nothing"
    undoRekick(kick_id: ID!): Kick!
  }
`;
