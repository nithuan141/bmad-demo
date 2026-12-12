// Pure helper: turn a validated drive-list query into a Prisma `where` clause.
function buildDriveWhere({ companyId, status } = {}) {
  const where = {};
  if (companyId) where.companyId = companyId;
  if (status) where.status = status;
  return where;
}

module.exports = { buildDriveWhere };
