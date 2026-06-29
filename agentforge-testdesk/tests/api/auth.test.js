import { describe, it, expect } from 'vitest';
import request from 'supertest';
import { app } from '../../backend/server.js';

describe('Auth API', () => {
  it('POST /api/login with username admin should succeed', async () => {
    const res = await request(app)
      .post('/api/login')
      .send({ username: 'admin', password: 'admin123' });

    expect(res.status).toBe(200);
    expect(res.body.ok).toBe(true);
    expect(res.body.user).toEqual({ username: 'admin', role: 'admin' });
    expect(res.body.token).toBe('fake-admin-token');
  });

  it('POST /api/login with email works with current backend behavior', async () => {
    const res = await request(app)
      .post('/api/login')
      .send({ username: 'admin@testdesk.local', password: 'admin123' });

    expect(res.status).toBe(200);
    expect(res.body.ok).toBe(true);
    expect(res.body.user.username).toBe('admin');
  });

  it('POST /api/login rejects invalid credentials', async () => {
    const res = await request(app)
      .post('/api/login')
      .send({ username: 'admin', password: 'wrong' });

    expect(res.status).toBe(401);
    expect(res.body.ok).toBe(false);
  });
});
