import jwt from 'jsonwebtoken';
import { q } from './db.js';

export async function auth(req, res, next) {
  let id;
  try { id = jwt.verify(req.headers.authorization?.split(' ')[1], process.env.JWT_SECRET).id; }
  catch { return res.status(401).json({ error: 'Please log in' }); }
  const [user] = await q(`SELECT u.id, u.role, u.member_id FROM users u LEFT JOIN members m ON m.id=u.member_id
    WHERE u.id=$1 AND (u.role='admin' OR m.active)`, [id]);
  if (!user) return res.status(401).json({ error: 'Account is disabled' });
  req.user = user;
  next();
}
export const adminOnly = (req, res, next) =>
  req.user.role === 'admin' ? next() : res.status(403).json({ error: 'Admin only' });
