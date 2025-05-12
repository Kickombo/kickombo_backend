# SoccerVerse Database Seeding

This directory contains the seed script for populating the SoccerVerse database with initial data for development purposes.

## Seed Data Overview

The seed script creates the following data:

1. **Users**:
   - Admin user
   - Verified user
   - Regular users

2. **Teams**:
   - Premier League teams with logos

3. **Matches**:
   - Upcoming matches
   - Live match
   - Completed matches

4. **Content**:
   - Kicks (posts)
   - Rekicks (reposts/comments)
   - Predictions

## Running the Seed Script

To run the seed script and populate your database:

```bash
# Make sure your database is running first
npm run seed
# or
yarn seed
```

You can also reset your database and run the seed script in one command:

```bash
# This will drop all tables, run migrations, and seed the database
npm run db:reset
# or
yarn db:reset
```

## Customizing Seed Data

To modify the seed data, edit the `prisma/seed.ts` file. The seed script is organized into classes for each entity type:

- `UserSeeder`: Creates users and profiles
- `TeamSeeder`: Creates soccer teams
- `MatchSeeder`: Creates matches between teams
- `ContentSeeder`: Creates kicks and rekicks
- `PredictionSeeder`: Creates match predictions

Each seeder class extends the `BaseSeeder` abstract class and implements the `seed()` method.

## OOP Structure

The seed script follows object-oriented programming principles:

- Abstract base class with common functionality
- Specialized seeder classes for each entity type
- Main orchestrator class that runs all seeders in sequence

This structure makes it easy to add new seeders or modify existing ones without affecting the rest of the code.
