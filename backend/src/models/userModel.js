import { pool } from '../config/db.js';

export const ALLOWED_ROLES = ['pet_owner', 'admin'];

/**
 * Creates the users table if it does not already exist and ensures Sprint 5 columns exist.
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
      profile_picture TEXT DEFAULT '',
      created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
    );
  `;

  await pool.query(query);
  await pool.query(
    `ALTER TABLE users ADD COLUMN IF NOT EXISTS profile_picture TEXT DEFAULT '';`
  );
};

/**
 * Finds a user by email (includes password_hash for authentication).
 */
export const findByEmail = async (email) => {
  const { rows } = await pool.query(
    `SELECT id, name, email, password_hash, role, profile_picture, created_at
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
    `SELECT id, name, email, role, profile_picture, created_at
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
    `SELECT id, name, email, role, profile_picture, created_at
     FROM users
     ORDER BY created_at DESC`
  );

  return rows;
};

/**
 * Inserts a new user and returns the public user record.
 */
export const createUser = async ({
  name,
  email,
  passwordHash,
  role = 'pet_owner',
  profilePicture = '',
}) => {
  const { rows } = await pool.query(
    `INSERT INTO users (name, email, password_hash, role, profile_picture)
     VALUES ($1, $2, $3, $4, $5)
     RETURNING id, name, email, role, profile_picture, created_at`,
    [name, email, passwordHash, role, profilePicture]
  );

  return rows[0];
};

/**
 * Updates the authenticated user's own name and profile picture.
 */
export const updateProfileById = async (id, { name, profilePicture }) => {
  const { rows } = await pool.query(
    `UPDATE users
     SET name = $1,
         profile_picture = $2
     WHERE id = $3
     RETURNING id, name, email, role, profile_picture, created_at`,
    [name, profilePicture, id]
  );

  return rows[0] || null;
};

/**
 * Updates a user's name and role (admin).
 */
export const updateUserById = async (id, { name, role }) => {
  const { rows } = await pool.query(
    `UPDATE users
     SET name = $1,
         role = $2
     WHERE id = $3
     RETURNING id, name, email, role, profile_picture, created_at`,
    [name, role, id]
  );

  return rows[0] || null;
};

export const updatePasswordById = async (id, passwordHash) => {
  const { rows } = await pool.query(
    `UPDATE users
     SET password_hash = $1
     WHERE id = $2
     RETURNING id, name, email, role`,
    [passwordHash, id]
  );

  return rows[0] || null;
};

/**
 * Deletes a user by ID (admin).
 */
export const deleteUserById = async (id) => {
  const { rows } = await pool.query(
    `DELETE FROM users WHERE id = $1 RETURNING id`,
    [id]
  );

  return rows[0] || null;
};
