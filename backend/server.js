const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const { Pool } = require('pg');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Database connection
const pool = new Pool({
  user: process.env.DB_USER || 'postgres',
  host: process.env.DB_HOST || 'localhost',
  database: process.env.DB_NAME || 'feature_voting_system',
  password: process.env.DB_PASSWORD || 'password',
  port: process.env.DB_PORT || 5432,
});

// Middleware
app.use(helmet());
app.use(cors());
app.use(express.json());

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});
app.use(limiter);

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Get all features with vote counts
app.get('/api/features', async (req, res) => {
  try {
    const query = `
      SELECT 
        f.id,
        f.title,
        f.description,
        f.created_at,
        u.username as author,
        COALESCE(SUM(v.vote_type), 0) as vote_count,
        COUNT(v.id) as total_votes
      FROM features f
      LEFT JOIN users u ON f.user_id = u.id
      LEFT JOIN votes v ON f.id = v.feature_id
      GROUP BY f.id, f.title, f.description, f.created_at, u.username
      ORDER BY f.created_at DESC
    `;
    
    const result = await pool.query(query);
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching features:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get specific feature
app.get('/api/features/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const query = `
      SELECT 
        f.id,
        f.title,
        f.description,
        f.created_at,
        u.username as author,
        COALESCE(SUM(v.vote_type), 0) as vote_count,
        COUNT(v.id) as total_votes
      FROM features f
      LEFT JOIN users u ON f.user_id = u.id
      LEFT JOIN votes v ON f.id = v.feature_id
      WHERE f.id = $1
      GROUP BY f.id, f.title, f.description, f.created_at, u.username
    `;
    
    const result = await pool.query(query, [id]);
    
    if (result.rows.length === 0) {
      return res.status(404).json({ error: 'Feature not found' });
    }
    
    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error fetching feature:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Create new feature
app.post('/api/features', async (req, res) => {
  try {
    const { title, description, user_id } = req.body;
    
    if (!title || !description || !user_id) {
      return res.status(400).json({ error: 'Title, description, and user_id are required' });
    }
    
    const query = `
      INSERT INTO features (title, description, user_id)
      VALUES ($1, $2, $3)
      RETURNING id, title, description, created_at, user_id
    `;
    
    const result = await pool.query(query, [title, description, user_id]);
    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Error creating feature:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Vote on feature
app.put('/api/features/:id/vote', async (req, res) => {
  try {
    const { id } = req.params;
    const { user_id, vote_type } = req.body;
    
    if (!user_id || !vote_type || ![1, -1].includes(vote_type)) {
      return res.status(400).json({ error: 'user_id and vote_type (1 or -1) are required' });
    }
    
    // Check if feature exists
    const featureCheck = await pool.query('SELECT id FROM features WHERE id = $1', [id]);
    if (featureCheck.rows.length === 0) {
      return res.status(404).json({ error: 'Feature not found' });
    }
    
    // Check if user exists
    const userCheck = await pool.query('SELECT id FROM users WHERE id = $1', [user_id]);
    if (userCheck.rows.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }
    
    // Insert or update vote
    const query = `
      INSERT INTO votes (feature_id, user_id, vote_type)
      VALUES ($1, $2, $3)
      ON CONFLICT (feature_id, user_id)
      DO UPDATE SET vote_type = $3, created_at = CURRENT_TIMESTAMP
      RETURNING id, feature_id, user_id, vote_type
    `;
    
    const result = await pool.query(query, [id, user_id, vote_type]);
    res.json(result.rows[0]);
  } catch (error) {
    console.error('Error voting on feature:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get users
app.get('/api/users', async (req, res) => {
  try {
    const query = 'SELECT id, username, email, created_at FROM users ORDER BY created_at DESC';
    const result = await pool.query(query);
    res.json(result.rows);
  } catch (error) {
    console.error('Error fetching users:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Create user
app.post('/api/users', async (req, res) => {
  try {
    const { username, email } = req.body;
    
    if (!username || !email) {
      return res.status(400).json({ error: 'Username and email are required' });
    }
    
    const query = `
      INSERT INTO users (username, email)
      VALUES ($1, $2)
      RETURNING id, username, email, created_at
    `;
    
    const result = await pool.query(query, [username, email]);
    res.status(201).json(result.rows[0]);
  } catch (error) {
    console.error('Error creating user:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something broke!' });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: 'Endpoint not found' });
});

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Health check: http://localhost:${PORT}/health`);
});

module.exports = app; 