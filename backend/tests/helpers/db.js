import { pool } from '../../src/config/db.js';
import { initDb } from '../../src/config/initDb.js';

export async function setupTestDb() {
  await initDb();
}

export async function cleanupTestUserByEmail(email) {
  await pool.query('DELETE FROM users WHERE email = $1', [email]);
}

export async function closeTestDb() {
  await pool.end();
}
