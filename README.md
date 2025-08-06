# Feature Voting System

A full-stack application that allows users to post feature requests and upvote others' suggestions.

## Tech Stack

- **Backend**: Node.js with Express
- **Database**: PostgreSQL
- **Frontend**: React Native (mobile app)
- **API**: RESTful API

## Features

- Post new feature requests
- Upvote/downvote features
- View all features with vote counts
- User authentication (basic)

## Project Structure

```
├── backend/          # Node.js API server
├── frontend/         # React Native mobile app
├── database/         # Database schema and migrations
├── docs/            # Documentation
└── prompts.txt      # Development prompts log
```

## Quick Start

1. **Database Setup**
   ```bash
   cd database
   # Follow PostgreSQL setup instructions
   ```

2. **Backend Setup**
   ```bash
   cd backend
   npm install
   npm start
   ```

3. **Frontend Setup**
   ```bash
   cd frontend
   npm install
   npx react-native run-android  # or run-ios
   ```

## API Endpoints

- `GET /api/features` - Get all features
- `POST /api/features` - Create new feature
- `PUT /api/features/:id/vote` - Vote on feature
- `GET /api/features/:id` - Get specific feature

## Development Notes

This project was built using AI assistance with Claude. All prompts and development decisions are documented in `prompts.txt`. 