-- Feature Voting System Database Schema

-- Create database
CREATE DATABASE feature_voting_system;
\c feature_voting_system;

-- Users table
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Features table
CREATE TABLE features (
    id SERIAL PRIMARY KEY,
    title VARCHAR(200) NOT NULL,
    description TEXT,
    user_id INTEGER REFERENCES users(id),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Votes table
CREATE TABLE votes (
    id SERIAL PRIMARY KEY,
    feature_id INTEGER REFERENCES features(id) ON DELETE CASCADE,
    user_id INTEGER REFERENCES users(id),
    vote_type INTEGER CHECK (vote_type IN (1, -1)), -- 1 for upvote, -1 for downvote
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(feature_id, user_id) -- Prevent duplicate votes
);

-- Indexes for better performance
CREATE INDEX idx_features_user_id ON features(user_id);
CREATE INDEX idx_votes_feature_id ON votes(feature_id);
CREATE INDEX idx_votes_user_id ON votes(user_id);

-- Sample data
INSERT INTO users (username, email) VALUES
('john_doe', 'john@example.com'),
('jane_smith', 'jane@example.com'),
('admin', 'admin@example.com');

INSERT INTO features (title, description, user_id) VALUES
('Dark Mode Support', 'Add dark mode theme to the application', 1),
('Push Notifications', 'Implement push notifications for new features', 2),
('Offline Mode', 'Allow users to view features when offline', 1);

INSERT INTO votes (feature_id, user_id, vote_type) VALUES
(1, 2, 1),
(1, 3, 1),
(2, 1, 1),
(2, 3, -1),
(3, 2, 1); 