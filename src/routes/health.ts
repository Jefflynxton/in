import { Router } from 'express';

export function createHealthRouter() {
  const router = Router();

  router.get('/health', (_req, res) => {
    res.json({ status: 'ok' });
  });

  router.get('/version', (_req, res) => {
    res.json({ version: '1.0.0' });
  });

  return router;
}
