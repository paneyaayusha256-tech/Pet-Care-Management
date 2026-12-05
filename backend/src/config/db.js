import pg from 'pg';

const { Pool, Client } = pg;

const getDbConfig = () => ({
  host: process.env.DB_HOST || 'localhost',
  port: Number(process.env.DB_PORT) || 5432,
  database: process.env.DB_NAME || 'pet_care_db',
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || '',
});

const dbConfig = getDbConfig();

export const pool = new Pool(dbConfig);

/**
 * Ensures the target PostgreSQL database exists, creating it if missing.
 */
export const ensureDatabase = async () => {
  const { database, ...adminConfig } = getDbConfig();

  if (!/^[a-zA-Z_][a-zA-Z0-9_]*$/.test(database)) {
    throw new Error(`Invalid database name: "${database}"`);
  }

  const client = new Client({
    ...adminConfig,
    database: 'postgres',
  });

  try {
    await client.connect();
    const result = await client.query(
      'SELECT 1 FROM pg_database WHERE datname = $1',
      [database]
    );

    if (result.rowCount === 0) {
      await client.query(`CREATE DATABASE "${database}"`);
      console.log(`Database "${database}" created.`);
    }
  } finally {
    await client.end();
  }
};

/**
 * Verifies that the pool can execute a query against the target database.
 */
export const testConnection = async () => {
  await pool.query('SELECT 1');
  console.log('PostgreSQL connection established.');
};

export default pool;
