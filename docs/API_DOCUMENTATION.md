# API Documentation

## Base URL
```
http://localhost:3000/api
```

## Authentication
Currently, the API uses basic user_id authentication. In a production environment, implement proper JWT or session-based authentication.

## Endpoints

### Health Check
```
GET /health
```
Returns server status and timestamp.

**Response:**
```json
{
  "status": "OK",
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

### Features

#### Get All Features
```
GET /api/features
```
Returns all features with vote counts and author information.

**Response:**
```json
[
  {
    "id": 1,
    "title": "Dark Mode Support",
    "description": "Add dark mode theme to the application",
    "created_at": "2024-01-15T10:30:00.000Z",
    "author": "john_doe",
    "vote_count": 2,
    "total_votes": 2
  }
]
```

#### Get Specific Feature
```
GET /api/features/:id
```
Returns detailed information about a specific feature.

**Parameters:**
- `id` (path): Feature ID

**Response:**
```json
{
  "id": 1,
  "title": "Dark Mode Support",
  "description": "Add dark mode theme to the application",
  "created_at": "2024-01-15T10:30:00.000Z",
  "author": "john_doe",
  "vote_count": 2,
  "total_votes": 2
}
```

**Error Responses:**
- `404`: Feature not found

#### Create Feature
```
POST /api/features
```
Creates a new feature request.

**Request Body:**
```json
{
  "title": "New Feature",
  "description": "Description of the feature",
  "user_id": 1
}
```

**Response:**
```json
{
  "id": 4,
  "title": "New Feature",
  "description": "Description of the feature",
  "created_at": "2024-01-15T10:30:00.000Z",
  "user_id": 1
}
```

**Error Responses:**
- `400`: Missing required fields

#### Vote on Feature
```
PUT /api/features/:id/vote
```
Votes on a feature (upvote or downvote).

**Parameters:**
- `id` (path): Feature ID

**Request Body:**
```json
{
  "user_id": 1,
  "vote_type": 1  // 1 for upvote, -1 for downvote
}
```

**Response:**
```json
{
  "id": 1,
  "feature_id": 1,
  "user_id": 1,
  "vote_type": 1
}
```

**Error Responses:**
- `400`: Invalid vote_type or missing user_id
- `404`: Feature or user not found

### Users

#### Get All Users
```
GET /api/users
```
Returns all users.

**Response:**
```json
[
  {
    "id": 1,
    "username": "john_doe",
    "email": "john@example.com",
    "created_at": "2024-01-15T10:30:00.000Z"
  }
]
```

#### Create User
```
POST /api/users
```
Creates a new user.

**Request Body:**
```json
{
  "username": "new_user",
  "email": "new@example.com"
}
```

**Response:**
```json
{
  "id": 4,
  "username": "new_user",
  "email": "new@example.com",
  "created_at": "2024-01-15T10:30:00.000Z"
}
```

## Error Handling

All endpoints return consistent error responses:

```json
{
  "error": "Error message"
}
```

Common HTTP status codes:
- `200`: Success
- `201`: Created
- `400`: Bad Request
- `404`: Not Found
- `500`: Internal Server Error

## Rate Limiting

The API implements rate limiting:
- 100 requests per 15 minutes per IP address
- Exceeded limits return 429 status code

## CORS

The API supports CORS for cross-origin requests from the React Native app.

## Database Queries

The API uses parameterized queries to prevent SQL injection and includes proper error handling for database operations. 