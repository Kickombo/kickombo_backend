export const feedTypeDefs = /* GraphQL */ `
  "Which home feed"
  enum FeedKind {
    "Your kicks and those of people you follow, plus their rekicks; no replies"
    FOLLOWING
    "Following, plus kicks about your favourite teams' matches"
    FOR_YOU
    "Every kick tagged to a match being played now, replies included"
    LIVE
  }

  "A profile's tabs (Predictions has its own query: userPredictions)"
  enum ProfileTab {
    "Posts and rekicks, no replies"
    KICKS
    "Analysis posts only"
    ANALYSIS
    "Posts with photos or video"
    MEDIA
  }

  "One line of a feed: a kick, posted or rekicked"
  type FeedItem {
    "Stable for this line; use it as the list key"
    id: ID!
    kick: Kick!
    "Set when this line is a rekick"
    rekicked_by: UserSummary
    at: String!
  }

  "Newest first. Pass next_cursor as 'after' for the next page; null means the end."
  type FeedPage {
    items: [FeedItem!]!
    next_cursor: String
  }

  extend type Query {
    "FOLLOWING and FOR_YOU need a signed-in user; LIVE doesn't"
    feed(kind: FeedKind!, first: Int, after: String): FeedPage!
    "Every kick tagged to a match, replies included, newest first: the Match Hub's live thread"
    matchThread(match_id: ID!, first: Int, after: String): FeedPage!
    "A person's kicks (no replies) and rekicks: the Kicks tab of a profile"
    userKicks(user_id: ID!, tab: ProfileTab, first: Int, after: String): FeedPage!
  }
`;
