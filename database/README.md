# Database Setup

This directory contains the database schema and setup instructions for the Feature Voting System.

## Prerequisites

- PostgreSQL installed and running
- psql command-line tool available

## Setup Instructions

1. **Install PostgreSQL** (if not already installed)
   - Windows: Download from https://www.postgresql.org/download/windows/
   - macOS: `brew install postgresql`
   - Linux: `sudo apt-get install postgresql postgresql-contrib`

2. **Start PostgreSQL service**
   - Windows: PostgreSQL service should start automatically
   - macOS: `brew services start postgresql`
   - Linux: `sudo systemctl start postgresql`

3. **Create the database**
   ```bash
   psql -U postgres -f schema.sql
   ```

4. **Verify the setup**
   ```bash
   psql -U postgres -d feature_voting_system -c "SELECT * FROM features;"
   ```

## Database Schema

### Tables

1. **users** - User accounts
   - id (SERIAL PRIMARY KEY)
   - username (VARCHAR(50) UNIQUE)
   - email (VARCHAR(100) UNIQUE)
   - created_at (TIMESTAMP)

2. **features** - Feature requests
   - id (SERIAL PRIMARY KEY)
   - title (VARCHAR(200))
   - description (TEXT)
   - user_id (INTEGER REFERENCES users)
   - created_at (TIMESTAMP)
   - updated_at (TIMESTAMP)

3. **votes** - User votes on features
   - id (SERIAL PRIMARY KEY)
   - feature_id (INTEGER REFERENCES features)
   - user_id (INTEGER REFERENCES users)
   - vote_type (INTEGER: 1 for upvote, -1 for downvote)
   - created_at (TIMESTAMP)

### Sample Data

The schema includes sample data:
- 3 users (john_doe, jane_smith, admin)
- 3 features (Dark Mode, Push Notifications, Offline Mode)
- 5 votes across the features

## Environment Variables

Set these environment variables in your backend `.env` file:

```
DB_USER=postgres
DB_HOST=localhost
DB_NAME=feature_voting_system
DB_PASSWORD=your_password
DB_PORT=5432
```

## Troubleshooting

1. **Connection refused**: Make sure PostgreSQL is running
2. **Authentication failed**: Check your password in the .env file
3. **Database doesn't exist**: Run the schema.sql file again 