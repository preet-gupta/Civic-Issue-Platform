/**
 * Mock user records matching our planned MongoDB `users` schema.
 * Note: passwords are only stored here for Meeting 1 client-side demo purposes.
 * In Meeting 2, Express + bcryptjs + MongoDB will handle authentication securely on the server.
 */
export const MOCK_USERS = [
  {
    _id: 'usr-citizen-01',
    name: 'Preet Sharma',
    email: 'citizen@civicpulse.in',
    password: 'password123',
    role: 'user',
    createdAt: '2026-12-01T09:00:00.000Z',
  },
  {
    _id: 'usr-citizen-02',
    name: 'Ananya Verma',
    email: 'ananya@civicpulse.in',
    password: 'password123',
    role: 'user',
    createdAt: '2026-12-05T11:30:00.000Z',
  },
  {
    _id: 'usr-admin-01',
    name: 'Rajesh Kulkarni',
    email: 'admin@civicpulse.in',
    password: 'admin123',
    role: 'admin',
    createdAt: '2026-11-20T08:00:00.000Z',
  },
];
