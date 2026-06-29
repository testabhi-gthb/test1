import { describe, it, expect, beforeEach } from 'vitest';
import request from 'supertest';
import { app } from '../../backend/server.js';
import { resetTickets } from '../../backend/services/ticketService.js';

const AGENT_TOKEN = 'fake-agent-token';

describe('Metrics API', () => {
  beforeEach(() => {
    resetTickets();
  });

  it('GET /api/metrics returns dashboard counts', async () => {
    const res = await request(app)
      .get('/api/metrics')
      .set('Authorization', `Bearer ${AGENT_TOKEN}`);

    expect(res.status).toBe(200);
    expect(res.body.ok).toBe(true);
    expect(res.body.total).toBe(8);
    expect(res.body.open).toBe(3);
    expect(res.body.pending).toBe(2);
    expect(res.body.resolved).toBe(3);
  });

  it('GET /api/metrics overdue count uses dueAt', async () => {
    const res = await request(app)
      .get('/api/metrics')
      .set('Authorization', `Bearer ${AGENT_TOKEN}`);

    expect(res.status).toBe(200);
    // Two non-resolved tickets have dueAt in the past (TKT-001, TKT-002)
    expect(res.body.overdue).toBe(2);
  });

  it('GET /api/metrics requires authentication', async () => {
    const res = await request(app).get('/api/metrics');

    expect(res.status).toBe(401);
  });
});
