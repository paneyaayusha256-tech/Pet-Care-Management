import { pool } from '../config/db.js';

export const createSchedulesTable = async () => {
  const query = `
    CREATE TABLE IF NOT EXISTS care_schedules (
      id SERIAL PRIMARY KEY,
      user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      pet_id INTEGER NOT NULL REFERENCES pets(id) ON DELETE CASCADE,
      category VARCHAR(30) NOT NULL DEFAULT 'Feeding'
        CHECK (category IN ('Medication', 'Feeding')),
      title VARCHAR(150) NOT NULL,
      dosage_or_portion VARCHAR(120) DEFAULT '',
      schedule_time VARCHAR(80) DEFAULT '',
      frequency VARCHAR(80) DEFAULT 'Daily',
      notes TEXT DEFAULT '',
      created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
      updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
    );
  `;

  await pool.query(query);
};

export const findAllSchedules = async () => {
  const { rows } = await pool.query(
    `SELECT s.*, p.name AS pet_name, p.species AS pet_species, u.name AS owner_name
     FROM care_schedules s
     JOIN pets p ON s.pet_id = p.id
     JOIN users u ON s.user_id = u.id
     ORDER BY s.created_at DESC`
  );
  return rows;
};

export const findSchedulesByUserId = async (userId) => {
  const { rows } = await pool.query(
    `SELECT s.*, p.name AS pet_name, p.species AS pet_species
     FROM care_schedules s
     JOIN pets p ON s.pet_id = p.id
     WHERE s.user_id = $1
     ORDER BY s.created_at DESC`,
    [userId]
  );
  return rows;
};

export const findScheduleById = async (id) => {
  const { rows } = await pool.query(
    `SELECT s.*, p.name AS pet_name, p.species AS pet_species
     FROM care_schedules s
     JOIN pets p ON s.pet_id = p.id
     WHERE s.id = $1`,
    [id]
  );
  return rows[0] || null;
};

export const insertSchedule = async ({
  userId,
  petId,
  category = 'Feeding',
  title,
  dosageOrPortion = '',
  scheduleTime = '',
  frequency = 'Daily',
  notes = '',
}) => {
  const { rows } = await pool.query(
    `INSERT INTO care_schedules
       (user_id, pet_id, category, title, dosage_or_portion, schedule_time, frequency, notes)
     VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
     RETURNING *`,
    [userId, petId, category, title, dosageOrPortion, scheduleTime, frequency, notes]
  );
  return rows[0];
};

export const updateScheduleById = async (
  id,
  { petId, category, title, dosageOrPortion, scheduleTime, frequency, notes }
) => {
  const { rows } = await pool.query(
    `UPDATE care_schedules
     SET pet_id = $1,
         category = $2,
         title = $3,
         dosage_or_portion = $4,
         schedule_time = $5,
         frequency = $6,
         notes = $7,
         updated_at = CURRENT_TIMESTAMP
     WHERE id = $8
     RETURNING *`,
    [petId, category, title, dosageOrPortion, scheduleTime, frequency, notes, id]
  );
  return rows[0] || null;
};

export const deleteScheduleById = async (id) => {
  const { rows } = await pool.query(
    `DELETE FROM care_schedules WHERE id = $1 RETURNING id`,
    [id]
  );
  return rows[0] || null;
};
