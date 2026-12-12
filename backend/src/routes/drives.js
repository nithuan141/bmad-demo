const express = require('express');
const prisma = require('../db');
const { requireRole, sendError } = require('../middleware/auth');
const { DriveListQuerySchema } = require('../validation/schemas');
const { buildDriveWhere } = require('../lib/driveFilters');

const router = express.Router();

// Filters: ?companyId= (story 2.1) and ?status=. Sorted by deadline ascending.
router.get('/', requireRole('STUDENT', 'TPO'), async (req, res, next) => {
  const parsed = DriveListQuerySchema.safeParse(req.query);
  if (!parsed.success) {
    const msg = parsed.error.issues[0]?.message || 'Invalid query parameters.';
    return sendError(res, 400, 'VALIDATION_ERROR', msg);
  }

  try {
    const drives = await prisma.drive.findMany({
      where: buildDriveWhere(parsed.data),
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
  } catch (err) {
    next(err);
  }
});

module.exports = router;
