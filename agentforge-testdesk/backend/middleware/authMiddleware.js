import { findUserByToken } from '../services/authService.js';

export function authMiddleware(req, res, next) {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) {
    return res.status(401).json({ ok: false, error: 'Unauthorized' });
  }

  const token = header.slice(7);
  const user = findUserByToken(token);

  if (!user) {
    return res.status(401).json({ ok: false, error: 'Invalid token' });
  }

  req.user = user;
  next();
}
