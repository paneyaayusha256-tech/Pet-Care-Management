import { ensureDatabase, testConnection } from './db.js';
import { createUsersTable } from '../models/userModel.js';

/**
 * Initializes the database: ensures DB exists, tests connection, and creates tables.
 */
export const initDb = async () => {
  await ensureDatabase();
  await testConnection();
  await createUsersTable();
  console.log('Database initialized successfully.');
};

export default initDb;
