import 'dotenv/config';
import pg from 'pg';
pg.types.setTypeParser(1082, v => v);      // DATE stays YYYY-MM-DD
pg.types.setTypeParser(1700, v => Number(v)); // NUMERIC becomes a number
export const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
export const q = async (sql, params) => (await pool.query(sql, params)).rows;
