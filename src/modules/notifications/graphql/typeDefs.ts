export const notificationTypeDefs = /* GraphQL */ `
  "What happened"
  enum NotificationType {
    FOLLOW
    REPLY
    REKICK
    QUOTE
    REACTION
    MENTION
    PREDICTION_SETTLED
  }

  "ALL, or MENTIONS (mentions and replies)"
  enum NotificationFilter {
    ALL
    MENTIONS
  }

  "Something that happened that concerns you"
  type Notification {
    id: ID!
    type: NotificationType!
    "Who did it; null for PREDICTION_SETTLED"
    actor: UserSummary
    "The kick it's about (REPLY, QUOTE and MENTION: the new kick; REKICK and REACTION: yours)"
    kick: Kick
    "PREDICTION_SETTLED: the match; your result is its my_prediction"
    match: Match
    "REACTION: which one"
    reaction: ReactionType
    read: Boolean!
    created_at: String!
  }

  "Newest first. Pass next_cursor as 'after'; null means the end."
  type NotificationPage {
    items: [Notification!]!
    next_cursor: String
  }

  extend type Query {
    "Your notifications, newest first"
    notifications(filter: NotificationFilter, first: Int, after: String): NotificationPage!
    "How many of your notifications are unread: the badge. Subscribe to notificationAdded to keep it live"
    unreadNotificationCount: Int!
  }

  extend type Mutation {
    "Marks all your notifications read; returns how many were unread"
    markNotificationsRead: Int!
  }

  extend type Subscription {
    "Each new notification for you, as it happens"
    notificationAdded: Notification!
  }
`;
