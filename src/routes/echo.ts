import { Router } from 'express';

export function createEchoRouter() {
  const router = Router();

  router.post('/echo', (req, res) => {
    res.json({ body: req.body, headers: req.headers, query: req.query });
  });

  return router;
}
