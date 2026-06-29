import { describe, it, expect, beforeEach } from 'vitest';
import request from 'supertest';
import { app } from '../../backend/server.js';
import { resetTickets } from '../../backend/services/ticketService.js';

const AGENT_TOKEN = 'fake-agent-token';

describe('Tickets API', () => {
  beforeEach(() => {
    resetTickets();
  });

  it('GET /api/tickets returns all tickets', async () => {
    const res = await request(app)
      .get('/api/tickets')
      .set('Authorization', `Bearer ${AGENT_TOKEN}`);

    expect(res.status).toBe(200);
    expect(res.body.ok).toBe(true);
    expect(res.body.tickets).toHaveLength(8);
  });

  it('GET /api/tickets?status=open filters open tickets', async () => {
    const res = await request(app)
      .get('/api/tickets?status=open')
      .set('Authorization', `Bearer ${AGENT_TOKEN}`);

    expect(res.status).toBe(200);
    expect(res.body.tickets.every((t) => t.status === 'open')).toBe(true);
    expect(res.body.tickets).toHaveLength(3);
  });

  it('GET /api/tickets?search matches customerName', async () => {
    const res = await request(app)
      .get('/api/tickets?search=Alice')
      .set('Authorization', `Bearer ${AGENT_TOKEN}`);

    expect(res.status).toBe(200);
    expect(res.body.tickets.length).toBeGreaterThan(0);
    expect(
      res.body.tickets.some((t) => t.customerName.includes('Alice'))
    ).toBe(true);
  });

  it('GET /api/tickets?search matches subject', async () => {
    const res = await request(app)
      .get('/api/tickets?search=password')
      .set('Authorization', `Bearer ${AGENT_TOKEN}`);

    expect(res.status).toBe(200);
    expect(res.body.tickets.length).toBeGreaterThan(0);
  });

  it('GET /api/tickets?priority=high returns high-priority tickets', async () => {
    const res = await request(app)
      .get('/api/tickets?priority=high')
      .set('Authorization', `Bearer ${AGENT_TOKEN}`);

    expect(res.status).toBe(200);
    expect(res.body.tickets.every((t) => t.priority === 'high')).toBe(true);
  });

  it('POST /api/tickets creates a valid ticket', async () => {
    const res = await request(app)
      .post('/api/tickets')
      .set('Authorization', `Bearer ${AGENT_TOKEN}`)
      .send({
        customerName: 'Test User',
        subject: 'Test subject',
        description: 'Test description',
        priority: 'low',
      });

    expect(res.status).toBe(201);
    expect(res.body.ok).toBe(true);
    expect(res.body.ticket.status).toBe('open');
    expect(res.body.ticket.customerName).toBe('Test User');
  });

  it('POST /api/tickets rejects invalid priority', async () => {
    const res = await request(app)
      .post('/api/tickets')
      .set('Authorization', `Bearer ${AGENT_TOKEN}`)
      .send({
        customerName: 'Test User',
        subject: 'Test subject',
        description: 'Test description',
        priority: 'urgent',
      });

    expect(res.status).toBe(400);
    expect(res.body.ok).toBe(false);
  });

  it('PATCH /api/tickets/:id/status updates ticket status', async () => {
    const res = await request(app)
      .patch('/api/tickets/TKT-003/status')
      .set('Authorization', `Bearer ${AGENT_TOKEN}`)
      .send({ status: 'pending' });

    expect(res.status).toBe(200);
    expect(res.body.ok).toBe(true);
    expect(res.body.ticket.status).toBe('pending');
  });
});
