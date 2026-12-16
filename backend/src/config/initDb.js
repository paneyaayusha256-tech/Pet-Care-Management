import { ensureDatabase, testConnection } from './db.js';
import { createUsersTable } from '../models/userModel.js';
import { createPetsTable } from '../models/petModel.js';

/**
 * Initializes the database: ensures DB exists, tests connection, and creates tables.
 */
export const initDb = async () => {
  await ensureDatabase();
  await testConnection();
  await createUsersTable();
  await createPetsTable();
  console.log('Database initialized successfully.');
};

export default initDb;
