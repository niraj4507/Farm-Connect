import express from 'express';
import cors from 'cors';
import apiRouter from './routes/index.js';

const app = express();

const configuredOrigins = process.env.CLIENT_URL
  ?.split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(cors({
  origin(origin, callback) {
    if (!origin || !configuredOrigins?.length) return callback(null, true);
    const allowed = configuredOrigins.some((configuredOrigin) => {
      if (configuredOrigin === origin) return true;
      try {
        const configured = new URL(configuredOrigin);
        const requestOrigin = new URL(origin);
        const localHosts = ['localhost', '127.0.0.1'];
        return localHosts.includes(configured.hostname)
          && localHosts.includes(requestOrigin.hostname)
          && configured.port === requestOrigin.port
          && configured.protocol === requestOrigin.protocol;
      } catch {
        return false;
      }
    });
    callback(null, allowed);
  },
  credentials: true,
}));
app.use(express.json({ limit: '1mb' }));

app.get('/', (_req, res) => res.json({ success: true, message: 'FarmConnect API is running' }));
app.use('/api', apiRouter);

app.use((req, res) => res.status(404).json({ success: false, message: 'Route not found' }));

// Central error handler - never leaks stack traces or credentials
app.use((err, _req, res, _next) => {
  if (err.code === 11000) {
    return res.status(409).json({ success: false, message: 'This record already exists (duplicate key).' });
  }
  console.error('[API error]', err.message);
  res.status(err.status || 500).json({ success: false, message: err.expose ? err.message : 'Something went wrong. Please try again.' });
});

export default app;
