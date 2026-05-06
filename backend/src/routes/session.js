import { Router } from 'express';
import { createSession } from '../services/firestore.js';

const router = Router();

router.post('/create', async (req, res, next) => {
  try {
    const { sessionId, expiresAt } = await createSession();
    res.json({ sessionId, expiresAt: expiresAt.toISOString() });
  } catch (err) {
    next(err);
  }
});

export default router;
