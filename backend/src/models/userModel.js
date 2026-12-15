import { pool } from '../config/db.js';

export const ALLOWED_ROLES = ['pet_owner', 'admin'];

/**
 * Creates the users table if it does not already exist.
 */
export const createUsersTable = async () => {
  const query = `
    CREATE TABLE IF NOT EXISTS users (
      id SERIAL PRIMARY KEY,
      name VARCHAR(100) NOT NULL,
      email VARCHAR(255) NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      role VARCHAR(30) NOT NULL DEFAULT 'pet_owner'
        CHECK (role IN ('pet_owner', 'admin')),
      created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
    );
  `;

  await pool.query(query);
};

/**
 * Finds a user by email (includes password_hash for authentication).
 */
export const findByEmail = async (email) => {
  const { rows } = await pool.query(
    `SELECT id, name, email, password_hash, role, created_at
     FROM users
     WHERE email = $1`,
    [email]
  );

  return rows[0] || null;
};

/**
 * Finds a user by ID (excludes password_hash).
 */
export const findById = async (id) => {
  const { rows } = await pool.query(
    `SELECT id, name, email, role, created_at
     FROM users
     WHERE id = $1`,
    [id]
  );

  return rows[0] || null;
};

/**
 * Returns all users (excludes password_hash) ordered by newest first.
 */
export const findAllUsers = async () => {
  const { rows } = await pool.query(
    `SELECT id, name, email, role, created_at
     FROM users
     ORDER BY created_at DESC`
  );

  return rows;
};

/**
 * Inserts a new user and returns the public user record.
 */
export const createUser = async ({ name, email, passwordHash, role = 'pet_owner' }) => {
  const { rows } = await pool.query(
    `INSERT INTO users (name, email, password_hash, role)
     VALUES ($1, $2, $3, $4)
     RETURNING id, name, email, role, created_at`,
    [name, email, passwordHash, role]
  );

  return rows[0];
};
