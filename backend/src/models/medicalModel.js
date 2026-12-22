import { pool } from '../config/db.js';

export const createMedicalRecordsTable = async () => {
  const query = `
    CREATE TABLE IF NOT EXISTS medical_records (
      id SERIAL PRIMARY KEY,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      pet_id INTEGER NOT NULL REFERENCES pets(id) ON DELETE CASCADE,
      record_type VARCHAR(40) NOT NULL DEFAULT 'Vaccination',
      title VARCHAR(150) NOT NULL,
      date_given VARCHAR(40) DEFAULT '',
      next_due_date VARCHAR(40) DEFAULT '',
      status VARCHAR(40) NOT NULL DEFAULT 'Up to Date',
      notes TEXT DEFAULT '',
      document_url TEXT DEFAULT '',
      created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
    );
  `;

  await pool.query(query);
};

export const findAllMedicalRecords = async () => {
  const { rows } = await pool.query(
    `SELECT m.*, p.name AS pet_name, p.species AS pet_species, u.name AS owner_name
     FROM medical_records m
     JOIN pets p ON m.pet_id = p.id
     JOIN users u ON m.user_id = u.id
     ORDER BY m.created_at DESC`
  );
  return rows;
};

export const findMedicalRecordsByUserId = async (userId) => {
  const { rows } = await pool.query(
    `SELECT m.*, p.name AS pet_name, p.species AS pet_species
     FROM medical_records m
     JOIN pets p ON m.pet_id = p.id
     WHERE m.user_id = $1
     ORDER BY m.created_at DESC`,
    [userId]
  );
  return rows;
};

export const findMedicalRecordById = async (id) => {
  const { rows } = await pool.query(
    `SELECT m.*, p.name AS pet_name, p.species AS pet_species
     FROM medical_records m
     JOIN pets p ON m.pet_id = p.id
     WHERE m.id = $1`,
    [id]
  );
  return rows[0] || null;
};

export const insertMedicalRecord = async ({
  userId,
  petId,
  recordType = 'Vaccination',
  title,
  dateGiven = '',
  nextDueDate = '',
  status = 'Up to Date',
  notes = '',
  documentUrl = '',
}) => {
  const { rows } = await pool.query(
    `INSERT INTO medical_records
       (user_id, pet_id, record_type, title, date_given, next_due_date, status, notes, document_url)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
     RETURNING *`,
    [userId, petId, recordType, title, dateGiven, nextDueDate, status, notes, documentUrl]
  );
  return rows[0];
};

export const updateMedicalRecordById = async (
  id,
  { petId, recordType, title, dateGiven, nextDueDate, status, notes, documentUrl }
) => {
  const { rows } = await pool.query(
    `UPDATE medical_records
     SET pet_id = $1,
         record_type = $2,
         title = $3,
         date_given = $4,
         next_due_date = $5,
         status = $6,
         notes = $7,
         document_url = $8,
         updated_at = CURRENT_TIMESTAMP
     WHERE id = $9
     RETURNING *`,
    [petId, recordType, title, dateGiven, nextDueDate, status, notes, documentUrl, id]
  );
  return rows[0] || null;
};

export const deleteMedicalRecordById = async (id) => {
  const { rows } = await pool.query(
    `DELETE FROM medical_records WHERE id = $1 RETURNING id`,
    [id]
  );
  return rows[0] || null;
};
