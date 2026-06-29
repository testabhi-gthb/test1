import { users } from '../data/users.js';

/**
 * Authenticate a user.
 * BUG: matches on email field instead of username — frontend sends username.
 */
export function login(credentials) {
  const { username, password } = credentials;

  const user = users.find(
    (u) => u.email === username && u.password === password
  );

  if (!user) {
    return { ok: false, error: 'Invalid credentials' };
  }

  const token = `fake-${user.role}-token`;

  return {
    ok: true,
    user: {
      username: user.username,
      role: user.role,
    },
    token,
  };
}

export function findUserByToken(token) {
  if (!token) return null;
  if (token === 'fake-admin-token') return users.find((u) => u.role === 'admin');
  if (token === 'fake-agent-token') return users.find((u) => u.role === 'agent');
  return null;
}
