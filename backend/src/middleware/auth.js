function sendError(res, status, code, message) {
  res.status(status).json({ error: { code, message } });
}

function requireAuth(req, res, next) {
  if (!req.session || !req.session.userId) {
    return sendError(res, 401, 'UNAUTHORIZED', 'You must be logged in.');
  }
  next();
}

function requireRole(...roles) {
  return (req, res, next) => {
    if (!req.session || !req.session.userId) {
      return sendError(res, 401, 'UNAUTHORIZED', 'You must be logged in.');
    }
    if (!roles.includes(req.session.role)) {
      return sendError(res, 403, 'FORBIDDEN', 'You do not have access to this resource.');
    }
    next();
  };
}

module.exports = { requireAuth, requireRole, sendError };
