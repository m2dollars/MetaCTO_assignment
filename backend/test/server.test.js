const request = require('supertest');
const app = require('../server');

describe('Feature Voting API', () => {
  describe('GET /health', () => {
    it('should return server status', async () => {
      const response = await request(app).get('/health');
      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('status', 'OK');
      expect(response.body).toHaveProperty('timestamp');
    });
  });

  describe('GET /api/features', () => {
    it('should return list of features', async () => {
      const response = await request(app).get('/api/features');
      expect(response.status).toBe(200);
      expect(Array.isArray(response.body)).toBe(true);
      
      if (response.body.length > 0) {
        const feature = response.body[0];
        expect(feature).toHaveProperty('id');
        expect(feature).toHaveProperty('title');
        expect(feature).toHaveProperty('description');
        expect(feature).toHaveProperty('vote_count');
      }
    });
  });

  describe('POST /api/features', () => {
    it('should create a new feature', async () => {
      const newFeature = {
        title: 'Test Feature',
        description: 'This is a test feature',
        user_id: 1
      };

      const response = await request(app)
        .post('/api/features')
        .send(newFeature);

      expect(response.status).toBe(201);
      expect(response.body).toHaveProperty('id');
      expect(response.body.title).toBe(newFeature.title);
      expect(response.body.description).toBe(newFeature.description);
    });

    it('should return 400 for missing required fields', async () => {
      const response = await request(app)
        .post('/api/features')
        .send({ title: 'Incomplete Feature' });

      expect(response.status).toBe(400);
      expect(response.body).toHaveProperty('error');
    });
  });

  describe('PUT /api/features/:id/vote', () => {
    it('should vote on a feature', async () => {
      const voteData = {
        user_id: 1,
        vote_type: 1
      };

      const response = await request(app)
        .put('/api/features/1/vote')
        .send(voteData);

      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty('feature_id', 1);
      expect(response.body).toHaveProperty('user_id', 1);
      expect(response.body).toHaveProperty('vote_type', 1);
    });

    it('should return 400 for invalid vote type', async () => {
      const response = await request(app)
        .put('/api/features/1/vote')
        .send({
          user_id: 1,
          vote_type: 2 // Invalid vote type
        });

      expect(response.status).toBe(400);
      expect(response.body).toHaveProperty('error');
    });
  });

  describe('GET /api/users', () => {
    it('should return list of users', async () => {
      const response = await request(app).get('/api/users');
      expect(response.status).toBe(200);
      expect(Array.isArray(response.body)).toBe(true);
      
      if (response.body.length > 0) {
        const user = response.body[0];
        expect(user).toHaveProperty('id');
        expect(user).toHaveProperty('username');
        expect(user).toHaveProperty('email');
      }
    });
  });
}); 