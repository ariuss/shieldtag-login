import express from 'express';
import cron from 'node-cron';

import deleteExpiredTokens from './utils/deleteExpiredTokens.js';
import authRoutes from './routes/auth.js';
import authMiddleware from './middleware/authMiddleware.js';

const app = express();

app.use(express.json());

// Non-protected routes
app.use('/api/auth', authRoutes);

// Protected routes
app.get('/api/profile', authMiddleware, (req, res) => {
  res.json({ message: `Hello, ${req.user.email}` });
});

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});

// Refresh token cleanup once a day at midnight
cron.schedule('0 0 * * *', () => {
  console.log('> Running scheduled refresh token cleanup...');
  deleteExpiredTokens();
});
