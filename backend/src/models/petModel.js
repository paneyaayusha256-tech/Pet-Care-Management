import { pool } from '../config/db.js';

/**
 * Creates the pets table if it does not already exist.
 */
export const createPetsTable = async () => {
  const query = `
    CREATE TABLE IF NOT EXISTS pets (
      id SERIAL PRIMARY KEY,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      name VARCHAR(100) NOT NULL,
      species VARCHAR(60) NOT NULL DEFAULT 'Dog',
      breed VARCHAR(100) DEFAULT '',
      age VARCHAR(40) DEFAULT '',
      gender VARCHAR(20) NOT NULL DEFAULT 'Unknown',
      weight DECIMAL(6, 2),
      status VARCHAR(40) NOT NULL DEFAULT 'Healthy',
      notes TEXT DEFAULT '',
      photo_url TEXT DEFAULT '',
      created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
    );
  `;

  await pool.query(query);
  await pool.query(
    `ALTER TABLE pets ADD COLUMN IF NOT EXISTS photo_url TEXT DEFAULT '';`
  );
};

/**
 * Returns all pets with owner details (admin).
 */
export const findAllPets = async () => {
  const { rows } = await pool.query(
    `SELECT p.*, u.name AS owner_name, u.email AS owner_email
     FROM pets p
     JOIN users u ON p.user_id = u.id
     ORDER BY p.created_at DESC`
  );
  return rows;
};

/**
 * Returns all pets belonging to a specific user.
 */
export const findPetsByUserId = async (userId) => {
  const { rows } = await pool.query(
    `SELECT *
     FROM pets
     WHERE user_id = $1
     ORDER BY created_at DESC`,
    [userId]
  );
  return rows;
};

/**
 * Finds a single pet by ID.
 */
export const findPetById = async (id) => {
  const { rows } = await pool.query(
    `SELECT p.*, u.name AS owner_name, u.email AS owner_email
     FROM pets p
     JOIN users u ON p.user_id = u.id
     WHERE p.id = $1`,
    [id]
  );
  return rows[0] || null;
};

/**
 * Creates a new pet profile.
 */
export const insertPet = async ({
  userId,
  name,
  species = 'Dog',
  breed = '',
  age = '',
  gender = 'Unknown',
  weight = null,
  status = 'Healthy',
  notes = '',
  photoUrl = '',
}) => {
  const { rows } = await pool.query(
    `INSERT INTO pets (user_id, name, species, breed, age, gender, weight, status, notes, photo_url)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10)
     RETURNING *`,
    [userId, name, species, breed, age, gender, weight, status, notes, photoUrl]
  );
  return rows[0];
};

/**
 * Updates an existing pet profile by ID.
 */
export const updatePetById = async (
  id,
  { name, species, breed, age, gender, weight, status, notes, photoUrl }
) => {
  const { rows } = await pool.query(
    `UPDATE pets
     SET name = $1,
         species = $2,
         breed = $3,
         age = $4,
         gender = $5,
         weight = $6,
         status = $7,
         notes = $8,
         photo_url = $9,
         updated_at = CURRENT_TIMESTAMP
     WHERE id = $10
     RETURNING *`,
    [name, species, breed, age, gender, weight, status, notes, photoUrl, id]
  );
  return rows[0] || null;
};

/**
 * Deletes a pet profile by ID.
 */
export const deletePetById = async (id) => {
  const { rows } = await pool.query(
    `DELETE FROM pets WHERE id = $1 RETURNING id`,
    [id]
  );
  return rows[0] || null;
};
