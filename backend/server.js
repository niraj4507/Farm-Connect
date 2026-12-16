import dotenv from 'dotenv';
import { fileURLToPath } from 'url';
dotenv.config({ path: fileURLToPath(new URL('./.env', import.meta.url)) });

import app from './app.js';
import { connectDB } from './config/database.js';

const PORT = process.env.PORT || 5000;

await connectDB();

app.listen(PORT, () => {
  console.log(`FarmConnect API listening on http://localhost:${PORT}`);
});
