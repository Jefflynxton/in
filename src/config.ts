import dotenv from 'dotenv';

dotenv.config();

export interface AppConfig {
  port: number;
  nodeEnv: string;
  appName: string;
}

export function loadConfig(): AppConfig {
  const port = Number(process.env.PORT ?? 3000);
  const nodeEnv = process.env.NODE_ENV ?? 'development';
  const appName = process.env.APP_NAME ?? 'in';

  if (!Number.isFinite(port) || port <= 0) {
    throw new Error('Invalid PORT environment variable');
  }

  return { port, nodeEnv, appName };
}
