import db from '../db.js';

export default function deleteExpiredTokens() {
  const now = Math.floor(Date.now() / 1000);
  const stmt = db.prepare('DELETE FROM refresh_tokens WHERE expires_at < ?');
  const info = stmt.run(now);
  console.log(`> Cleaned up ${info.changes} expired refresh tokens`);
}
