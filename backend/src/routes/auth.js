const express = require('express');
const bcrypt = require('bcryptjs');
const rateLimit = require('express-rate-limit');
const prisma = require('../db');
const { sendError } = require('../middleware/auth');
const { LoginSchema } = require('../validation/schemas');

const router = express.Router();

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  keyGenerator: (req) => `${req.ip}:${(req.body && req.body.email) || ''}`,
  standardHeaders: true,
  legacyHeaders: false,
  handler: (req, res) => sendError(res, 429, 'TOO_MANY_ATTEMPTS', 'Too many login attempts. Try again later.'),
});

router.post('/login', loginLimiter, async (req, res) => {
  const parsed = LoginSchema.safeParse(req.body);
  if (!parsed.success) {
    return sendError(res, 400, 'VALIDATION_ERROR', 'Email and password are required.');
  }
  const { email, password } = parsed.data;

  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    return sendError(res, 401, 'INVALID_CREDENTIALS', 'Incorrect email or password.');
  }

  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) {
    return sendError(res, 401, 'INVALID_CREDENTIALS', 'Incorrect email or password.');
  }

  req.session.userId = user.id;
  req.session.role = user.role;

  res.json({ id: user.id, email: user.email, role: user.role });
});

router.post('/logout', (req, res) => {
  req.session.destroy(() => {
    res.status(204).end();
  });
});

router.get('/me', async (req, res) => {
  if (!req.session || !req.session.userId) {
    return sendError(res, 401, 'UNAUTHORIZED', 'You must be logged in.');
  }
  const user = await prisma.user.findUnique({ where: { id: req.session.userId } });
  if (!user) {
    return sendError(res, 401, 'UNAUTHORIZED', 'You must be logged in.');
  }
  res.json({ id: user.id, email: user.email, role: user.role });
});

module.exports = router;
