const express = require('express');
const prisma = require('../db');
const { requireRole } = require('../middleware/auth');

const router = express.Router();

// Story 1.4 (basic list only): no query filters yet.
// Company filtering (?companyId=) and GET /api/companies are story 2.1 — intentionally not implemented here.
router.get('/', requireRole('STUDENT', 'TPO'), async (req, res) => {
  const drives = await prisma.drive.findMany({
    orderBy: { deadline: 'asc' },
    include: { company: true },
  });

  res.json(
    drives.map((d) => ({
      id: d.id,
      company: d.company.name,
      jobRole: d.jobRole,
      ctcLpa: Number(d.ctcLpa),
      minCgpa: Number(d.minCgpa),
      eligibleBranches: JSON.parse(d.eligibleBranches),
      maxBacklogs: d.maxBacklogs,
      deadline: d.deadline,
      status: d.status,
    }))
  );
});

module.exports = router;
