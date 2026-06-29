import { Router } from 'express';
import { getMetrics } from '../services/metricsService.js';
import { authMiddleware } from '../middleware/authMiddleware.js';

const router = Router();

router.use(authMiddleware);

router.get('/', (req, res) => {
  const metrics = getMetrics();
  res.json({ ok: true, ...metrics });
});

export default router;
