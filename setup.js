import { readFile } from 'node:fs/promises';
import bcrypt from 'bcryptjs';
import { pool, q } from './db.js';

const { ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;
if (!ADMIN_EMAIL || !ADMIN_PASSWORD) throw new Error('Set ADMIN_EMAIL and ADMIN_PASSWORD in .env');
await q(await readFile(new URL('../sql/schema.sql', import.meta.url), 'utf8'));
await q("INSERT INTO users(email,password_hash,role) VALUES($1,$2,'admin') ON CONFLICT (email) DO NOTHING",
  [ADMIN_EMAIL.toLowerCase(), await bcrypt.hash(ADMIN_PASSWORD, 10)]);
console.log('Database ready');
await pool.end();
