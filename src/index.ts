import express from 'express';
import { loadConfig } from './config.js';
import { logger } from './logger.js';
import { createHealthRouter } from './routes/health.js';
import { createEchoRouter } from './routes/echo.js';

async function main(): Promise<void> {
  const config = loadConfig();

  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.use(createHealthRouter());
  app.use(createEchoRouter());

  app.get('/', (_req, res) => {
    res.json({ message: `Welcome to ${config.appName}` });
  });

  const server = app.listen(config.port, () => {
    logger.info(`Server running on http://localhost:${config.port}`);
  });

  const signals: NodeJS.Signals[] = ['SIGINT', 'SIGTERM'];
  for (const signal of signals) {
    process.on(signal, () => {
      logger.info(`Received ${signal}, shutting down...`);
      server.close(() => {
        logger.info('HTTP server closed');
        process.exit(0);
      });
    });
  }
}

main().catch((error) => {
  logger.error(error, 'Fatal error');
  process.exit(1);
});
