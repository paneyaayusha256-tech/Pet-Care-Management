import { pool } from '../config/db.js';

/**
 * Creates the password_resets table if it does not already exist.
 */
export const createPasswordResetsTable = async () => {
  const query = `
    CREATE TABLE IF NOT EXISTS password_resets (
      id SERIAL PRIMARY KEY,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      token_hash TEXT NOT NULL,
      expires_at TIMESTAMP WITH TIME ZONE NOT NULL,
      used BOOLEAN NOT NULL DEFAULT FALSE,
      created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
    );
  `;

  await pool.query(query);
};

export const deleteUserResetTokens = async (userId) => {
  await pool.query('DELETE FROM password_resets WHERE user_id = $1', [userId]);
};

export const createResetToken = async ({ userId, tokenHash, expiresAt }) => {
  const { rows } = await pool.query(
    `INSERT INTO password_resets (user_id, token_hash, expires_at)
     VALUES ($1, $2, $3)
     RETURNING id, user_id, expires_at, created_at`,
    [userId, tokenHash, expiresAt]
  );

  return rows[0];
};

export const findValidResetToken = async (tokenHash) => {
  const { rows } = await pool.query(
    `SELECT pr.*, u.email
     FROM password_resets pr
     JOIN users u ON pr.user_id = u.id
     WHERE pr.token_hash = $1
       AND pr.used = FALSE
       AND pr.expires_at > CURRENT_TIMESTAMP
     ORDER BY pr.created_at DESC
     LIMIT 1`,
    [tokenHash]
  );

  return rows[0] || null;
};

export const markResetTokenUsed = async (id) => {
  await pool.query('UPDATE password_resets SET used = TRUE WHERE id = $1', [id]);
};
