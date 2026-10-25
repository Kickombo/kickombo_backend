# 📄 Product Requirements Document (PRD) - V1

## Product Name: Kickombo

## ⚽️ Core Concept: "X for Soccer"

A social media platform where soccer fans, analysts, and casual viewers post and share content ("Kicks") centered around matches, players, and theories.

## 🧭 Overview

### Objective:

To build a soccer-centric social media platform where users share content (Kicks), engage in analytical discussions, and predict or comment on matches using rich tools.

### Target Users:

- Soccer fans (casual to hardcore)
- Tactical analysts
- Journalists and pundits
- Fantasy league players
- Scouts and professionals

## 🧱 Fundamental Features

### 1. Kicks & Rekicks

- Users post "Kicks" (text, images, videos, PDFs)
- Others can "Rekick" (like retweeting)
- Add hashtags (e.g., #EPL, #Messi, #MUNvsLIV) to classify content

### 2. Match Analysis Kicks

- Kicks that are formatted specially to allow:
  - Tactical diagrams (drag & drop formations like 4-3-3, 3-5-2)
  - Annotated pitch tools (draw on field, show heatmaps)
  - Video timestamp tagging (highlight goals, fouls)
  - Strategy breakdowns (e.g., attacking lanes, pressing systems)
  - AI-assist or templates to build analysis easily

### 3. Prediction Engine

- Let users make predictions with confidence levels
- Community aggregates prediction data into charts
- Track who gets predictions right (leaderboards, credibility score)

### 4. Head-to-Head Tool

- Compare any two clubs or players
- See past encounters, stats, lineups, historical win/loss data
- Users can embed this into their Kicks

## 👥 User Engagement Features

- Profiles: Show favorite clubs, leagues, prediction accuracy, analysis type
- Clubs & Players Pages: All content tagged with that team/player appears here
- Reactions: Not just likes — "Agree", "Disagree", "Hot Take", etc.
- Spaces/Talks: Host live discussion rooms during matches or post-match

## 🧠 Advanced/Unique Features

- AI Match Insight Assistant: Help users generate visual or text insights
- PDF Kick Integration: Upload tactical reports, presentations
- Data APIs Integration: Pull real-time or historical match stats (e.g., Opta, SportRadar)
- Video Kicks: Add match clips and draw/analyze over them

## 🎯 Key Features

### 1. Kicks (Posts)

- **Types:** Text, images, videos, PDFs
- **Special Kicks:**
  - Tactical analysis
  - Match predictions
  - Formation visualizations

### 2. Rekicks

- Similar to retweet/share
- Optionally add commentary

### 3. Analytics Features

- Lineup builder with standard formations
- Match dashboards (team stats, players, heatmaps)
- Head-to-head (team or player comparisons)
- Prediction engine with outcome odds
- Rich soccer field annotation tool

### 4. User Profiles

- Bio, favorite teams, credibility (score based on accurate predictions or engagements)
- Kick history and analytical content

### 5. Feeds & Discovery

- Personalized feed: Based on followed clubs/players/tags
- Trending: Live matches, hot takes, upcoming games
- Explore: New clubs, users, formations

### 6. Match Hub

- Live match threads (community analysis, updates)
- Link live scores via API (e.g., from SportRadar, API-Football)
- Post-match debates

### 7. Spaces / Audio Rooms (Future)

- Live discussions with analysts and fans

## 📱 UI/UX Concept

- Mobile-first, Twitter-style feed
- Tabs for:
  - For You (based on followed teams, interests)
  - Live Now (live match threads, analysis)
  - Kicks (global timeline)
  - Explore (trending matches, players, formations)
- Simple creation tools for drawing on soccer fields and making lineup visuals

## 🚀 Step 1: MVP Feature Scope

We'll focus on just enough to make the app functional, engaging, and testable with early users.

### ✅ MVP Features:

- User Registration/Login
- Kicks (text + image + video + PDF support)
- Rekicks (basic sharing of Kicks)
- Match Listing (Upcoming & Completed)
- Prediction Kicks (basic win/draw/lose prediction per match)
- User Profiles (with favorite teams, credibility score)
- Formation Board (basic analysis tool: fans post their formation as a Kick)

The full MVP scope (follow, replies, reactions, feeds, notifications, safety) and what is postponed are in [mvp-implementation-guide.md](mvp-implementation-guide.md).

## 🔭 Analysis Tool Vision (recorded 2026-10-25)

The long-term goal is a **powerful visual analysis tool that real sports analysts use to build and share their analysis**. The MVP ships only its first slice, the Formation Board, so fans can post their formations from day one. The richer tool (annotated pitch, phase-of-play boards, video telestration, heatmaps, templates and AI assistance, PDF reports) is integrated afterwards on the same data model, so nothing posted in the MVP has to be migrated.

## 🔧 Tech Stack (Suggested)

### Frontend:

- React (or Next.js for SSR)
- Tailwind CSS
- Zustand or Redux (for global state)
- WebSockets (live updates)

### Backend:

- Node.js + Express (or NestJS for structure)
- PostgreSQL (relational data + JSON support)
- Redis (caching, live feed delivery)
- Prisma ORM

### Storage:

- Cloudinary/S3 for media
- Supabase for real-time if preferred

### APIs:

- API-Football, SportRadar (match data, player stats)

## 🔐 Security & Moderation

- Auth via JWT + OAuth (Google, Twitter)
- Role-based moderation (admin, moderator, user). Premium (paid) and Verified (earned badge) are separate from roles
- Content flagging, trust score
- Verified analysts, scout profiles
- Flag system for spam/bad takes
- Moderation tools and report abuse

## 📊 Monetization (Phase 2+)

- Creator subscription tiers
- Ad slots for gear or apps
- Premium analytics tools
- Premium accounts with deep analytics tools
- Affiliate match ticket links or fantasy leagues
- Creator monetization for verified analysts
- Sponsored Kicks (by gear, clubs, apps)
