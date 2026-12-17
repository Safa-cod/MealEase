import { Router } from 'express';
import { q } from './db.js';
import { adminOnly } from './auth.js';

// Table and column names come only from this code, never from the request.
export function crud(table, cols, { own, soft } = {}) {
  const r = Router();
  const values = body => cols.map(c => body?.[c] ?? null);
  const found = (res, row, code = 200) => row ? res.status(code).json(row) : res.status(404).json({ error: 'Not found' });

  r.get('/', async (req, res) => {
    const where = [], params = [];
    if (soft) where.push('active');
    if (own && req.user.role !== 'admin') { params.push(req.user.member_id); where.push(`${own}=$${params.length}`); }
    res.json(await q(`SELECT * FROM ${table} ${where.length ? 'WHERE ' + where.join(' AND ') : ''} ORDER BY id`, params));
  });
  r.post('/', adminOnly, async (req, res) => {
    const [row] = await q(`INSERT INTO ${table}(${cols}) VALUES(${cols.map((_, i) => '$' + (i + 1))}) RETURNING *`, values(req.body));
    found(res, row, 201);
  });
  r.put('/:id', adminOnly, async (req, res) => {
    const [row] = await q(`UPDATE ${table} SET ${cols.map((c, i) => `${c}=$${i + 1}`)} WHERE id=$${cols.length + 1} RETURNING *`,
      [...values(req.body), req.params.id]);
    found(res, row);
  });
  r.delete('/:id', adminOnly, async (req, res) => {
    const sql = soft ? `UPDATE ${table} SET active=FALSE WHERE id=$1 RETURNING id` : `DELETE FROM ${table} WHERE id=$1 RETURNING id`;
    const [row] = await q(sql, [req.params.id]);
    found(res, row);
  });
  return r;
}
