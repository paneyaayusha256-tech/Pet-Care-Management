import 'dotenv/config';
import app from './src/app.js';
import { initDb } from './src/config/initDb.js';

const PORT = Number(process.env.PORT) || 8000;

const startServer = async () => {
  try {
    await initDb();
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error.message);
    process.exit(1);
  }
};

startServer();
