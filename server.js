import express from 'express';
import cors from 'cors';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import rateLimit from 'express-rate-limit';
import { q } from './db.js';
import { auth, adminOnly } from './auth.js';
import { crud } from './crud.js';

if (!process.env.JWT_SECRET) throw new Error('Set JWT_SECRET in .env');
const app = express();
app.use(cors({ origin: process.env.CLIENT_URL }), express.json());

app.post('/api/login', rateLimit({ windowMs: 15 * 60 * 1000, limit: 20 }), async (req, res) => {
  const { email, password } = req.body ?? {};
  const [u] = await q('SELECT * FROM users WHERE email=$1', [String(email).toLowerCase()]);
  if (!u || !(await bcrypt.compare(String(password), u.password_hash))) return res.status(401).json({ error: 'Wrong email or password' });
  res.json({ token: jwt.sign({ id: u.id }, process.env.JWT_SECRET, { expiresIn: '7d' }), role: u.role, memberId: u.member_id });
});

app.use('/api', auth);

app.post('/api/users', adminOnly, async (req, res) => {
  const { email, password, memberId } = req.body ?? {};
  if (!email || !memberId || String(password ?? '').length < 8) return res.status(400).json({ error: 'email, memberId and a password of 8+ characters are required' });
  const [u] = await q("INSERT INTO users(email,password_hash,role,member_id) VALUES($1,$2,'member',$3) RETURNING id,email",
    [String(email).toLowerCase(), await bcrypt.hash(String(password), 10), memberId]);
  res.status(201).json(u);
});

app.use('/api/members', crud('members', ['name', 'phone', 'joined'], { own: 'id', soft: true }));
app.use('/api/food', crud('food_expenses', ['date', 'name', 'category', 'amount', 'buyer']));
app.use('/api/utility', crud('utility_expenses', ['date', 'name', 'amount']));
app.use('/api/deposits', crud('deposits', ['member_id', 'date', 'amount', 'method'], { own: 'member_id' }));

app.get('/api/meals/:date', async (req, res) => {
  const mine = req.user.role === 'admin' ? null : req.user.member_id;
  res.json(await q('SELECT * FROM meal_records WHERE date=$1 AND ($2::int IS NULL OR member_id=$2)', [req.params.date, mine]));
});
app.put('/api/meals/:date/:memberId', adminOnly, async (req, res) => {
  const { breakfast = 0, lunch = 0, dinner = 0 } = req.body ?? {};
  const [row] = await q(`INSERT INTO meal_records(date,member_id,breakfast,lunch,dinner) VALUES($1,$2,$3,$4,$5)
    ON CONFLICT (member_id,date) DO UPDATE SET breakfast=$3, lunch=$4, dinner=$5 RETURNING *`,
    [req.params.date, req.params.memberId, breakfast, lunch, dinner]);
  res.json(row);
});

app.get('/api/summary/:month', async (req, res) => {
  const { month } = req.params;
  if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(month)) return res.status(400).json({ error: 'Use YYYY-MM' });
  const inMonth = "date >= $1::date AND date < $1::date + INTERVAL '1 month'";
  const p = [month + '-01'];
  // Removed members still count in months where they have meals or deposits.
  const members = await q(`SELECT m.id, m.name,
      COALESCE((SELECT SUM(breakfast+lunch+dinner) FROM meal_records WHERE member_id=m.id AND ${inMonth}),0) AS meals,
      COALESCE((SELECT SUM(amount) FROM deposits WHERE member_id=m.id AND ${inMonth}),0) AS deposit
    FROM members m
    WHERE m.joined < $1::date + INTERVAL '1 month' AND (m.active
      OR EXISTS (SELECT 1 FROM meal_records WHERE member_id=m.id AND ${inMonth})
      OR EXISTS (SELECT 1 FROM deposits WHERE member_id=m.id AND ${inMonth}))
    ORDER BY m.id`, p);
  const [t] = await q(`SELECT COALESCE((SELECT SUM(amount) FROM food_expenses WHERE ${inMonth}),0) AS food,
    COALESCE((SELECT SUM(amount) FROM utility_expenses WHERE ${inMonth}),0) AS utility`, p);
  const totalMeals = members.reduce((s, m) => s + m.meals, 0);
  const rate = totalMeals ? t.food / totalMeals : 0;
  const share = members.length ? t.utility / members.length : 0;
  const rows = members.map(m => {
    const cost = m.meals * rate + share;
    return { ...m, mealCost: m.meals * rate, share, cost, balance: m.deposit - cost };
  });
  res.json({
    ...t, totalMeals, rate,
    deposits: rows.reduce((s, r) => s + r.deposit, 0),
    dues: rows.reduce((s, r) => s + Math.max(0, -r.balance), 0),
    rows: req.user.role === 'admin' ? rows : rows.filter(r => r.id === req.user.member_id),
  });
});

app.use((err, req, res, next) => {
  if (err.code === '23505') return res.status(409).json({ error: 'Already exists' });
  if (/^2[23]/.test(err.code) || err.type === 'entity.parse.failed') return res.status(400).json({ error: 'Invalid data' });
  console.error(err);
  res.status(500).json({ error: 'Server error' });
});

const port = process.env.PORT || 4000;
app.listen(port, () => console.log(`MealEase API on http://localhost:${port}`));
