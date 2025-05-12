# SoccerVerse MVP Implementation Guide

## Overview

This document outlines the Minimum Viable Product (MVP) features for SoccerVerse as defined in the PRD, along with implementation guidance and current status.

## MVP Features

According to the PRD document, the MVP includes:

```markdown
### ✅ MVP Features:

- User Registration/Login
- Kicks (text + image + video + PDF support)
- Rekicks (basic sharing of Kicks)
- Match Listing (Upcoming & Completed)
- Prediction Kicks (basic win/draw/lose prediction per match)
- User Profiles (with favorite teams, credibility score)
```

## Implementation Status and Requirements

### 1. User Registration/Login

**Requirements:**
- User authentication system
- Registration endpoints
- Login endpoints
- JWT token management
- Email/phone verification

**Implementation Steps:**
1. Complete Prisma User model
2. Implement authentication controllers
3. Create JWT middleware
4. Set up email/SMS verification services
5. Create REST endpoints for auth flow

**Current Status:** Basic structure in place, implementation needed

### 2. Kicks (Content Creation)

**Requirements:**
- Data models for Kicks (posts)
- Endpoints to create, read, update, delete Kicks
- Media handling for images, videos, PDFs
- Storage solution for media files

**Implementation Steps:**
1. Define Kick model in Prisma schema
2. Create REST endpoints for CRUD operations
3. Implement media upload and storage
4. Add GraphQL resolvers for Kick queries

**Current Status:** Not implemented

### 3. Rekicks (Content Sharing)

**Requirements:**
- Data models for Rekicks (shares)
- Relationship between Kicks and Rekicks
- Endpoints to create and manage Rekicks

**Implementation Steps:**
1. Define Rekick model in Prisma schema
2. Create relationship with Kick model
3. Implement REST endpoints for Rekicks
4. Add GraphQL resolvers for Rekick operations

**Current Status:** Not implemented

### 4. Match Listing (Upcoming & Completed)

**Requirements:**
- Data models for Matches
- Integration with soccer data APIs
- Endpoints to list matches by status

**Implementation Steps:**
1. Define Match model in Prisma schema
2. Implement external API integration service
3. Create data sync mechanism
4. Add REST endpoints for match listing
5. Implement GraphQL resolvers for match queries

**Current Status:** Not implemented

### 5. Prediction Kicks (Match Predictions)

**Requirements:**
- Data models for Predictions
- Relationship between Users, Matches, and Predictions
- Logic to calculate prediction accuracy
- Endpoints to create and manage predictions

**Implementation Steps:**
1. Define Prediction model in Prisma schema
2. Create relationships with User and Match models
3. Implement prediction accuracy calculation
4. Add REST endpoints for predictions
5. Create GraphQL resolvers for prediction operations

**Current Status:** Not implemented

### 6. User Profiles

**Requirements:**
- Extended user data models
- Favorite teams relationship
- Credibility score calculation
- Profile management endpoints

**Implementation Steps:**
1. Extend User model with profile fields
2. Define Team model and relationship
3. Implement credibility score logic
4. Create profile management endpoints
5. Add GraphQL resolvers for profile queries

**Current Status:** Basic user interface defined, implementation needed

## Prisma Schema Design

Here's a suggested Prisma schema design for the MVP features:

```prisma
model User {
  id              String       @id @default(uuid())
  email           String       @unique
  phone           String?      @unique
  username        String       @unique
  password        String
  role            Role         @default(REGULAR)
  isVerified      Boolean      @default(false)
  createdAt       DateTime     @default(now())
  updatedAt       DateTime     @updatedAt
  profile         Profile?
  kicks           Kick[]
  rekicks         Rekick[]
  predictions     Prediction[]
  favoriteTeams   TeamUser[]
  credibilityScore Float        @default(0)
}

model Profile {
  id          String   @id @default(uuid())
  userId      String   @unique
  user        User     @relation(fields: [userId], references: [id])
  bio         String?
  avatarUrl   String?
  coverUrl    String?
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
}

model Kick {
  id          String    @id @default(uuid())
  content     String
  authorId    String
  author      User      @relation(fields: [authorId], references: [id])
  mediaUrls   String[]
  hashtags    String[]
  createdAt   DateTime  @default(now())
  updatedAt   DateTime  @updatedAt
  rekicks     Rekick[]
  isPrediction Boolean  @default(false)
  matchId     String?
  match       Match?    @relation(fields: [matchId], references: [id])
}

model Rekick {
  id          String   @id @default(uuid())
  kickId      String
  kick        Kick     @relation(fields: [kickId], references: [id])
  userId      String
  user        User     @relation(fields: [userId], references: [id])
  comment     String?
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt
}

model Match {
  id          String       @id @default(uuid())
  externalId  String?      @unique
  homeTeamId  String
  homeTeam    Team         @relation("HomeTeam", fields: [homeTeamId], references: [id])
  awayTeamId  String
  awayTeam    Team         @relation("AwayTeam", fields: [awayTeamId], references: [id])
  startTime   DateTime
  status      MatchStatus  @default(UPCOMING)
  homeScore   Int?
  awayScore   Int?
  createdAt   DateTime     @default(now())
  updatedAt   DateTime     @updatedAt
  predictions Prediction[]
  kicks       Kick[]
}

model Team {
  id          String     @id @default(uuid())
  name        String
  logoUrl     String?
  externalId  String?    @unique
  homeMatches Match[]    @relation("HomeTeam")
  awayMatches Match[]    @relation("AwayTeam")
  fans        TeamUser[]
  createdAt   DateTime   @default(now())
  updatedAt   DateTime   @updatedAt
}

model TeamUser {
  teamId      String
  team        Team      @relation(fields: [teamId], references: [id])
  userId      String
  user        User      @relation(fields: [userId], references: [id])
  createdAt   DateTime  @default(now())

  @@id([teamId, userId])
}

model Prediction {
  id          String            @id @default(uuid())
  userId      String
  user        User              @relation(fields: [userId], references: [id])
  matchId     String
  match       Match             @relation(fields: [matchId], references: [id])
  outcome     PredictionOutcome
  confidence  Float             @default(1.0)
  isCorrect   Boolean?
  createdAt   DateTime          @default(now())
  updatedAt   DateTime          @updatedAt
}

enum Role {
  ADMIN
  VERIFIED
  REGULAR
}

enum MatchStatus {
  UPCOMING
  LIVE
  COMPLETED
  CANCELLED
}

enum PredictionOutcome {
  HOME_WIN
  AWAY_WIN
  DRAW
}
```

## API Implementation Strategy

### GraphQL Schema

For the GraphQL implementation, start with this basic schema:

```graphql
type Query {
  me: User
  user(id: ID!): User
  kick(id: ID!): Kick
  kicks(limit: Int, offset: Int): [Kick!]!
  match(id: ID!): Match
  upcomingMatches(limit: Int): [Match!]!
  completedMatches(limit: Int): [Match!]!
}

type Mutation {
  createKick(content: String!, mediaUrls: [String], hashtags: [String]): Kick!
  rekick(kickId: ID!, comment: String): Rekick!
  makePrediction(matchId: ID!, outcome: PredictionOutcome!, confidence: Float): Prediction!
  updateProfile(bio: String, favoriteTeams: [ID!]): User!
}

type Subscription {
  matchUpdated(matchId: ID!): Match!
}
```

### REST Endpoints

For the REST API implementation, start with these endpoints:

```
# Authentication
POST /api/users/register
POST /api/users/login
POST /api/users/verify
GET /api/users/me

# Kicks
GET /api/kicks
POST /api/kicks
GET /api/kicks/:id
PUT /api/kicks/:id
DELETE /api/kicks/:id

# Rekicks
POST /api/rekicks
DELETE /api/rekicks/:id

# Matches
GET /api/matches
GET /api/matches/:id
GET /api/matches/upcoming
GET /api/matches/completed

# Predictions
POST /api/predictions
GET /api/predictions/user/:userId
GET /api/predictions/match/:matchId

# Media
POST /api/media/upload
```

## Next Steps

1. Complete the Prisma schema with all required models
2. Implement user authentication and verification flows
3. Create REST endpoints for all MVP features
4. Implement GraphQL resolvers for complex data requirements
5. Set up media handling for Kicks
6. Integrate with soccer data APIs for match information
7. Implement prediction and credibility score logic
