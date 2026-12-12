require('dotenv').config();
const express = require('express');
const cors = require('cors');
const session = require('express-session');

const authRoutes = require('./routes/auth');
const profileRoutes = require('./routes/profile');
const driveRoutes = require('./routes/drives');
const companyRoutes = require('./routes/companies');

const app = express();

app.use(cors({ origin: process.env.FRONTEND_ORIGIN || 'http://localhost:5173', credentials: true }));
app.use(express.json());
app.use(
  session({
    secret: process.env.SESSION_SECRET || 'dev-secret',
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      sameSite: 'lax',
      secure: false, // set true once served over https
      maxAge: 1000 * 60 * 60 * 8,
    },
  })
);

app.use('/api/auth', authRoutes);
app.use('/api/me/profile', profileRoutes);
app.use('/api/drives', driveRoutes);
app.use('/api/companies', companyRoutes);

// No stack traces leaked to clients.
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: { code: 'INTERNAL_ERROR', message: 'Something went wrong.' } });
});

const port = process.env.PORT || 4000;
if (require.main === module) {
  app.listen(port, () => console.log(`PlaceTrack API listening on http://localhost:${port}`));
}

module.exports = app;
