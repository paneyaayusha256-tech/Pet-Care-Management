import { ensureDatabase, testConnection } from './db.js';
import { createUsersTable } from '../models/userModel.js';
import { createPetsTable } from '../models/petModel.js';
import { createMedicalRecordsTable } from '../models/medicalModel.js';
import { createSchedulesTable } from '../models/scheduleModel.js';
import { createCareGuidesTable } from '../models/guideModel.js';
import { createPasswordResetsTable } from '../models/passwordResetModel.js';

/**
 * Initializes the database: ensures DB exists, tests connection, and creates tables.
 */
export const initDb = async () => {
  await ensureDatabase();
  await testConnection();
  await createUsersTable();
  await createPetsTable();
  await createMedicalRecordsTable();
  await createSchedulesTable();
  await createCareGuidesTable();
  await createPasswordResetsTable();
  console.log('Database initialized successfully.');
};

export default initDb;
