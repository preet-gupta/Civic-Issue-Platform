import { MOCK_USERS } from '../data/mockUsers';

/**
 * Auth Service (Meeting 1 — Mocked with localStorage persistence)
 * ---------------------------------------------------------------
 * In Meeting 2, replace these function bodies with Axios calls to:
 *   POST /api/auth/login
 *   POST /api/auth/signup
 *   GET  /api/auth/me
 */

const USERS_KEY = 'civicpulse_users_v1';
const SESSION_KEY = 'civicpulse_session_v1';

const delay = (ms = 250) => new Promise((resolve) => setTimeout(resolve, ms));

function loadUsers() {
  try {
    const raw = localStorage.getItem(USERS_KEY);
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore storage errors
  }
  localStorage.setItem(USERS_KEY, JSON.stringify(MOCK_USERS));
  return MOCK_USERS;
}

function sanitizeUser(user) {
  const { password: _password, ...safeUser } = user;
  return safeUser;
}

export const authService = {
  async login(email, password) {
    await delay(300);
    const users = loadUsers();
    const matched = users.find(
      (u) => u.email.toLowerCase() === email.trim().toLowerCase() && u.password === password,
    );
    if (!matched) {
      throw new Error('Invalid email or password. Try one of the demo accounts below.');
    }
    const safeUser = sanitizeUser(matched);
    const session = { user: safeUser, token: `mock-jwt-${safeUser._id}` };
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    return session;
  },

  async signup({ name, email, password }) {
    await delay(350);
    const users = loadUsers();
    const exists = users.some((u) => u.email.toLowerCase() === email.trim().toLowerCase());
    if (exists) {
      throw new Error('An account with this email already exists.');
    }
    const newUser = {
      _id: `usr-${Date.now()}`,
      name: name.trim(),
      email: email.trim().toLowerCase(),
      password,
      role: 'user',
      createdAt: new Date().toISOString(),
    };
    const nextUsers = [...users, newUser];
    localStorage.setItem(USERS_KEY, JSON.stringify(nextUsers));
    const safeUser = sanitizeUser(newUser);
    const session = { user: safeUser, token: `mock-jwt-${safeUser._id}` };
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
    return session;
  },

  getStoredSession() {
    try {
      const raw = localStorage.getItem(SESSION_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  },

  logout() {
    localStorage.removeItem(SESSION_KEY);
  },
};
