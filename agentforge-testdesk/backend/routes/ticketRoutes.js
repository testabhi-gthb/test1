import { Router } from 'express';
import {
  getAllTickets,
  createTicket,
  updateTicketStatus,
} from '../services/ticketService.js';
import { authMiddleware } from '../middleware/authMiddleware.js';

const router = Router();

router.use(authMiddleware);

router.get('/', (req, res) => {
  const { status, search, priority } = req.query;
  const tickets = getAllTickets({ status, search, priority });
  res.json({ ok: true, tickets });
});

router.post('/', (req, res) => {
  const result = createTicket(req.body);

  if (!result.ok) {
    return res.status(400).json(result);
  }

  res.status(201).json(result);
});

router.patch('/:id/status', (req, res) => {
  const { status } = req.body;
  const result = updateTicketStatus(req.params.id, status);

  if (!result.ok) {
    return res.status(404).json(result);
  }

  res.json(result);
});

export default router;
