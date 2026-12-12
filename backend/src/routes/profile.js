const express = require('express');
const prisma = require('../db');
const { requireRole, sendError } = require('../middleware/auth');
const { ProfileUpdateSchema } = require('../validation/schemas');

const router = express.Router();

// Own profile only — studentId always comes from the session, never from the request.
router.get('/', requireRole('STUDENT'), async (req, res) => {
  const profile = await prisma.studentProfile.findUnique({ where: { userId: req.session.userId } });
  if (!profile) {
    return sendError(res, 404, 'NOT_FOUND', 'Profile not set up yet.');
  }
  res.json({
    branch: profile.branch,
    cgpa: Number(profile.cgpa),
    activeBacklogs: profile.activeBacklogs,
    gradYear: profile.gradYear,
  });
});

router.put('/', requireRole('STUDENT'), async (req, res) => {
  const parsed = ProfileUpdateSchema.safeParse(req.body);
  if (!parsed.success) {
    return sendError(res, 400, 'VALIDATION_ERROR', 'Invalid profile data.');
  }
  const { branch, cgpa, activeBacklogs, gradYear } = parsed.data;

  const profile = await prisma.studentProfile.upsert({
    where: { userId: req.session.userId },
    create: { userId: req.session.userId, branch, cgpa, activeBacklogs, gradYear },
    update: { branch, cgpa, activeBacklogs, gradYear },
  });

  res.json({
    branch: profile.branch,
    cgpa: Number(profile.cgpa),
    activeBacklogs: profile.activeBacklogs,
    gradYear: profile.gradYear,
  });
});

module.exports = router;
