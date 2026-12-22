const request = require('supertest');
const mongoose = require('mongoose');
const app = require('../server');

describe('FoodBridge API - Core Route & Security Tests', () => {
  it('GET /api/health should return 200 OK', async () => {
    const res = await request(app).get('/api/health');
    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
    expect(res.body.message).toBe('FoodBridge API is running');
  });

  it('GET /api/unknown-route should return 404 Not Found', async () => {
    const res = await request(app).get('/api/unknown-route');
    expect(res.statusCode).toBe(404);
    expect(res.body.success).toBe(false);
  });

  it('POST /api/auth/register should reject missing fields with 400', async () => {
    const res = await request(app).post('/api/auth/register').send({
      email: 'incomplete@example.com',
    });
    expect(res.statusCode).toBe(400);
    expect(res.body.success).toBe(false);
  });

  it('POST /api/auth/register should block public admin registration with 400', async () => {
    const res = await request(app).post('/api/auth/register').send({
      name: 'Fake Admin',
      email: 'fakeadmin@example.com',
      password: 'password123',
      phone: '9876543210',
      address: '123 Street',
      role: 'admin',
    });
    expect(res.statusCode).toBe(400);
    expect(res.body.message).toMatch(/donor.*receiver/i);
  });

  it('POST /api/auth/login should reject missing credentials with 400', async () => {
    const res = await request(app).post('/api/auth/login').send({});
    expect(res.statusCode).toBe(400);
  });

  it('POST /api/auth/login should return 429 after exceeding rate limit', async () => {
    let lastRes;
    for (let i = 0; i < 22; i += 1) {
      lastRes = await request(app).post('/api/auth/login').send({});
    }
    expect(lastRes.statusCode).toBe(429);
    expect(lastRes.body.success).toBe(false);
  });

  it('Protected routes should return 401 when no JWT token is provided', async () => {
    const responses = await Promise.all([
      request(app).get('/api/auth/profile'),
      request(app).put('/api/auth/profile').send({}),
      request(app).post('/api/donations').send({}),
      request(app).get('/api/donations/my-donations'),
      request(app).post('/api/requests').send({}),
      request(app).get('/api/requests/my-requests'),
      request(app).get('/api/requests/received'),
      request(app).get('/api/admin/dashboard'),
      request(app).get('/api/admin/users'),
    ]);

    responses.forEach((res) => {
      expect(res.statusCode).toBe(401);
      expect(res.body.success).toBe(false);
    });
  });

  afterAll(async () => {
    if (mongoose.connection.readyState !== 0) {
      await mongoose.connection.close();
    }
  });
});
