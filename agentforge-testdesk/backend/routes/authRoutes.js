import { Router } from 'express';
import { login } from '../services/authService.js';

const router = Router();

router.post('/login', (req, res) => {
  const result = login(req.body);

  if (!result.ok) {
    return res.status(401).json(result);
  }

  res.json(result);
});

export default router;
